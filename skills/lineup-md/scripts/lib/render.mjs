// Render a lineup document to one self-contained, print-ready HTML file.
// One page per sheet: formation, order (baseball, softball, volleyball), bench and roster.
// A small inline script shrinks the text until each page fits (data-fit="ok" on <html>).

import { esc, langDir } from './text.mjs';
import { PAPERS, DEFAULT_PAPER } from './papers.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';
import { sportOf, fieldMarkup, shortName } from './sports.mjs';
import { BASE_CSS } from './css.mjs';

export const SHEET_IDS = ['formation', 'order', 'bench', 'roster'];

// Shrink the text in small steps until the body of each page fits. Runs again after
// web fonts load and before printing. Sets data-fit on <html> for the checks.
const FIT_SCRIPT = `(function(){function fit(){var bad=0;document.querySelectorAll('.card').forEach(function(c){var b=c.querySelector('.card-body');var s=1;c.style.setProperty('--scale','1');while(b&&b.scrollHeight>b.clientHeight+1&&s>0.56){s=Math.round((s-0.03)*100)/100;c.style.setProperty('--scale',String(s));}c.setAttribute('data-scale',String(s));if(b&&b.scrollHeight>b.clientHeight+1)bad++;});document.documentElement.setAttribute('data-fit',bad?'overflow':'ok');}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('beforeprint',fit);})();`;

const GRAIN = `<svg class="defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><filter id="lu-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .9 .9 .9 0 -.55"/></filter></defs></svg>`;

function pickTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`unknown theme "${id}"; use one of: ${THEME_IDS.join(', ')}`);
  return theme;
}

function pickPaper(id) {
  const paper = PAPERS[id];
  if (!paper) throw new Error(`unknown paper "${id}"; use one of: ${Object.keys(PAPERS).join(', ')}`);
  return paper;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

/** Everything the sheets need, derived from a valid document. */
export function model(doc) {
  const sport = sportOf(doc.sport);
  const formation = doc.formation || sport.default;
  const slots = sport.formations[formation];
  const byNum = new Map(doc.players.map((p) => [p.number, p]));
  const starters = slots.map((slot) => ({ slot, player: byNum.get(doc.starters[slot.id]) }));
  const startNums = new Set(starters.map((s) => s.player.number));
  const subs = doc.subs
    ? doc.subs.map((n) => byNum.get(n))
    : doc.players.filter((p) => !startNums.has(p.number)).sort((a, b) => a.number - b.number);
  const sheets = ['formation', ...(sport.order ? ['order'] : []), 'bench', 'roster'];
  return { doc, sport, sportId: doc.sport, formation, slots, byNum, starters, startNums, subs, sheets };
}

/** The sheet ids a document prints, in page order. */
export const sheetList = (doc) => model(doc).sheets;

const span = (cls, text) => (text ? `<span class="${cls}" dir="auto">${esc(text)}</span>` : '');

function head(m, tag) {
  const { doc, sport } = m;
  const kicker = [doc.season, sport.label].filter(Boolean).join(' · ');
  return `<header class="card-head"><div class="hd-main"><p class="hd-kicker" dir="auto">${esc(kicker)}</p><h1 class="card-title" dir="auto">${esc(doc.team)}</h1></div><div class="hd-side"><p class="hd-tag">${esc(tag)}</p><p class="hd-formation">${esc(m.formation)}</p></div></header>`;
}

function matchLine(doc) {
  const x = doc.match;
  if (!x) return '';
  const vs = x.opponent ? `${x.home === false ? 'at' : x.home === true ? 'v' : 'vs'} ${x.opponent}` : '';
  const parts = [vs, x.competition, x.date, x.kickoff, x.venue].filter(Boolean);
  return parts.length ? `<p class="match">${parts.map((p) => `<span dir="auto">${esc(p)}</span>`).join('')}</p>` : '';
}

const posText = (p) => (p.positions || []).join(' · ');

/** The field with its markers. `nums` maps slot id to a player; `r` scales the discs. */
function field(m, assign, { names = true, serve = false } = {}) {
  const { w, h, r } = m.sport.field;
  const cap = m.doc.captain;
  const marks = m.slots
    .map((s) => {
      const p = assign.get(s.id);
      if (!p) return '';
      const cx = ((s.x / 100) * w).toFixed(2);
      const cy = ((s.y / 100) * h).toFixed(2);
      const n = `<text class="mk-n" x="${cx}" y="${(+cy + r * 0.4).toFixed(2)}" font-size="${(r * 1.12).toFixed(2)}" text-anchor="middle">${esc(p.number)}</text>`;
      const nm = names ? `<text class="mk-name" x="${cx}" y="${(+cy + r + r * 0.62).toFixed(2)}" font-size="${(r * 0.52).toFixed(2)}" text-anchor="middle" dir="auto">${esc(shortName(p.name))}</text>` : '';
      const badge = cap === p.number ? `<circle class="mk-cap" cx="${(+cx + r * 0.82).toFixed(2)}" cy="${(+cy - r * 0.82).toFixed(2)}" r="${(r * 0.36).toFixed(2)}"/><text class="mk-cap-t" x="${(+cx + r * 0.82).toFixed(2)}" y="${(+cy - r * 0.82 + r * 0.13).toFixed(2)}" font-size="${(r * 0.4).toFixed(2)}" text-anchor="middle">C</text>` : '';
      const ring = serve && s.id === 'P1' ? `<circle class="mk-serve" cx="${cx}" cy="${cy}" r="${(r * 1.22).toFixed(2)}"/>` : '';
      return `<g class="mk">${ring}<circle class="mk-disc" cx="${cx}" cy="${cy}" r="${r}"/>${n}${nm}${badge}</g>`;
    })
    .join('');
  return `<svg class="pitch" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMin meet" role="img" aria-label="${esc(m.sport.label)} ${esc(m.formation)} formation"><rect class="fld-bg" width="${w}" height="${h}"/><rect class="fld-grain" width="${w}" height="${h}" filter="url(#lu-grain)"/>${fieldMarkup(m.sportId)}${marks}</svg>`;
}

function formationSheet(m) {
  const { doc } = m;
  const lineup = m.starters
    .map(({ slot, player }) => `<li><b class="n">${esc(player.number)}</b><span class="nm" dir="auto">${esc(player.name)}${doc.captain === player.number ? ' <em class="cap">C</em>' : ''}</span><i class="ps">${esc(slot.label)}</i></li>`)
    .join('');
  const bench = m.subs.map((p) => `<li><b class="n">${esc(p.number)}</b><span class="nm" dir="auto">${esc(p.name)}</span><i class="ps">${esc((p.positions || [])[0] || '')}</i></li>`).join('');
  const tactics = doc.tactics?.length
    ? `<section class="sec tactics"><h2>Tactics</h2><ul class="tx">${doc.tactics.map((t) => `<li><span class="box"></span><span dir="auto">${esc(t)}</span></li>`).join('')}</ul></section>`
    : '';
  const assign = new Map(m.starters.map((s) => [s.slot.id, s.player]));
  return {
    head: head(m, 'Formation sheet') + matchLine(doc),
    body: `<div class="card-body f-grid${m.sport.field.w / m.sport.field.h >= 0.9 ? ' wide' : ''}"><div class="f-pitch">${field(m, assign)}</div><aside class="f-side"><section class="sec"><h2>Starting lineup</h2><ol class="lu">${lineup}</ol></section>${m.subs.length ? `<section class="sec"><h2>Bench</h2><ul class="lu bn">${bench}</ul></section>` : ''}${tactics}</aside></div>`,
  };
}

function battingSheet(m) {
  const { doc } = m;
  const order = doc.order || m.starters.map((s) => s.player.number);
  const inn = m.sportId === 'softball' ? 7 : 9;
  const slotOf = new Map(m.starters.map((s) => [s.player.number, s.slot.label]));
  const rows = order
    .map((n, i) => {
      const p = m.byNum.get(n);
      return `<tr><td class="o">${i + 1}</td><td class="n">${esc(p.number)}</td><td class="nm" dir="auto">${esc(p.name)}</td><td class="ps">${esc(slotOf.get(n))}</td>${'<td class="cell"></td>'.repeat(inn)}</tr>`;
    })
    .join('');
  const heads = Array.from({ length: inn }, (_, i) => `<th>${i + 1}</th>`).join('');
  return {
    head: head(m, 'Batting order') + matchLine(doc),
    body: `<div class="card-body o-body"><table class="ord"><thead><tr><th>Bat</th><th>No.</th><th>Player</th><th>Pos</th>${heads}</tr></thead><tbody>${rows}</tbody></table><section class="sec grow"><h2>Pitching and notes</h2><div class="lines"></div></section></div>`,
  };
}

/** Rotate a volleyball lineup one step clockwise: P2 -> P1 -> P6 -> P5 -> P4 -> P3 -> P2. */
export function rotate(map) {
  return new Map([['P1', map.get('P2')], ['P6', map.get('P1')], ['P5', map.get('P6')], ['P4', map.get('P5')], ['P3', map.get('P4')], ['P2', map.get('P3')]]);
}

function rotationSheet(m) {
  let cur = new Map(m.starters.map((s) => [s.slot.id, s.player]));
  const cells = [];
  for (let i = 1; i <= 6; i++) {
    cells.push(`<figure class="rot"><figcaption>Rotation ${i}</figcaption>${field(m, cur, { serve: true })}</figure>`);
    cur = rotate(cur);
  }
  return {
    head: head(m, 'Rotation order') + matchLine(m.doc),
    body: `<div class="card-body r-body"><div class="r-grid">${cells.join('')}</div><p class="r-note">The ring marks the server in position 1. After each side-out, every player moves one step clockwise.</p></div>`,
  };
}

function benchSheet(m) {
  const { doc, sport } = m;
  const title = m.sportId === 'baseball' || m.sportId === 'softball' ? 'Dugout card' : 'Bench card';
  const cards = m.subs.length
    ? m.subs.map((p) => `<li><b class="n">${esc(p.number)}</b><span class="nm" dir="auto">${esc(p.name)}</span><i class="ps" dir="auto">${esc(posText(p))}</i></li>`).join('')
    : '<li class="none">No substitutes named.</li>';
  const rows = Array.from({ length: sport.subs }, (_, i) => `<tr><td class="o">${i + 1}</td>${'<td class="cell"></td>'.repeat(5)}</tr>`).join('');
  return {
    head: head(m, title) + matchLine(doc),
    body: `<div class="card-body b-body"><section class="sec"><h2>${esc(title === 'Dugout card' ? 'In the dugout' : 'On the bench')}</h2><ul class="bcards">${cards}</ul></section><section class="sec grow"><h2>Substitution log</h2><table class="log"><thead><tr><th>#</th><th>${esc(sport.unit)}</th><th>Off</th><th>On</th><th>Score</th><th>Notes</th></tr></thead><tbody>${rows}</tbody></table></section></div>`,
  };
}

function rosterSheet(m) {
  const { doc } = m;
  const players = [...doc.players].sort((a, b) => a.number - b.number);
  const two = players.length > 18;
  const row = (p) => `<tr><td class="n">${esc(p.number)}</td><td class="nm" dir="auto">${esc(p.name)}${doc.captain === p.number ? ' <em class="cap">C</em>' : ''}</td><td class="ps" dir="auto">${esc(posText(p))}</td><td class="st">${m.startNums.has(p.number) ? '<span class="dot"></span>' : ''}</td>${two ? '' : '<td class="cell"></td><td class="cell"></td><td class="cell wide"></td>'}</tr>`;
  const thead = `<thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>XI</th>${two ? '' : '<th>Kit</th><th>Paid</th><th>Notes</th>'}</tr></thead>`;
  const tables = two
    ? [players.slice(0, Math.ceil(players.length / 2)), players.slice(Math.ceil(players.length / 2))]
    : [players];
  return {
    head: head(m, 'Season roster'),
    body: `<div class="card-body s-body"><div class="s-cols${two ? ' two' : ''}">${tables.map((t) => `<table class="rst">${thead}<tbody>${t.map(row).join('')}</tbody></table>`).join('')}</div><p class="r-note">${players.length} players${doc.coach ? ` · Coach ${esc(doc.coach)}` : ''} · the dot marks the starting lineup.</p></div>`,
  };
}

const BUILD = { formation: formationSheet, order: (m) => (m.sport.order === 'batting' ? battingSheet(m) : rotationSheet(m)), bench: benchSheet, roster: rosterSheet };

function sheet(m, id, theme, paper) {
  const k = (paper.w / 210).toFixed(4);
  const { head: h, body } = BUILD[id](m);
  return `<article class="card sheet-${id} theme-${theme.id}" style="--w:${paper.w}mm;--h:${paper.h}mm;--k:${k}">
${h}
${body}
</article>`;
}

function page({ doc, themes, paper, body, webfonts }) {
  const lang = doc.lang || 'en';
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${langDir(lang)}" data-fit="pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.team)}</title>
${webfonts ? fontLink(themes) : ''}
<style>
@page{size:${paper.w}mm ${paper.h}mm;margin:0}
:root{--page-w:${paper.w}mm;--page-h:${paper.h}mm}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}
</style>
</head>
<body>
${GRAIN}
${body}
<script>${FIT_SCRIPT}</script>
</body>
</html>
`;
}

/** Render the sheets of one document. `sheet` is one id or "all". */
export function renderCard(doc, { theme, paper, sheet: which = 'all', webfonts = true } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const m = model(doc);
  let ids = m.sheets;
  if (which !== 'all') {
    if (!SHEET_IDS.includes(which)) throw new Error(`unknown sheet "${which}"; use one of: ${SHEET_IDS.join(', ')}, all`);
    if (!ids.includes(which)) throw new Error(`${doc.sport} has no "${which}" sheet; its sheets are: ${ids.join(', ')}`);
    ids = [which];
  }
  return page({ doc, themes: [t], paper: p, body: ids.map((id) => sheet(m, id, t, p)).join('\n'), webfonts });
}

/** Render the formation sheet in several themes side by side, for the user to pick one. */
export function renderPreview(doc, { themes = THEME_IDS, paper, webfonts = true } = {}) {
  const list = themes.map(pickTheme);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const m = model(doc);
  const body = list
    .map((t) => `<figure class="preview">${sheet(m, 'formation', t, p)}<figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`)
    .join('\n');
  return page({ doc, themes: list, paper: p, body, webfonts });
}
