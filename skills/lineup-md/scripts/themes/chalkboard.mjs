// Chalkboard: the dressing-room board. Chalk on slate, hand lettering.

export default {
  id: 'chalkboard',
  label: 'Chalkboard',
  mood: 'Dressing-room board: chalk lettering on slate, yellow chalk accents, loose hand-drawn feel.',
  fonts: ['Caveat+Brush', 'Patrick+Hand'],
  css: `
.theme-chalkboard{--bg:#26362e;--ink:#f1efe4;--muted:#b7c2b4;--rule:rgba(241,239,228,.28);--accent:#ffd766;--accent-ink:#26362e;--panel:rgba(255,255,255,.05);
  --grass:#1d2a24;--grass2:#21302a;--line:#f1efe4;--disc:#f1efe4;--disc-ink:#1d2a24;--disc-ring:#ffd766;--name-ink:#f1efe4;
  --f-head:"Caveat Brush","Segoe Print",cursive;--f-body:"Patrick Hand","Segoe Print","Comic Sans MS",sans-serif;
  --h-weight:400;--h-size:4.2em;--h-track:.01em;--head-rule:.14em dashed rgba(241,239,228,.55);--r:.6em}
.theme-chalkboard{background-image:radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.07),transparent 60%),radial-gradient(ellipse at 80% 90%,rgba(255,255,255,.05),transparent 55%)}
.theme-chalkboard .hd-kicker{font-weight:400;font-size:1.2em;letter-spacing:.08em}
.theme-chalkboard .hd-tag{font-weight:400;font-size:1.4em;letter-spacing:.04em}
.theme-chalkboard .sec h2{font-weight:400;font-size:1.5em;letter-spacing:.04em;text-transform:none;border-bottom:.1em dashed rgba(241,239,228,.5)}
.theme-chalkboard .lu .n,.theme-chalkboard td.n,.theme-chalkboard td.o{font-weight:400;font-size:1.5em}
.theme-chalkboard th{font-weight:400;font-size:1.1em;letter-spacing:.04em;text-transform:none;border-bottom-color:#f1efe4}
.theme-chalkboard .fld-bg{stroke:#f1efe4;stroke-width:.5;stroke-dasharray:3 1.4;fill:#1d2a24}
.theme-chalkboard .fld-line{stroke-width:.55;stroke-dasharray:none}
.theme-chalkboard .fld-mow{fill:transparent}
.theme-chalkboard .mk-n{font-weight:400}
.theme-chalkboard .mk-name{font-weight:400}
.theme-chalkboard .box{border-style:dashed}
.theme-chalkboard .bcards li{border-style:dashed}
.theme-chalkboard .cap{background:#ffd766}
`,
};
