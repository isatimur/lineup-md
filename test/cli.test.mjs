// CLI tests: run the real entry point as a user would and check exit codes and files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VERSION } from '../skills/lineup-md/scripts/lineup-md.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(root, 'cli', 'lineup-md.mjs');
const ENGINE = path.join(root, 'skills', 'lineup-md', 'scripts', 'lineup-md.mjs');
const example = path.join(root, 'examples', fs.readdirSync(path.join(root, 'examples')).find((f) => f === 'harbour-rovers.json'));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lineup-md-cli-'));
const run = (args, bin = CLI) => spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8', cwd: tmp });
const write = (name, value) => {
  const p = path.join(tmp, name);
  fs.writeFileSync(p, typeof value === 'string' ? value : JSON.stringify(value));
  return p;
};

test('help and version', () => {
  const r = run(['help']);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /Usage:/);
  assert.equal(run([]).status, 0);
  assert.equal(run(['--version']).stdout.trim(), VERSION);
});

test('the wrapper and the engine inside the skill give the same result', () => {
  assert.equal(run(['themes'], ENGINE).stdout, run(['themes']).stdout);
  const list = JSON.parse(run(['themes', '--json']).stdout);
  assert.ok(list.length === 5 && list.every((t) => t.id && t.label));
});

test('validate: ok exits 0; a bad file exits 1 and lists every problem', () => {
  const ok = run(['validate', example]);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /is valid/);
  const bad = run(['validate', write('bad.json', { team: '', sport: 'generic', players: [{ number: 1, name: 'A' }], starters: {}, theme: 'neon', extra: 1 })]);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /problems/);
  for (const part of ['"team" is required', 'no player', '"theme" is "neon"', 'unknown field "extra"']) assert.match(bad.stderr, new RegExp(part));
  const broken = run(['validate', write('broken.json', '{ "team": ')]);
  assert.equal(broken.status, 1);
  assert.match(broken.stderr, /not valid JSON/);
  assert.match(run(['validate', 'missing.json']).stderr, /no such file/);
  const bom = run(['validate', write('bom.json', String.fromCharCode(0xfeff) + JSON.stringify(JSON.parse(fs.readFileSync(example, 'utf8'))))]);
  assert.equal(bom.status, 0, bom.stderr);
});

test('render writes the HTML file; theme and paper flags apply', () => {
  const out = path.join(tmp, 'out', 'card.html');
  const r = run(['render', example, '--theme', 'blueprint', '--paper', 'letter', '--out', out]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /3 pages, theme blueprint, paper US Letter/);
  const html = fs.readFileSync(out, 'utf8');
  assert.match(html, /class="card sheet-formation theme-blueprint"/);
  assert.match(html, /@page\{size:215.9mm 279.4mm/);
});

test('render defaults the output next to the input file', () => {
  const input = write('note.json', JSON.parse(fs.readFileSync(example, 'utf8')));
  assert.equal(run(['render', input]).status, 0);
  assert.ok(fs.existsSync(path.join(tmp, 'note.html')));
  assert.ok(fs.existsSync(input), 'keeps the input');
});

test('preview renders the chosen themes', () => {
  const out = path.join(tmp, 'prev.html');
  const r = run(['preview', example, '--themes', 'touchline,blueprint', '--out', out]);
  assert.equal(r.status, 0, r.stderr);
  assert.equal((fs.readFileSync(out, 'utf8').match(/<figure/g) || []).length, 2);
});

test('--sheet renders one page; a sheet the sport lacks exits 1', () => {
  const one = path.join(tmp, 'one.html');
  const r = run(['render', example, '--sheet', 'bench', '--out', one]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /1 page,/);
  assert.equal((fs.readFileSync(one, 'utf8').match(/<article/g) || []).length, 1);
  const no = run(['render', example, '--sheet', 'order', '--out', one]);
  assert.equal(no.status, 1);
  assert.match(no.stderr, /has no "order" sheet/);
  assert.equal(run(['render', example, '--sheet', 'cover']).status, 2);
});

test('formations lists the formations of a sport', () => {
  const r = run(['formations', 'football']);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /4-3-3\*/);
  assert.equal(run(['formations', 'curling']).status, 2);
  assert.match(run(['formations']).stdout, /rugby/);
});

test('usage errors exit 2', () => {
  assert.equal(run(['bogus']).status, 2);
  assert.equal(run(['render']).status, 2);
  assert.equal(run(['render', example, '--theme', 'neon']).status, 2);
  assert.equal(run(['render', example, '--paper']).status, 2);
  assert.equal(run(['pdf']).status, 2);
});

test('pdf of a missing file exits 1 with a clear message', () => {
  const r = run(['pdf', 'nope.html']);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /no such file/);
});
