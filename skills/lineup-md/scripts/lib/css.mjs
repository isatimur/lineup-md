// Shared layout. Themes set the variables (colour, type) and add their own touches.
// Everything inside a page is sized in em, so the fit script can shrink a page by changing one number.

export const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#dfe1dc;min-height:100vh;display:flex;flex-wrap:wrap;gap:40px;justify-content:center;align-items:flex-start;padding:40px 16px}
.defs{position:absolute;width:0;height:0}
.card{position:relative;flex:none;width:var(--w);height:var(--h);overflow:hidden;display:flex;flex-direction:column;
  font-size:calc(var(--k) * var(--scale, 1) * 10pt);line-height:1.35;overflow-wrap:anywhere;
  padding:3.4em 3.4em 3em;background:var(--bg,#fff);color:var(--ink,#111);font-family:var(--f-body,system-ui,sans-serif);
  box-shadow:0 1px 2px rgba(0,0,0,.08),0 14px 36px rgba(0,0,0,.16)}
.card ul,.card ol{list-style:none}
.card-head{flex:none;display:flex;justify-content:space-between;align-items:flex-end;gap:1.5em;padding-bottom:.8em;border-bottom:var(--head-rule,.28em solid var(--accent))}
.hd-kicker{font-family:var(--f-head);font-size:.95em;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:.35em}
.card-title{font-family:var(--f-head);font-weight:var(--h-weight,800);font-style:var(--h-style,normal);text-transform:var(--h-case,none);letter-spacing:var(--h-track,0);font-size:var(--h-size,3.4em);line-height:.95}
.hd-side{text-align:end;flex:none}
.hd-tag{font-family:var(--f-head);font-weight:700;font-size:1.05em;letter-spacing:.12em;text-transform:uppercase}
.hd-formation{font-family:var(--f-num,var(--f-head));font-weight:800;font-size:2.3em;line-height:1;color:var(--accent)}
.match{flex:none;display:flex;flex-wrap:wrap;gap:.2em 1.3em;margin-top:.7em;font-size:.95em;color:var(--muted)}
.match span:first-child{color:var(--ink);font-weight:700}
.card-body{flex:1 1 auto;min-height:0;margin-top:1em;display:flex;flex-direction:column;gap:1em;overflow:hidden}
.f-grid{flex-direction:row;gap:1.6em}
.f-pitch{position:relative;flex:1 1 0;min-width:0}
.pitch{position:absolute;inset:0;width:100%;height:100%}
.f-side{flex:0 0 17.5em;display:flex;flex-direction:column;gap:1em;min-height:0}
.f-grid.wide{flex-direction:column}
.wide .f-pitch{flex:1 1 0;min-height:0}
.wide .f-side{flex:none;flex-direction:row;gap:1.6em}
.wide .f-side .sec{flex:1 1 0;min-width:0}
.wide .lu li{padding:.18em 0}
.sec h2{font-family:var(--f-head);font-size:1.05em;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);border-bottom:.1em solid var(--rule);padding-bottom:.25em;margin-bottom:.35em}
.sec.grow{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.lu li{display:grid;grid-template-columns:2.1em minmax(0,1fr) auto;align-items:baseline;gap:.55em;padding:.36em 0;border-bottom:.06em solid var(--rule)}
.lu .n,.bcards .n{font-family:var(--f-num,var(--f-head));font-weight:800;font-size:1.2em;text-align:end;line-height:1.1}
.lu.bn li{padding:.22em 0;font-size:.92em}
.ps{font-style:normal;color:var(--muted);font-size:.85em;letter-spacing:.06em}
.cap{font-style:normal;display:inline-block;background:var(--accent);color:var(--accent-ink);font-size:.68em;font-weight:800;padding:0 .4em;border-radius:1em;vertical-align:.12em;letter-spacing:0}
.tx li{display:flex;align-items:center;gap:.6em;padding:.22em 0;font-family:var(--f-hand,var(--f-body));font-size:1.05em}
.box{flex:none;width:.95em;height:.95em;border:.12em solid var(--ink);border-radius:.12em}

.fld-bg{fill:var(--grass)}
.fld-mow{fill:var(--grass2)}
.fld-line{fill:none;stroke:var(--line);stroke-width:.5;stroke-linecap:round;stroke-linejoin:round}
.fld-solid{fill:var(--line)}
.fld-dirt{fill:var(--dirt,var(--grass2));stroke:none}
.fld-grass-in{fill:var(--grass);stroke:none}
.fld-net{stroke-width:1.1}
.fld-dash{stroke-dasharray:2 2}
.fld-red{stroke:var(--red,var(--line))}
.fld-blue{stroke:var(--blue,var(--line))}
.fld-crease{fill:var(--blue,var(--line));fill-opacity:.35}
.fld-grain{display:none;fill:#000;mix-blend-mode:multiply;opacity:.4;pointer-events:none}
.mk-disc{fill:var(--disc);stroke:var(--disc-ring);stroke-width:.55}
.mk-n{fill:var(--disc-ink);font-family:var(--f-num,var(--f-head));font-weight:800}
.mk-name{fill:var(--name-ink,#fff);font-family:var(--f-body);font-weight:700;paint-order:stroke;stroke:var(--grass);stroke-width:.9;stroke-linejoin:round}
.mk-cap{fill:var(--accent);stroke:var(--disc-ring);stroke-width:.3}
.mk-cap-t{fill:var(--accent-ink);font-family:var(--f-head);font-weight:800}
.mk-serve{fill:none;stroke:var(--name-ink,#fff);stroke-width:.9;stroke-dasharray:2 1.4}

table{width:100%;border-collapse:collapse}
th{font-family:var(--f-head);font-size:.82em;font-weight:700;letter-spacing:.1em;text-transform:uppercase;text-align:start;color:var(--muted);padding:.3em .4em;border-bottom:.18em solid var(--ink)}
td{padding:.3em .4em;border-bottom:.06em solid var(--rule);vertical-align:middle}
td.n,td.o{font-family:var(--f-num,var(--f-head));font-weight:800;font-size:1.15em;text-align:end;width:2.6em}
td.nm{font-weight:600}
.cell{border-inline-start:.06em solid var(--rule)}
.ord td{height:3.3em}
.ord td.cell{width:2.6em}
.ord th:not(:nth-child(-n+4)){text-align:center}
.lines{flex:1;min-height:6em;margin-top:.2em;background:repeating-linear-gradient(to bottom,transparent 0,transparent 2.35em,var(--rule) 2.35em,var(--rule) 2.45em)}
.bcards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6em}
.bcards li{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;column-gap:.7em;align-items:center;padding:.55em .7em;border:.1em solid var(--rule);background:var(--panel,transparent);border-radius:var(--r,.3em)}
.bcards .n{grid-row:1/3;font-size:2em;color:var(--accent)}
.bcards .nm{font-weight:700;line-height:1.15}
.bcards .ps{grid-column:2}
.bcards li.none{display:block;grid-column:1/-1;color:var(--muted)}
.log{flex:1;height:100%}
.log td{height:2.9em}
.log th:first-child,.log td:first-child{width:2.4em}
.s-cols{display:grid;gap:2em;align-items:start}
.s-cols.two{grid-template-columns:1fr 1fr;gap:1.6em}
.rst td{height:2.35em}
.rst td.cell{width:3.6em}
.rst td.cell.wide{width:9em}
.rst th:nth-child(4),.rst td.st{text-align:center;width:2.6em}
.dot{display:inline-block;width:.8em;height:.8em;border-radius:50%;background:var(--accent)}
.r-note{flex:none;font-size:.88em;color:var(--muted)}
.r-grid{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,minmax(0,1fr));gap:1em 1.4em}
.rot{display:flex;flex-direction:column;min-height:0;min-width:0}
.rot figcaption{font-family:var(--f-head);font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:.95em;color:var(--accent);margin-bottom:.3em}
.rot .pitch{position:static;flex:1;min-height:0}
.preview{display:flex;flex-direction:column;align-items:center;gap:12px}
.preview figcaption{font:500 14px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#26282c}
.preview figcaption span{color:#5f6368;font-weight:400}
@media print{
  html,body{width:var(--page-w)}
  body{background:none;padding:0;display:block;min-height:0}
  .card{box-shadow:none;break-after:page;page-break-after:always}
  .card:last-of-type{break-after:auto;page-break-after:auto}
}`;
