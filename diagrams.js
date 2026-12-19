// Diagrams for the labelling game. Each returns SVG markup and slot positions.
// slot = [x, y, label index]

window.drawDiagram = function (id) {
  const ar = (x1, y1, x2, y2, c = 'ink', w = 2.5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" stroke-width="${w}" marker-end="url(#ah)"/>`;
  const tx = (x, y, s, c = 'small') => `<text x="${x}" y="${y}" class="${c}">${s}</text>`;
  let g = '', slots = [];
  if (id === 'dtm') {
    const cols = [40, 104, 168, 232, 296, 350];
    for (let i = 0; i < 5; i++) g += `<rect x="${cols[i]}" y="30" width="${cols[i + 1] - cols[i]}" height="170" class="${i % 2 ? 'band2' : 'band1'}"/>` + tx((cols[i] + cols[i + 1]) / 2, 22, 'Stage ' + (i + 1), 'small mid');
    g += `<line x1="40" y1="200" x2="350" y2="200" class="ink"/><line x1="40" y1="30" x2="40" y2="200" class="ink"/>`;
    g += `<path d="M40,60 C70,55 90,62 104,60 C140,58 160,60 168,64 C200,110 215,150 232,160 C260,168 290,170 350,178" class="c1" fill="none" stroke-width="3"/>`;
    g += `<path d="M40,64 C70,70 85,58 104,66 C125,110 150,140 168,148 C200,160 230,162 296,164 C320,162 335,158 350,156" class="c2" fill="none" stroke-width="3"/>`;
    g += `<path d="M40,190 C100,188 120,180 168,150 C210,118 240,96 296,88 C320,86 335,88 350,92" class="c3" fill="none" stroke-width="3" stroke-dasharray="6 4"/>`;
    g += tx(14, 120, 'Rate', 'small rot') + tx(195, 222, 'Time', 'small mid');
    slots = [[150, 60, 0], [128, 116, 1], [258, 92, 2], [136, 42, 3], [323, 42, 4]];
  }
  if (id === 'pyramid') {
    const bars = (x0, ws, cls) => ws.map((w, i) => `<rect x="${x0 - w}" y="${190 - i * 16}" width="${w}" height="14" class="${cls}"/><rect x="${x0}" y="${190 - i * 16}" width="${w * 0.97}" height="14" class="${cls} alt"/>`).join('');
    g += bars(95, [66, 56, 47, 38, 30, 22, 15, 9, 4, 2], 'c1f');
    g += bars(265, [24, 26, 28, 32, 40, 42, 38, 36, 30, 22], 'c2f');
    g += tx(95, 22, 'Country A', 'small mid') + tx(265, 22, 'Country B', 'small mid');
    slots = [[95, 212, 0], [95, 40, 1], [265, 212, 2], [265, 40, 3], [318, 120, 4]];
  }
  if (id === 'lee') {
    g += `<ellipse cx="75" cy="120" rx="62" ry="58" class="zone"/><ellipse cx="290" cy="120" rx="62" ry="58" class="zone"/>`;
    g += `<path d="M150,170 L165,120 L178,150 L190,100 L205,170 Z" class="hill"/>`;
    g += ar(120, 92, 248, 92, 'ink', 3);
    const syms = [[55, 100, '+'], [85, 128, '–'], [60, 150, '0'], [100, 105, '–'], [280, 100, '+'], [305, 135, '+'], [270, 150, '0'], [315, 105, '–']];
    g += syms.map(s => tx(s[0], s[1], s[2], 'sym')).join('');
    slots = [[75, 182, 0], [290, 182, 1], [178, 186, 2], [262, 92, 3], [68, 124, 4]];
  }
  if (id === 'energy') {
    g += `<rect x="0" y="190" width="360" height="40" class="ground"/><rect x="0" y="70" width="360" height="22" class="ghg"/>` + tx(300, 85, 'GHG layer', 'tiny');
    g += `<circle cx="40" cy="30" r="20" class="sun"/>`;
    g += `<path d="M200,40 q14,-14 28,0 q14,-10 24,4 q12,2 8,14 h-64 q-8,-12 4,-18z" class="cloud"/>`;
    g += ar(58, 42, 150, 186, 'sw', 3) + ar(210, 58, 250, 16, 'sw', 3) + ar(110, 120, 124, 186, 'sw', 2);
    g += `<path d="M300,188 q8,-12 0,-24 q-8,-12 0,-24 q8,-12 0,-24 q-8,-12 0,-24 q8,-12 0,-24 q-6,-10 0,-20" class="lw" fill="none" stroke-width="3" marker-end="url(#ah)"/>`;
    g += ar(250, 92, 230, 184, 'lw', 3);
    slots = [[90, 90, 0], [244, 36, 1], [150, 208, 2], [326, 140, 3], [222, 140, 4]];
  }
  if (id === 'carbon') {
    g += `<rect x="0" y="0" width="360" height="60" class="atm"/>` + tx(180, 20, 'Atmosphere', 'small mid');
    g += `<rect x="0" y="150" width="210" height="80" class="ground"/><rect x="210" y="150" width="150" height="80" class="sea"/>`;
    g += `<rect x="30" y="200" width="80" height="22" class="coal"/>` + tx(70, 215, 'Fossil fuels', 'tiny mid');
    g += tx(285, 200, 'Ocean', 'small mid');
    g += `<path d="M40,150 v-30 M40,122 l-16,8 M40,128 l14,-6" class="trunk"/><circle cx="40" cy="108" r="18" class="tree"/>`;
    g += `<path d="M150,150 v-40 h30 v40 M160,110 v-24 h8 v24" class="factory"/>`;
    g += `<path d="M92,150 l10,-22 l10,22" class="trunk"/>` + tx(102, 145, 'cut', 'tiny mid');
    g += ar(60, 62, 52, 88) + ar(26, 90, 26, 62) + ar(164, 84, 164, 62) + ar(260, 62, 274, 146) + ar(70, 150, 76, 62) + ar(102, 126, 112, 62);
    slots = [[66, 75, 0], [12, 78, 1], [178, 74, 2], [288, 104, 3], [84, 98, 4], [120, 96, 5]];
  }
  if (id === 'nexus') {
    const P = [[180, 40], [60, 196], [300, 196]];
    g += `<path d="M${P[0]}L${P[1]}L${P[2]}Z" class="tri"/>`;
    g += P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="30" class="node"/>`).join('');
    slots = [[180, 40, 0], [60, 196, 1], [300, 196, 2], [104, 112, 3], [180, 212, 4], [256, 112, 5]];
  }
  if (id === 'malthus') {
    g += `<line x1="40" y1="200" x2="350" y2="200" class="ink"/><line x1="40" y1="20" x2="40" y2="200" class="ink"/>`;
    g += `<path d="M40,190 C150,186 220,170 260,130 C290,96 310,60 330,20" class="c1" fill="none" stroke-width="3"/>`;
    g += `<path d="M40,150 L340,70" class="c2" fill="none" stroke-width="3"/>`;
    g += `<path d="M40,150 L150,121 L150,100 L250,74 L250,50 L340,26" class="c3" fill="none" stroke-width="3" stroke-dasharray="6 4"/>`;
    g += `<circle cx="282" cy="86" r="7" class="crisis"/>` + tx(195, 222, 'Time', 'small mid') + tx(14, 110, 'Amount', 'small rot');
    slots = [[312, 40, 0], [100, 150, 1], [282, 104, 2], [196, 98, 3]];
  }
  return { svg: `<svg viewBox="0 0 360 230" class="dia" role="img">${g}${slots.map((s, k) => `<g class="slot" data-k="${k}"><circle cx="${s[0]}" cy="${s[1]}" r="11"/><text x="${s[0]}" y="${s[1] + 4}">${k + 1}</text></g>`).join('')}</svg>`, slots };
};
