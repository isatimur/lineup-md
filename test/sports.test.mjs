// Sport data: formations never overlap, slots stay on the field, every sport draws.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SPORTS, SPORT_IDS, sportOf, fieldMarkup, shortName } from '../skills/lineup-md/scripts/lib/sports.mjs';

test('every formation has unique slot ids, on the field, with no overlapping discs', () => {
  for (const [sid, sport] of Object.entries(SPORTS)) {
    const { w, h, r } = sport.field;
    assert.ok(sport.formations[sport.default], `${sid}: default formation exists`);
    for (const [fid, slots] of Object.entries(sport.formations)) {
      const label = `${sid} ${fid}`;
      assert.equal(new Set(slots.map((s) => s.id)).size, slots.length, `${label}: unique slot ids`);
      for (const s of slots) {
        const x = (s.x / 100) * w;
        const y = (s.y / 100) * h;
        assert.ok(x - r >= 0 && x + r <= w && y - r >= 0 && y + r <= h, `${label}: ${s.id} stays on the field`);
      }
      for (let i = 0; i < slots.length; i++) {
        for (let j = i + 1; j < slots.length; j++) {
          const dx = ((slots[i].x - slots[j].x) / 100) * w;
          const dy = ((slots[i].y - slots[j].y) / 100) * h;
          const gap = Math.hypot(dx, dy);
          assert.ok(gap >= 2 * r + 1, `${label}: ${slots[i].id} and ${slots[j].id} are ${gap.toFixed(1)} apart; need ${(2 * r + 1).toFixed(1)}`);
        }
      }
    }
  }
});

test('football formations hold 11 players, and every sport draws its field', () => {
  for (const [id, slots] of Object.entries(SPORTS.football.formations)) assert.equal(slots.length, 11, id);
  assert.equal(Object.values(SPORTS.rugby.formations['15s']).length, 15);
  for (const id of SPORT_IDS) assert.match(fieldMarkup(id), /fld-line/, id);
  assert.equal(sportOf('soccer'), SPORTS.football);
  assert.equal(sportOf('curling'), null);
});

test('shortName keeps the last word and cuts long ones', () => {
  assert.equal(shortName('Milo Carver'), 'Carver');
  assert.equal(shortName('Kane Rutherford'), 'Rutherfo.');
  assert.equal(shortName('سامر الخطيب'), 'الخطيب');
  assert.equal(shortName(''), '');
});
