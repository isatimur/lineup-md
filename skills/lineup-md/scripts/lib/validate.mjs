// Validate a lineup document. Zero dependencies: this mirrors schema/lineup-md.schema.json,
// and test/engine.test.mjs keeps the two in step.

import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS } from './papers.mjs';
import { charCount } from './text.mjs';
import { SPORT_IDS, sportOf } from './sports.mjs';

export const LIMITS = { team: 80, season: 40, coach: 80 };
export const PLAYER_LIMITS = { name: 60, position: 12 };
export const MATCH_LIMITS = { opponent: 80, date: 40, kickoff: 20, venue: 80, competition: 80 };
export const TACTIC_LIMIT = 60;
export const MAX_PLAYERS = 40;
export const MAX_TACTICS = 6;
export const REQUIRED = ['team', 'sport', 'players', 'starters'];
const FIELDS = ['$schema', 'team', 'season', 'coach', 'sport', 'formation', 'players', 'starters', 'subs', 'order', 'captain', 'match', 'tactics', 'theme', 'paper', 'lang'];
const MATCH_FIELDS = ['opponent', 'date', 'kickoff', 'venue', 'competition', 'home'];
const PLAYER_FIELDS = ['number', 'name', 'positions'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const isNum = (n) => Number.isInteger(n) && n >= 0 && n <= 99;

/** Check a document. Returns { errors, warnings }; errors block rendering. */
export function validate(doc) {
  const errors = [];
  const warnings = [];
  if (!isObj(doc)) return { errors: ['the file must hold one JSON object'], warnings };
  for (const key of Object.keys(doc)) {
    if (!FIELDS.includes(key)) errors.push(`unknown field "${key}" (allowed: ${FIELDS.slice(1).join(', ')})`);
  }
  if (typeof doc.team !== 'string' || doc.team.trim() === '') errors.push('"team" is required and must be non-empty text');
  for (const key of ['$schema', 'season', 'coach', 'formation', 'theme', 'paper', 'lang']) {
    if (doc[key] !== undefined && typeof doc[key] !== 'string') errors.push(`"${key}" must be text`);
  }
  for (const [key, max] of Object.entries(LIMITS)) {
    if (typeof doc[key] === 'string' && charCount(doc[key]) > max) errors.push(`"${key}" has ${charCount(doc[key])} characters; the limit is ${max}`);
  }
  if (typeof doc.theme === 'string' && !THEME_IDS.includes(doc.theme)) errors.push(`"theme" is "${doc.theme}"; use one of: ${THEME_IDS.join(', ')}`);
  if (typeof doc.paper === 'string' && !PAPER_IDS.includes(doc.paper)) errors.push(`"paper" is "${doc.paper}"; use one of: ${PAPER_IDS.join(', ')}`);
  if (typeof doc.lang === 'string' && !LANG.test(doc.lang)) errors.push(`"lang" is "${doc.lang}"; use a language tag such as "en", "pt-BR" or "ar"`);

  // Sport and formation.
  const sport = typeof doc.sport === 'string' ? sportOf(doc.sport) : null;
  if (typeof doc.sport !== 'string') errors.push('"sport" is required; use one of: ' + SPORT_IDS.join(', '));
  else if (!sport) errors.push(`"sport" is "${doc.sport}"; use one of: ${SPORT_IDS.join(', ')}`);
  let slots = null;
  if (sport) {
    const formation = typeof doc.formation === 'string' ? doc.formation : sport.default;
    slots = sport.formations[formation];
    if (!slots) errors.push(`"formation" is "${doc.formation}"; for ${doc.sport} use one of: ${Object.keys(sport.formations).join(', ')}`);
  }

  // Players.
  const numbers = new Set();
  if (!Array.isArray(doc.players) || doc.players.length === 0) errors.push('"players" is required and must list at least one player');
  else {
    if (doc.players.length > MAX_PLAYERS) errors.push(`"players" has ${doc.players.length} entries; the limit is ${MAX_PLAYERS}`);
    doc.players.forEach((p, i) => {
      const at = `players[${i}]`;
      if (!isObj(p)) return void errors.push(`${at} must be an object with number and name`);
      for (const k of Object.keys(p)) if (!PLAYER_FIELDS.includes(k)) errors.push(`${at}: unknown field "${k}" (allowed: ${PLAYER_FIELDS.join(', ')})`);
      if (!isNum(p.number)) errors.push(`${at}: "number" must be a whole number from 0 to 99`);
      else if (numbers.has(p.number)) errors.push(`${at}: the number ${p.number} is used twice; each number belongs to one player`);
      else numbers.add(p.number);
      if (typeof p.name !== 'string' || p.name.trim() === '') errors.push(`${at}: "name" is required and must be non-empty text`);
      else if (charCount(p.name) > PLAYER_LIMITS.name) errors.push(`${at}: "name" has ${charCount(p.name)} characters; the limit is ${PLAYER_LIMITS.name}`);
      if (p.positions !== undefined) {
        if (!Array.isArray(p.positions) || p.positions.length > 3 || p.positions.some((x) => typeof x !== 'string' || x.trim() === '' || charCount(x) > PLAYER_LIMITS.position)) {
          errors.push(`${at}: "positions" must be up to 3 short texts such as ["CM", "DM"]`);
        }
      }
    });
  }

  // Starters: an object of slot id -> number.
  const starting = new Set();
  if (!isObj(doc.starters)) errors.push('"starters" is required: an object that maps each position to a shirt number, such as {"GK": 1}');
  else if (slots) {
    const ids = slots.map((s) => s.id);
    for (const k of Object.keys(doc.starters)) if (!ids.includes(k)) errors.push(`starters: "${k}" is not a position in ${doc.formation || sport.default} (positions: ${ids.join(', ')})`);
    for (const id of ids) {
      const n = doc.starters[id];
      if (n === undefined) errors.push(`starters: position "${id}" has no player; every position needs one`);
      else if (!isNum(n)) errors.push(`starters: "${id}" must be a shirt number`);
      else if (numbers.size && !numbers.has(n)) errors.push(`starters: "${id}" is number ${n}, which is not in "players"`);
      else if (starting.has(n)) errors.push(`starters: number ${n} plays two positions; each player takes one`);
      else starting.add(n);
    }
  }

  // Numbers in the optional lists.
  const numberList = (key, max) => {
    if (doc[key] === undefined) return;
    if (!Array.isArray(doc[key]) || doc[key].some((n) => !isNum(n))) return void errors.push(`"${key}" must be a list of shirt numbers`);
    if (new Set(doc[key]).size !== doc[key].length) errors.push(`"${key}" lists a number twice`);
    for (const n of doc[key]) if (numbers.size && !numbers.has(n)) errors.push(`"${key}": number ${n} is not in "players"`);
    if (max && doc[key].length > max) errors.push(`"${key}" has ${doc[key].length} entries; the limit is ${max}`);
  };
  numberList('subs', MAX_PLAYERS);
  if (Array.isArray(doc.subs)) for (const n of doc.subs) if (starting.has(n)) errors.push(`"subs": number ${n} is a starter`);
  numberList('order');
  if (doc.order !== undefined) {
    if (sport && sport.order !== 'batting') errors.push(`"order" is a batting order; it applies to baseball and softball only (${doc.sport} has no batting order)`);
    else if (Array.isArray(doc.order) && starting.size && (doc.order.length !== starting.size || doc.order.some((n) => !starting.has(n)))) {
      errors.push('"order" must list each starter once, in batting order');
    }
  }
  if (doc.captain !== undefined && (!isNum(doc.captain) || (numbers.size && !numbers.has(doc.captain)))) errors.push('"captain" must be the shirt number of a player in "players"');

  // Match and tactics.
  if (doc.match !== undefined) {
    if (!isObj(doc.match)) errors.push('"match" must be an object');
    else {
      for (const k of Object.keys(doc.match)) if (!MATCH_FIELDS.includes(k)) errors.push(`match: unknown field "${k}" (allowed: ${MATCH_FIELDS.join(', ')})`);
      for (const [k, max] of Object.entries(MATCH_LIMITS)) {
        const v = doc.match[k];
        if (v === undefined) continue;
        if (typeof v !== 'string') errors.push(`match: "${k}" must be text`);
        else if (charCount(v) > max) errors.push(`match: "${k}" has ${charCount(v)} characters; the limit is ${max}`);
      }
      if (doc.match.home !== undefined && typeof doc.match.home !== 'boolean') errors.push('match: "home" must be true or false');
    }
  }
  if (doc.tactics !== undefined) {
    if (!Array.isArray(doc.tactics) || doc.tactics.some((t) => typeof t !== 'string' || t.trim() === '' || charCount(t) > TACTIC_LIMIT)) {
      errors.push(`"tactics" must be a list of short texts (up to ${TACTIC_LIMIT} characters each)`);
    } else if (doc.tactics.length > MAX_TACTICS) errors.push(`"tactics" has ${doc.tactics.length} entries; the limit is ${MAX_TACTICS}`);
  }

  if (Array.isArray(doc.players) && doc.players.length > 0 && doc.players.length < (slots?.length || 0)) {
    errors.push(`"players" has ${doc.players.length} entries; ${doc.formation || sport?.default} needs at least ${slots.length}`);
  }
  if (isObj(doc.starters) && Array.isArray(doc.players) && numbers.size > 0 && doc.players.length > 25) {
    warnings.push(`${doc.players.length} players: the roster page shrinks to fit. Use --paper a4 and check the print.`);
  }
  return { errors, warnings };
}
