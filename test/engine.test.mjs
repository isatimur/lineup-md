// Engine tests: validation, rendering, rotation, direction, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LIMITS, REQUIRED, MAX_PLAYERS } from '../skills/lineup-md/scripts/lib/validate.mjs';
import { renderCard, renderPreview, sheetList, rotate, SHEET_IDS } from '../skills/lineup-md/scripts/lib/render.mjs';
import { textDir, langDir, esc } from '../skills/lineup-md/scripts/lib/text.mjs';
import { PAPERS, PAPER_IDS } from '../skills/lineup-md/scripts/lib/papers.mjs';
import { THEMES, THEME_IDS } from '../skills/lineup-md/scripts/themes/index.mjs';
import { SPORT_IDS } from '../skills/lineup-md/scripts/lib/sports.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examples = fs.readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json'));
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, 'examples', f), 'utf8'));

const squad = () => ({
  team: 'Test FC',
  sport: 'generic',
  formation: '2-2',
  players: [1, 2, 3, 4, 5, 6].map((n) => ({ number: n, name: `Player ${n}`, positions: ['X'] })),
  starters: { GK: 1, LD: 2, RD: 3, LF: 4, RF: 5 },
});
const errs = (d) => validate(d).errors.join('\n');

test('there are at least five examples, and every example is valid', () => {
  assert.ok(examples.length >= 5);
  for (const f of examples) assert.deepEqual(validate(load(f)).errors, [], f);
});

test('examples use only invented names and example data', () => {
  for (const f of examples) assert.doesNotMatch(fs.readFileSync(path.join(root, 'examples', f), 'utf8'), /@|https?:\/\/(?!raw\.githubusercontent\.com\/isatimur)/, f);
});

test('validate: a good squad passes', () => {
  assert.deepEqual(validate(squad()), { errors: [], warnings: [] });
});

test('validate: required fields, unknown fields, enums', () => {
  assert.match(errs({}), /"team" is required/);
  assert.match(errs({ ...squad(), team: '  ' }), /"team" is required/);
  assert.match(errs({ ...squad(), colour: 'red' }), /unknown field "colour"/);
  assert.match(errs({ ...squad(), sport: 'curling' }), /"sport" is "curling"/);
  assert.match(errs({ ...squad(), sport: undefined }), /"sport" is required/);
  assert.match(errs({ ...squad(), formation: '9-9-9' }), /"formation" is "9-9-9"; for generic use one of: 2-2, 1-2-1, 2-1-1/);
  assert.match(errs({ ...squad(), theme: 'neon' }), /"theme" is "neon"/);
  assert.match(errs({ ...squad(), paper: 'a3' }), /"paper" is "a3"/);
  assert.match(errs({ ...squad(), lang: 'english!' }), /"lang"/);
  assert.match(errs({ ...squad(), team: 'x'.repeat(81) }), /81 characters; the limit is 80/);
  assert.match(errs([]), /one JSON object/);
  assert.match(errs(null), /one JSON object/);
});

test('validate: shirt numbers are unique and every starter exists once', () => {
  const dup = squad();
  dup.players[1].number = 1;
  assert.match(errs(dup), /the number 1 is used twice/);
  const missing = squad();
  delete missing.starters.RF;
  assert.match(errs(missing), /position "RF" has no player/);
  const stranger = squad();
  stranger.starters.RF = 40;
  assert.match(errs(stranger), /number 40, which is not in "players"/);
  const twice = squad();
  twice.starters.RF = 2;
  assert.match(errs(twice), /number 2 plays two positions/);
  const slot = squad();
  slot.starters.ST = 6;
  assert.match(errs(slot), /"ST" is not a position in 2-2/);
  assert.match(errs({ ...squad(), players: [{ number: 1, name: 'A' }] }), /needs at least 5/);
  assert.match(errs({ ...squad(), players: Array.from({ length: MAX_PLAYERS + 1 }, (_, i) => ({ number: i, name: 'P' })) }), /the limit is 40/);
  const badNum = squad();
  badNum.players[0].number = 100;
  assert.match(errs(badNum), /whole number from 0 to 99/);
});

test('validate: subs, order, captain, match, tactics', () => {
  assert.match(errs({ ...squad(), subs: [1] }), /number 1 is a starter/);
  assert.match(errs({ ...squad(), subs: [6, 6] }), /lists a number twice/);
  assert.deepEqual(validate({ ...squad(), subs: [6], captain: 2 }).errors, []);
  assert.match(errs({ ...squad(), captain: 77 }), /"captain"/);
  assert.match(errs({ ...squad(), order: [1, 2, 3, 4, 5] }), /batting order; it applies to baseball and softball only/);
  assert.match(errs({ ...squad(), match: { opponent: 5 } }), /"opponent" must be text/);
  assert.match(errs({ ...squad(), match: { venue: 'v', moon: 1 } }), /unknown field "moon"/);
  assert.match(errs({ ...squad(), match: { home: 'yes' } }), /"home" must be true or false/);
  assert.match(errs({ ...squad(), tactics: ['a', 7] }), /"tactics" must be a list of short texts/);
  assert.match(errs({ ...squad(), tactics: Array(7).fill('a') }), /the limit is 6/);
});

test('validate: a batting order lists each starter once', () => {
  const doc = load('marsh-hawks.json');
  assert.deepEqual(validate(doc).errors, []);
  assert.match(errs({ ...doc, order: [7, 4, 11] }), /each starter once/);
  assert.match(errs({ ...doc, order: [7, 4, 11, 9, 2, 16, 21, 13, 99] }), /not in "players"|each starter once/);
});

test('limits count characters, not UTF-16 units', () => {
  assert.deepEqual(validate({ ...squad(), team: '🌱'.repeat(80) }).errors, []);
  assert.equal(validate({ ...squad(), team: '🌱'.repeat(81) }).errors.length, 1);
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/lineup-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/lineup-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/lineup-md.schema.json to skills/lineup-md/schema.json');
  const schema = JSON.parse(a);
  assert.deepEqual(schema.properties.theme.enum, THEME_IDS);
  assert.deepEqual(schema.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(schema.properties.sport.enum, SPORT_IDS);
  assert.deepEqual(schema.required, REQUIRED);
  for (const [k, max] of Object.entries(LIMITS)) assert.equal(schema.properties[k].maxLength, max, k);
  assert.equal(schema.properties.players.maxItems, MAX_PLAYERS);
});

test('sheets: football prints three pages, baseball and volleyball four', () => {
  assert.deepEqual(sheetList(load('harbour-rovers.json')), ['formation', 'bench', 'roster']);
  assert.deepEqual(sheetList(load('marsh-hawks.json')), ['formation', 'order', 'bench', 'roster']);
  assert.deepEqual(sheetList(load('kestrel-spikers.json')), ['formation', 'order', 'bench', 'roster']);
  assert.deepEqual(SHEET_IDS, ['formation', 'order', 'bench', 'roster']);
});

test('render: the right page size, theme CSS, fit script, one article per sheet', () => {
  const doc = load('harbour-rovers.json');
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const html = renderCard(doc, { theme, paper });
      const p = PAPERS[paper];
      assert.match(html, new RegExp(`@page\\{size:${p.w}mm ${p.h}mm;margin:0\\}`));
      assert.equal((html.match(/<article class="card /g) || []).length, 3);
      assert.match(html, new RegExp(`theme-${theme}`));
      assert.match(html, /data-fit="pending"/);
      assert.match(html, /<title>Harbour Rovers<\/title>/);
    }
  }
});

test('render: the formation sheet places every starter and marks the captain', () => {
  const html = renderCard(load('harbour-rovers.json'), { sheet: 'formation' });
  assert.equal((html.match(/class="mk-disc"/g) || []).length, 11);
  assert.equal((html.match(/class="mk-cap"/g) || []).length, 1);
  assert.match(html, /<text class="mk-name"[^>]*>Carver<\/text>/);
  assert.equal((html.match(/<article/g) || []).length, 1);
});

test('render: options override the document; bad sheet, theme or paper throw', () => {
  const doc = { ...load('harbour-rovers.json'), theme: 'chalkboard' };
  assert.match(renderCard(doc), /theme-chalkboard/);
  assert.match(renderCard(doc, { theme: 'scorebook' }), /class="card sheet-formation theme-scorebook"/);
  assert.throws(() => renderCard(doc, { theme: 'neon' }), /unknown theme/);
  assert.throws(() => renderCard(doc, { paper: 'a3' }), /unknown paper/);
  assert.throws(() => renderCard(doc, { sheet: 'cover' }), /unknown sheet/);
  assert.throws(() => renderCard(doc, { sheet: 'order' }), /has no "order" sheet/);
  assert.doesNotMatch(renderCard(doc, { webfonts: false }), /fonts\.googleapis/);
  assert.match(renderCard(doc), /fonts\.googleapis/);
});

test('volleyball rotation moves every player one step clockwise', () => {
  const start = new Map([['P1', 'a'], ['P2', 'b'], ['P3', 'c'], ['P4', 'd'], ['P5', 'e'], ['P6', 'f']]);
  const one = rotate(start);
  assert.deepEqual([...one], [['P1', 'b'], ['P6', 'a'], ['P5', 'f'], ['P4', 'e'], ['P3', 'd'], ['P2', 'c']]);
  let cur = start;
  for (let i = 0; i < 6; i++) cur = rotate(cur);
  assert.deepEqual([...cur.entries()].sort(), [...start.entries()].sort(), 'six rotations return to the start');
  const html = renderCard(load('kestrel-spikers.json'), { sheet: 'order' });
  assert.equal((html.match(/<figure class="rot">/g) || []).length, 6);
  assert.match(html, /Rotation 6/);
});

test('baseball batting order follows "order"', () => {
  const html = renderCard(load('marsh-hawks.json'), { sheet: 'order' });
  const nums = [...html.matchAll(/<td class="o">(\d)<\/td><td class="n">(\d+)<\/td>/g)].map((m) => +m[2]);
  assert.deepEqual(nums, [7, 4, 11, 9, 2, 16, 21, 13, 18]);
  assert.match(html, /Batting order/);
  assert.match(renderCard(load('marsh-hawks.json'), { sheet: 'bench' }), /Dugout card/);
});

test('a large roster prints in two columns', () => {
  assert.match(renderCard(load('old-quarry-rfc.json'), { sheet: 'roster' }), /class="s-cols two"/);
  assert.doesNotMatch(renderCard(load('harbour-rovers.json'), { sheet: 'roster' }), /s-cols two/);
});

test('preview: one formation sheet per theme, with labels', () => {
  const html = renderPreview(load('harbour-rovers.json'));
  assert.equal((html.match(/<figure class="preview">/g) || []).length, THEME_IDS.length);
  for (const id of THEME_IDS) assert.match(html, new RegExp(`${id} <span>· ${esc(THEMES[id].label)}`));
  assert.equal((renderPreview(load('harbour-rovers.json'), { themes: ['blueprint'] }).match(/<figure/g) || []).length, 1);
});

test('right-to-left and non-Latin text', () => {
  assert.equal(textDir('مرحبا'), 'rtl');
  assert.equal(textDir('שלום'), 'rtl');
  assert.equal(textDir('123 hello'), 'ltr');
  assert.equal(textDir('123'), 'auto');
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('fa-IR'), 'rtl');
  assert.equal(langDir('pt-BR'), 'ltr');
  const doc = load('najma-united.json');
  assert.deepEqual(validate(doc).errors, []);
  const html = renderCard(doc);
  assert.match(html, /<html lang="ar" dir="rtl"/);
  assert.match(html, /<h1 class="card-title" dir="auto">نجمة المدينة<\/h1>/);
  assert.match(html, /<text class="mk-name"[^>]*dir="auto">الخطيب<\/text>/);
  const jp = squad();
  jp.players[0].name = '田中 太郎';
  jp.players[1].name = 'Иван Петров';
  jp.players[2].name = 'José Núñez';
  const out = renderCard(jp, { sheet: 'roster' });
  for (const n of ['田中 太郎', 'Иван Петров', 'José Núñez']) assert.match(out, new RegExp(n));
});

test('every theme has an id, label, mood, fonts and scoped CSS', () => {
  assert.equal(THEME_IDS.length, 5);
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    assert.ok(Array.isArray(t.fonts) && t.fonts.length >= 2);
    for (const rule of t.css.split('}').map((r) => r.trim()).filter(Boolean)) {
      assert.match(rule, new RegExp(`^\\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
    }
  }
  const heads = new Set(Object.values(THEMES).map((t) => /--f-head:("[^"]+")/.exec(t.css)[1]));
  assert.equal(heads.size, 5, 'each theme has its own headline font');
});
