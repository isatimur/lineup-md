// Every piece of user text must reach the page escaped. Two layers:
//   1. known attack strings in every field, theme and paper;
//   2. a seeded property test with random hostile text (replay with the seed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderCard, renderPreview } from '../skills/lineup-md/scripts/lib/render.mjs';
import { THEME_IDS } from '../skills/lineup-md/scripts/themes/index.mjs';
import { PAPER_IDS } from '../skills/lineup-md/scripts/lib/papers.mjs';

const ATTACKS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><svg onload=alert(1)>',
  "'><iframe src=javascript:alert(1)>",
  '</title><script>alert(1)</script>',
  '</style><script>alert(1)</script>',
  '- <b onmouseover=alert(1)>list item</b>',
  '&lt;script&gt; already escaped &amp; stays text',
];
const squad = () => ({
  team: 'T',
  sport: 'generic',
  formation: '2-2',
  players: [1, 2, 3, 4, 5, 6].map((n) => ({ number: n, name: `P${n}`, positions: ['X'] })),
  starters: { GK: 1, LD: 2, RD: 3, LF: 4, RF: 5 },
  captain: 1,
  match: { opponent: 'O', venue: 'V' },
  tactics: ['t'],
});
/** Put hostile text into one field, by path. */
const FIELDS = {
  team: (d, a) => (d.team = a),
  season: (d, a) => (d.season = a),
  coach: (d, a) => (d.coach = a),
  'player name': (d, a) => (d.players[0].name = a),
  'player name 2': (d, a) => (d.players[5].name = a),
  'player position': (d, a) => (d.players[1].positions = [a]),
  opponent: (d, a) => (d.match.opponent = a),
  venue: (d, a) => (d.match.venue = a),
  date: (d, a) => (d.match.date = a),
  competition: (d, a) => (d.match.competition = a),
  tactic: (d, a) => (d.tactics = [a]),
};


// Every tag the engine writes. A tag outside this list came from user text.
const ALLOWED = new Set('html head meta title link style body script article header footer div p h1 h2 section aside ol ul li b i em span table thead tbody tr th td figure figcaption svg defs filter feTurbulence feColorMatrix rect circle path text g'.split(' '));

/** The only <script> in a page is the fit script; no tag carries an on* handler. */
function assertSafe(html, label) {
  assert.equal((html.match(/<script\b/gi) || []).length, 1, `${label}: one script only`);
  // Look at attribute names only: drop quoted values, which hold escaped text.
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    assert.doesNotMatch(tag.replace(/"[^"]*"/g, '""'), /\son[a-z]+\s*=/i, `${label}: event handler attribute in ${tag.slice(0, 80)}`);
  }
  const names = new Set([...html.matchAll(/<([a-z][a-z0-9]*)\b/gi)].map((m) => m[1]));
  for (const n of names) assert.ok(ALLOWED.has(n), `${label}: injected tag <${n}>`);
  assert.doesNotMatch(html, /<[^>]*javascript:/i, `${label}: javascript: URL in a tag`);
}

test('attack strings in every field, theme and paper are escaped', () => {
  for (const attack of ATTACKS) {
    for (const [field, set] of Object.entries(FIELDS)) {
      const doc = squad();
      set(doc, attack);
      for (const theme of THEME_IDS) {
        for (const paper of PAPER_IDS) assertSafe(renderCard(doc, { theme, paper }), `${field}/${theme}/${paper}: ${attack}`);
      }
    }
  }
});

test('the lang attribute cannot break out of its quotes', () => {
  const html = renderCard({ ...squad(), lang: 'en" onload="alert(1)' });
  assert.match(html, /lang="en&quot; onload=&quot;alert\(1\)"/);
  assertSafe(html, 'lang');
});

test('preview escapes too', () => {
  const doc = squad();
  doc.team = ATTACKS[0];
  doc.players[0].name = ATTACKS[1];
  doc.match.opponent = ATTACKS[2];
  assertSafe(renderPreview(doc), 'preview');
});

// mulberry32: small, fast, deterministic.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PIECES = ['<', '>', '"', "'", '&', '/', '=', 'script', 'onerror', ' ', '\n', '\n\n', '- ', 'مرحبا', 'שלום', '種', '🌱', 'é', 'x', String.fromCharCode(0x202e), String.fromCharCode(0)];

test('property: random hostile text never injects markup', () => {
  const SEED = 20261202;
  const CASES = 300;
  const r = rng(SEED);
  const text = (max) => Array.from({ length: 1 + Math.floor(r() * max) }, () => PIECES[Math.floor(r() * PIECES.length)]).join('');
  for (let i = 0; i < CASES; i++) {
    const doc = squad();
    doc.team = text(12);
    doc.coach = text(6);
    doc.players[0].name = text(8);
    doc.players[3].positions = [text(3)];
    doc.match = { opponent: text(6), venue: text(6) };
    doc.tactics = [text(6)];
    const theme = THEME_IDS[i % THEME_IDS.length];
    try {
      assertSafe(renderCard(doc, { theme }), `case ${i}`);
    } catch (e) {
      e.message += `\n(seed ${SEED}, case ${i}, doc ${JSON.stringify(doc)})`;
      throw e;
    }
  }
});
