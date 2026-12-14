// Touchline: a coach's clipboard. Heavy italic condensed headline, orange discs on striped grass.

export default {
  id: 'touchline',
  label: 'Touchline',
  mood: 'Coach\'s clipboard: heavy italic condensed headline, orange discs on striped grass, handwritten tactics.',
  fonts: ['Barlow+Condensed:ital,wght@1,700;1,800', 'Barlow:wght@500;600;700', 'Caveat:wght@600'],
  css: `
.theme-touchline{--bg:#fbfaf6;--ink:#17181a;--muted:#6a6d70;--rule:#dcdad2;--accent:#ef5a06;--accent-ink:#fff;--panel:#f3f1ea;
  --grass:#2f6f24;--grass2:rgba(255,255,255,.07);--line:#f6f6ee;--disc:#f26416;--disc-ink:#fff;--disc-ring:#fff;--name-ink:#fff;
  --f-head:"Barlow Condensed","Arial Narrow",Impact,sans-serif;--f-body:"Barlow","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;--f-hand:"Caveat","Segoe Print",cursive;
  --h-weight:800;--h-style:italic;--h-case:uppercase;--h-size:3.9em;--h-track:-.01em;--head-rule:.3em solid #17181a}
.theme-touchline .card-title::before{content:"//";color:#ef5a06;margin-inline-end:.1em}
.theme-touchline .hd-kicker{font-style:italic}
.theme-touchline .hd-formation{font-style:italic}
.theme-touchline .fld-grain{display:block}
.theme-touchline .mk-disc{filter:drop-shadow(0 .25px .35px rgba(0,0,0,.45))}
.theme-touchline .sec h2{font-style:italic;color:#17181a;border-bottom:.2em solid #ef5a06;display:inline-block;padding-inline-end:.6em}
.theme-touchline .lu li{border-bottom-style:dotted}
.theme-touchline .tx li{font-size:1.3em;line-height:1.1}
.theme-touchline th{font-style:italic}
`,
};
