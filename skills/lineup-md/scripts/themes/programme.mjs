// Programme: the matchday programme. High-contrast serif headline, navy and gold.

export default {
  id: 'programme',
  label: 'Matchday programme',
  mood: 'Printed matchday programme: Didone headline, navy pitch, gold discs and lines.',
  fonts: ['Playfair+Display:ital,wght@0,800;0,900;1,800', 'Libre+Franklin:wght@400;600;700'],
  css: `
.theme-programme{--bg:#ffffff;--ink:#0d2140;--muted:#5b6679;--rule:#d9dde5;--accent:#a8812a;--accent-ink:#0d2140;--panel:#f4f6fa;
  --grass:#12305c;--grass2:#163a6e;--line:#d8b45c;--disc:#d8b45c;--disc-ink:#0d2140;--disc-ring:#fff;--name-ink:#fff;
  --f-head:"Playfair Display","Bodoni 72",Georgia,serif;--f-body:"Libre Franklin","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  --h-weight:900;--h-size:3.4em;--h-track:-.015em;--head-rule:.12em double #0d2140;--r:0}
.theme-programme .card-head{border-bottom-width:.4em}
.theme-programme .hd-kicker{font-family:"Libre Franklin",sans-serif;letter-spacing:.3em;font-size:.8em}
.theme-programme .hd-tag{font-style:italic;text-transform:none;letter-spacing:.02em;font-size:1.4em}
.theme-programme .hd-formation{font-weight:900}
.theme-programme .sec h2{font-family:"Libre Franklin",sans-serif;font-size:.8em;letter-spacing:.24em;color:#0d2140;border-bottom:.12em solid #a8812a}
.theme-programme .lu .n,.theme-programme td.n,.theme-programme td.o{font-weight:900}
.theme-programme th{font-family:"Libre Franklin",sans-serif;letter-spacing:.14em;color:#0d2140}
.theme-programme .match span:first-child{font-family:"Playfair Display",serif;font-style:italic;font-size:1.15em}
.theme-programme .fld-line{stroke-width:.4}
.theme-programme .tx li{font-family:"Playfair Display",serif;font-style:italic}
.theme-programme .box{border-radius:0;border-color:#a8812a}
`,
};
