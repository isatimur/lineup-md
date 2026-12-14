// Scorebook: the cheap-to-print team sheet. Typewriter type, black on white, fax-proof.

export default {
  id: 'scorebook',
  label: 'Scorebook',
  mood: 'Black on white scorebook: typewriter headline, thin rules, ink-saving pitch for the club photocopier.',
  fonts: ['Special+Elite', 'Courier+Prime:ital,wght@0,400;0,700;1,400'],
  css: `
.theme-scorebook{--bg:#ffffff;--ink:#111;--muted:#555;--rule:#bdbdbd;--accent:#111;--accent-ink:#fff;--panel:transparent;
  --grass:#ffffff;--grass2:#efefef;--line:#111;--disc:#ffffff;--disc-ink:#111;--disc-ring:#111;--name-ink:#111;
  --f-head:"Special Elite","American Typewriter","Courier New",monospace;--f-body:"Courier Prime","Courier New",monospace;--f-num:"Courier Prime","Courier New",monospace;
  --h-weight:400;--h-size:3em;--h-case:uppercase;--head-rule:.12em solid #111;--r:0}
.theme-scorebook .hd-kicker{font-family:"Courier Prime",monospace;font-weight:700;letter-spacing:.2em;font-size:.8em}
.theme-scorebook .hd-tag{font-weight:400;border-bottom:.1em solid #111}
.theme-scorebook .hd-formation{font-weight:700;font-size:2em}
.theme-scorebook .sec h2{font-weight:400;letter-spacing:.14em;color:#111;border-bottom:.1em solid #111}
.theme-scorebook .lu .n,.theme-scorebook td.n,.theme-scorebook td.o{font-weight:700}
.theme-scorebook th{font-weight:700;letter-spacing:.06em;color:#111}
.theme-scorebook .fld-bg{stroke:#111;stroke-width:.5}
.theme-scorebook .mk-n{font-weight:700}
.theme-scorebook .mk-name{font-weight:700;stroke:#fff}
.theme-scorebook .mk-disc{stroke-width:.7}
.theme-scorebook .cap{background:#111}
.theme-scorebook .box{border-radius:0}
.theme-scorebook .bcards li{border-style:solid}
`,
};
