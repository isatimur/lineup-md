// Sport data: formations are data, not code. Every slot is a position on the
// field in percent (x across, y down; the team attacks toward y = 0).
// test/sports.test.mjs proves that no two slots in a formation overlap.

const rows = (spec) =>
  spec.flatMap(([y, ids]) => ids.map((id, i) => ({ id, label: id, x: 10 + (80 * (i + 0.5)) / ids.length, y })));
const pts = (list) => list.map(([id, x, y, label]) => ({ id, label: label || id, x, y }));
const roles = (labels) => pts([['P4', 20, 22], ['P3', 50, 22], ['P2', 80, 22], ['P5', 20, 74], ['P6', 50, 74], ['P1', 80, 74]]).map((s, i) => ({ ...s, label: labels[i] }));

const FOOTBALL = {
  '4-4-2': rows([[91, ['GK']], [75, ['LB', 'LCB', 'RCB', 'RB']], [52, ['LM', 'LCM', 'RCM', 'RM']], [26, ['LS', 'RS']]]),
  '4-3-3': rows([[91, ['GK']], [75, ['LB', 'LCB', 'RCB', 'RB']], [52, ['LCM', 'CM', 'RCM']], [24, ['LW', 'ST', 'RW']]]),
  '4-2-3-1': rows([[91, ['GK']], [76, ['LB', 'LCB', 'RCB', 'RB']], [60, ['LDM', 'RDM']], [41, ['LAM', 'CAM', 'RAM']], [20, ['ST']]]),
  '3-5-2': rows([[91, ['GK']], [76, ['LCB', 'CB', 'RCB']], [52, ['LWB', 'LCM', 'CM', 'RCM', 'RWB']], [24, ['LS', 'RS']]]),
  '5-3-2': rows([[91, ['GK']], [76, ['LWB', 'LCB', 'CB', 'RCB', 'RWB']], [52, ['LCM', 'CM', 'RCM']], [24, ['LS', 'RS']]]),
  '4-1-4-1': rows([[91, ['GK']], [76, ['LB', 'LCB', 'RCB', 'RB']], [62, ['DM']], [46, ['LM', 'LCM', 'RCM', 'RM']], [22, ['ST']]]),
  '3-4-3': rows([[91, ['GK']], [76, ['LCB', 'CB', 'RCB']], [52, ['LM', 'LCM', 'RCM', 'RM']], [24, ['LW', 'ST', 'RW']]]),
};

const BASEBALL = {
  standard: pts([['P', 50, 62], ['C', 50, 90], ['1B', 74, 66], ['2B', 62, 50], ['SS', 38, 50], ['3B', 26, 66], ['LF', 20, 28], ['CF', 50, 18], ['RF', 80, 28]]),
  'infield-in': pts([['P', 50, 64], ['C', 50, 90], ['1B', 74, 76], ['2B', 66, 56], ['SS', 34, 56], ['3B', 26, 76], ['LF', 20, 26], ['CF', 50, 16], ['RF', 80, 26]]),
};

export const SPORTS = {
  football: {
    label: 'Football',
    unit: 'Min',
    subs: 5,
    field: { w: 68, h: 105, r: 4.4 },
    formations: FOOTBALL,
    default: '4-3-3',
  },
  basketball: {
    label: 'Basketball',
    unit: 'Min',
    subs: 10,
    field: { w: 50, h: 47, r: 3.6 },
    formations: {
      '1-2-2': pts([['PG', 50, 76], ['SG', 82, 52], ['SF', 18, 52], ['PF', 72, 24], ['C', 28, 24]]),
      '1-4-high': pts([['PG', 50, 80], ['SG', 86, 56], ['SF', 14, 56], ['PF', 66, 36], ['C', 34, 36]]),
    },
    default: '1-2-2',
  },
  baseball: { label: 'Baseball', unit: 'Inn', subs: 6, field: { w: 100, h: 100, r: 5 }, formations: BASEBALL, default: 'standard', order: 'batting' },
  softball: { label: 'Softball', unit: 'Inn', subs: 6, field: { w: 100, h: 100, r: 5 }, formations: BASEBALL, default: 'standard', order: 'batting' },
  volleyball: {
    label: 'Volleyball',
    unit: 'Set',
    subs: 12,
    field: { w: 100, h: 100, r: 7.5 },
    formations: {
      '5-1': roles(['OH', 'MB', 'OP', 'OH', 'MB', 'S']),
      '6-2': roles(['OH', 'MB', 'S', 'OH', 'MB', 'S']),
    },
    default: '5-1',
    order: 'rotation',
  },
  hockey: {
    label: 'Hockey',
    unit: 'Per',
    subs: 8,
    field: { w: 40, h: 80, r: 3.8 },
    formations: {
      standard: pts([['G', 50, 86], ['LD', 28, 72], ['RD', 72, 72], ['LW', 17, 40], ['C', 50, 46], ['RW', 83, 40]]),
      forecheck: pts([['G', 50, 86], ['LD', 28, 58], ['RD', 72, 58], ['LW', 17, 24], ['C', 50, 32], ['RW', 83, 24]]),
    },
    default: 'standard',
  },
  rugby: {
    label: 'Rugby',
    unit: 'Min',
    subs: 8,
    field: { w: 70, h: 100, r: 3.4 },
    formations: {
      '15s': pts([
        ['LP', 28, 26], ['HK', 50, 26], ['TP', 72, 26], ['LK', 39, 38], ['RK', 61, 38], ['BF', 22, 50], ['N8', 50, 50], ['OF', 78, 50],
        ['SH', 50, 63], ['FH', 38, 71], ['IC', 57, 77], ['OC', 77, 83], ['LW', 10, 84], ['RW', 92, 89], ['FB', 44, 90],
      ]),
      '7s': pts([['LP', 28, 36], ['HK', 50, 36], ['TP', 72, 36], ['SH', 50, 54], ['FH', 36, 68], ['CE', 62, 76], ['WG', 86, 84]]),
    },
    default: '15s',
  },
  generic: {
    label: 'Generic',
    unit: 'Min',
    subs: 6,
    field: { w: 50, h: 75, r: 4 },
    formations: {
      '2-2': pts([['GK', 50, 86], ['LD', 28, 66], ['RD', 72, 66], ['LF', 28, 30], ['RF', 72, 30]]),
      '1-2-1': pts([['GK', 50, 86], ['D', 50, 68], ['LM', 22, 48], ['RM', 78, 48], ['F', 50, 24]]),
      '2-1-1': pts([['GK', 50, 86], ['LD', 28, 68], ['RD', 72, 68], ['M', 50, 48], ['F', 50, 24]]),
    },
    default: '2-2',
  },
};

export const SPORT_ALIASES = { soccer: 'football' };
export const SPORT_IDS = [...Object.keys(SPORTS).slice(0, 1), 'soccer', ...Object.keys(SPORTS).slice(1)];

/** Resolve a sport id or alias to its data, or null. */
export function sportOf(id) {
  return SPORTS[SPORT_ALIASES[id] || id] || null;
}

/** The slots of one formation, or null. */
export function slotsOf(sportId, formationId) {
  const s = sportOf(sportId);
  return s?.formations[formationId] || null;
}

// ---- Field drawings (lines only; the theme paints them) ----

const L = (d, cls = '') => `<path class="fld-line ${cls}" d="${d}"/>`;
const R = (x, y, w, h, cls = '') => `<rect class="fld-line ${cls}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const C = (x, y, r, cls = '') => `<circle class="fld-line ${cls}" cx="${x}" cy="${y}" r="${r}"/>`;

function mowing(w, h, n) {
  const step = h / n;
  let out = '';
  for (let i = 0; i < n; i += 2) out += `<rect class="fld-mow" x="0" y="${(i * step).toFixed(2)}" width="${w}" height="${step.toFixed(2)}"/>`;
  return out;
}

const DRAW = {
  football: () =>
    mowing(68, 105, 14) +
    R(2, 2, 64, 101) + L('M2 52.5H66') + C(34, 52.5, 9, '') +
    R(15.5, 2, 37, 16) + R(15.5, 87, 37, 16) + R(25, 2, 18, 5.6) + R(25, 97.4, 18, 5.6) +
    L('M26.4 18A9 9 0 0 0 41.6 18') + L('M26.4 87A9 9 0 0 1 41.6 87') +
    R(29.5, 0.2, 9, 1.8, 'fld-solid') + R(29.5, 103, 9, 1.8, 'fld-solid') +
    L('M2 4.5A2.5 2.5 0 0 0 4.5 2') + L('M63.5 2A2.5 2.5 0 0 0 66 4.5') + L('M2 100.5A2.5 2.5 0 0 1 4.5 103') + L('M63.5 103A2.5 2.5 0 0 1 66 100.5'),
  basketball: () =>
    R(2, 2, 46, 43) + R(17, 2, 16, 19) + L('M17 21H33') + C(25, 21, 6) + L('M5 2V14A20 20 0 0 0 45 14V2') +
    L('M21 4.5H29') + C(25, 6.4, 1.1, 'fld-solid') + L('M19 45A6 6 0 0 1 31 45') + L('M17 8h-2M17 12h-2M33 8h2M33 12h2'),
  baseball: () =>
    '<circle class="fld-dirt" cx="50" cy="68" r="27"/>' +
    L('M50 90L4 44') + L('M50 90L96 44') + L('M4 44A48 48 0 0 1 96 44') +
    '<path class="fld-dirt" d="M50 90L72 68L50 46L28 68Z"/>' +
    L('M50 90L72 68L50 46L28 68Z') +
    '<path class="fld-grass-in" d="M50 83L65 68L50 53L35 68Z"/>' +
    R(70, 66, 4, 4, 'fld-solid') + R(48, 44, 4, 4, 'fld-solid') + R(26, 66, 4, 4, 'fld-solid') +
    '<path class="fld-line fld-solid" d="M47.5 90h5v-2.2L50 86l-2.5 1.8Z"/>' + C(50, 64.5, 2, 'fld-solid'),
  volleyball: () =>
    R(4, 4, 92, 92) + L('M4 35H96') + L('M2 4H98', 'fld-net') + L('M4 4v-1M96 4v-1'),
  hockey: () =>
    '<rect class="fld-line" x="2" y="2" width="36" height="76" rx="9"/>' +
    L('M2 40H38', 'fld-red') + L('M2 27H38M2 53H38', 'fld-blue') + L('M4.5 9H35.5M4.5 71H35.5') +
    C(20, 40, 5) + C(10, 16, 4) + C(30, 16, 4) + C(10, 64, 4) + C(30, 64, 4) +
    L('M16 71A4 4 0 0 0 24 71', 'fld-crease') + L('M16 9A4 4 0 0 1 24 9', 'fld-crease'),
  rugby: () =>
    mowing(70, 100, 10) +
    R(2, 2, 66, 96) + L('M2 8H68') + L('M2 92H68') + L('M2 50H68') + L('M2 24H68M2 76H68', 'fld-dash') + L('M2 40H68M2 60H68', 'fld-dash') +
    L('M29 8V3M41 8V3M29 5.5H41M29 92V97M41 92V97M29 94.5H41'),
  generic: () =>
    R(2, 2, 46, 71) + L('M2 37.5H48') + C(25, 37.5, 7) +
    R(14, 2, 22, 9) + R(14, 64, 22, 9) + R(20, 0.4, 10, 1.6, 'fld-solid') + R(20, 73, 10, 1.6, 'fld-solid'),
};

/** Short display name for a disc label: the last word, cut to nine characters. */
export function shortName(name) {
  const parts = String(name ?? '').trim().split(/\s+/);
  const word = [...(parts[parts.length - 1] || '')];
  return word.length > 9 ? word.slice(0, 8).join('') + '.' : word.join('');
}

/** The unscaled drawing for a sport (lines and surface only). */
export function fieldMarkup(sportId) {
  const id = SPORT_ALIASES[sportId] || (sportId === 'softball' ? 'baseball' : sportId);
  return DRAW[id] ? DRAW[id]() : '';
}
