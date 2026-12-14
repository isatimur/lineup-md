// Blueprint: a technical drawing. White ink on engineering blue, monospaced labels.

export default {
  id: 'blueprint',
  label: 'Blueprint',
  mood: 'Technical drawing: white linework on engineering blue, monospaced labels, cyan callouts.',
  fonts: ['Space+Grotesk:wght@500;700', 'IBM+Plex+Mono:wght@400;500;600'],
  css: `
.theme-blueprint{--bg:#123a7a;--ink:#eaf3ff;--muted:#9fc0ec;--rule:rgba(234,243,255,.3);--accent:#7fd8ff;--accent-ink:#0c2b5c;--panel:rgba(255,255,255,.06);
  --grass:#0e2f66;--grass2:#103470;--line:#eaf3ff;--disc:#123a7a;--disc-ink:#eaf3ff;--disc-ring:#7fd8ff;--name-ink:#eaf3ff;
  --f-head:"Space Grotesk","Arial Narrow",sans-serif;--f-body:"IBM Plex Mono","SF Mono",Menlo,monospace;--f-num:"IBM Plex Mono",monospace;
  --h-weight:700;--h-size:3em;--h-track:-.03em;--head-rule:.1em solid #eaf3ff;--r:0}
.theme-blueprint{background-image:linear-gradient(rgba(234,243,255,.07) .06em,transparent .06em),linear-gradient(90deg,rgba(234,243,255,.07) .06em,transparent .06em);background-size:2em 2em}
.theme-blueprint .card-title{text-transform:uppercase}
.theme-blueprint .hd-kicker{font-family:"IBM Plex Mono",monospace;font-weight:500;letter-spacing:.2em;font-size:.8em}
.theme-blueprint .hd-tag{font-family:"IBM Plex Mono",monospace;font-size:.85em;color:#7fd8ff;border:.1em solid #7fd8ff;padding:.2em .6em}
.theme-blueprint .hd-formation{font-weight:600;font-family:"IBM Plex Mono",monospace;font-size:1.9em}
.theme-blueprint .sec h2{font-family:"IBM Plex Mono",monospace;font-size:.82em;letter-spacing:.2em;font-weight:600}
.theme-blueprint .lu .n,.theme-blueprint td.n,.theme-blueprint td.o{font-weight:600;font-size:1.05em}
.theme-blueprint th{font-family:"IBM Plex Mono",monospace;letter-spacing:.12em;border-bottom-color:#eaf3ff}
.theme-blueprint .fld-bg{stroke:#eaf3ff;stroke-width:.4}
.theme-blueprint .fld-line{stroke-width:.4}
.theme-blueprint .fld-mow{fill:transparent}
.theme-blueprint .mk-n{font-weight:600}
.theme-blueprint .mk-name{font-family:"IBM Plex Mono",monospace;font-weight:500}
.theme-blueprint .mk-disc{stroke-width:.7}
.theme-blueprint .box{border-radius:0}
`,
};
