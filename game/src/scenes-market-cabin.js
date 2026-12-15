// Scene painters 5-6: the Lantern Night Market and the Pinewood Winter Cabin.
import { lantern, bunting, catSilhouette, pineTree, signBoard, windowPane, pick, has, seededScatter, starPoints } from './scene-primitives.js';

export function paintLanternNightMarket(v) {
  const rnd = seededScatter(31337);
  let litWindows = '';
  for (let i = 0; i < 34; i++) {
    const x = 14 + rnd() * 612, y = 66 + rnd() * 150;
    litWindows += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="11" height="15" rx="2"
      fill="${rnd() > 0.4 ? '#ffd97a' : '#3a4470'}" opacity=".85"/>`;
  }
  let stringLights = '';
  for (let row = 0; row < 2; row++) {
    const y0 = 58 + row * 44;
    stringLights += `<path d="M-6 ${y0} Q320 ${y0 + 62} 646 ${y0 - 8}" stroke="rgba(255,217,160,.4)" stroke-width="2.2" fill="none"/>`;
    for (let i = 0; i < 15; i++) {
      const t = (i + 0.5) / 15;
      const x = -6 + 652 * t;
      const y = y0 + (62 * 4 * t * (1 - t)) / 2 - 8 * t + 8;
      if (row === 0 && i === 7 && has(v, 'market-bulb')) continue;
      const colors = ['#ffd93d', '#ff8fab', '#2ee6c8', '#ff9f43'];
      stringLights += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5.4" fill="${colors[(i + row) % 4]}"/>
        <circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="11" fill="${colors[(i + row) % 4]}" opacity=".22"/>`;
    }
  }
  const stall = (x, w, awningA, awningB, counter) => `
    <rect x="${x}" y="300" width="${w}" height="104" fill="${counter}"/>
    <rect x="${x - 8}" y="288" width="${w + 16}" height="16" rx="5" fill="#5c3d33"/>
    ${Array.from({ length: Math.floor(w / 26) }, (_, i) =>
      `<path d="M${x - 12 + i * 26} 196 h26 l-6 34 h-14 Z" fill="${i % 2 ? awningB : awningA}"/>`).join('')}
    <line x1="${x + 6}" y1="196" x2="${x + 6}" y2="300" stroke="#4a3226" stroke-width="7"/>
    <line x1="${x + w - 6}" y1="196" x2="${x + w - 6}" y2="300" stroke="#4a3226" stroke-width="7"/>`;
  return `
  <defs><linearGradient id="market-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#141038"/><stop offset=".6" stop-color="#33235e"/><stop offset="1" stop-color="#5c2e5e"/>
  </linearGradient></defs>
  <rect width="640" height="460" fill="url(#market-sky)"/>
  ${has(v, 'market-moon')
    ? '<circle cx="76" cy="66" r="27" fill="#fff3c4"/><circle cx="66" cy="58" r="5" fill="#e8d9a8"/><circle cx="86" cy="76" r="4" fill="#e8d9a8"/>'
    : '<circle cx="76" cy="66" r="27" fill="#fff3c4"/><circle cx="90" cy="58" r="23" fill="#1b1445"/>'}
  ${Array.from({ length: 36 }, (_, i) => {
    const r = seededScatter(900 + i)();
    return `<circle cx="${(i * 53 + r * 30) % 640}" cy="${18 + ((i * 37) % 120)}" r="${1.2 + r * 1.4}" fill="#fff" opacity="${.4 + r * .6}"/>`;
  }).join('')}
  <path d="M0 250 L0 120 L86 120 L86 96 L168 96 L168 250 Z M452 250 L452 104 L540 104 L540 84 L640 84 L640 250 Z" fill="#241b4a"/>
  ${litWindows}
  ${stringLights}
  ${bunting(30, 150, 610, 138, 34, ['#ef476f', '#ffd93d', '#2ee6c8', '#ff9f43', '#8b7bff'], 13)}
  ${lantern(150, 118, pick(v, 'market-lantern', '#2ee6c8', '#ef476f'), true, 1.15)}
  ${lantern(320, 104, '#ffd93d', true, 1.3)}
  ${lantern(492, 118, '#ff9f43', true, 1.15)}
  ${lantern(70, 196, '#8b7bff', true, .9)}${lantern(576, 190, '#ef476f', true, .9)}
  ${stall(196, 248, '#e63946', '#fff3d6', '#7a3b4f')}
  ${signBoard(320, 258, 150, pick(v, 'market-sign', 'BAO · 8', 'BAO · 5'), '#8a3324', '#ffe9a0', 21)}
  <g>
    <ellipse cx="258" cy="318" rx="34" ry="10" fill="#c9d4ea"/>
    <path d="M228 318 a30 30 0 0 1 60 0 Z" fill="#e8ecf7"/>
    <circle cx="258" cy="284" r="6" fill="#8d99ae"/>
    ${has(v, 'market-steam') ? '' : '<path d="M246 276 q5 -10 0 -18 M262 276 q5 -10 0 -18" stroke="#ffffff" stroke-width="3.4" fill="none" opacity=".8"/>'}
    ${[318, 348, 378].map((x, i) => `<g><line x1="${x}" y1="296" x2="${x}" y2="338" stroke="#d9b380" stroke-width="3.4"/>
      ${[0, 1, 2].map(j => `<circle cx="${x}" cy="${306 + j * 13}" r="7.4" fill="${['#e76f51', '#f4a261', '#e9c46a'][j]}"/>`).join('')}</g>`).join('')}
    ${has(v, 'market-skewer') ? '' : `<g><line x1="404" y1="296" x2="404" y2="338" stroke="#d9b380" stroke-width="3.4"/>
      ${[0, 1, 2].map(j => `<circle cx="404" cy="${306 + j * 13}" r="7.4" fill="${['#e76f51', '#f4a261', '#e9c46a'][j]}"/>`).join('')}</g>`}
  </g>
  ${stall(24, 148, '#2a9d8f', '#fff3d6', '#33566b')}
  <g>
    ${[48, 84, 120].map((x, i) => `<g><circle cx="${x}" cy="322" r="17" fill="${['#ef476f', '#ffd93d', '#8b7bff'][i]}"/>
      <circle cx="${x - 6}" cy="315" r="5" fill="rgba(255,255,255,.5)"/></g>`).join('')}
    ${[48, 84, 120].map(x => `<rect x="${x - 16}" y="344" width="32" height="30" rx="4" fill="#a9744f"/>
      <path d="M${x - 16} 344 L${x + 16} 374 M${x + 16} 344 L${x - 16} 374" stroke="#7d5233" stroke-width="3.4"/>`).join('')}
    ${has(v, 'market-cat') ? '' : catSilhouette(96, 292, 1.05, '#1c1638')}
  </g>
  <g>
    <path d="M452 300 L540 196 L628 300 Q584 276 540 300 Q496 276 452 300 Z" fill="${pick(v, 'market-umbrella', '#4361ee', '#ef476f')}"/>
    <path d="M540 196 L496 288 M540 196 L584 288" stroke="rgba(255,255,255,.45)" stroke-width="4"/>
    <line x1="540" y1="196" x2="540" y2="404" stroke="#4a3226" stroke-width="7"/>
    <rect x="462" y="318" width="156" height="86" fill="#4a3a6e"/>
    <rect x="454" y="306" width="172" height="15" rx="5" fill="#5c3d33"/>
    ${[486, 522, 558, 594].map((x, i) => `<g><rect x="${x}" y="272" width="22" height="36" rx="6"
      fill="${i === 1 ? pick(v, 'market-bottle', '#ffd93d', '#2ee6c8') : ['#ff8fab', '#2ee6c8', '#ffd93d', '#8b7bff'][i]}"/>
      <rect x="${x + 7}" y="260" width="8" height="14" fill="#3a2c4f"/></g>`).join('')}
    ${[486, 522, 558, 594].map(x => `<circle cx="${x + 11}" cy="344" r="14" fill="#ffd97a" opacity=".9"/>`).join('')}
  </g>
  ${has(v, 'market-balloon') ? '' : `<g>
    <path d="M584 128 Q574 168 588 204" stroke="rgba(255,255,255,.65)" stroke-width="2.2" fill="none"/>
    <ellipse cx="584" cy="102" rx="24" ry="30" fill="#4cc9f0"/>
    <ellipse cx="575" cy="90" rx="8" ry="13" fill="rgba(255,255,255,.55)"/>
    <path d="M578 132 h12 l-6 10 Z" fill="#4361ee"/></g>`}
  <rect y="404" width="640" height="56" fill="#1c1638"/>
  ${[70, 190, 320, 450, 570].map(x => `<ellipse cx="${x}" cy="428" rx="52" ry="9" fill="#ffd97a" opacity=".14"/>`).join('')}
  ${[[128, '#e76f51'], [268, '#2a9d8f'], [402, '#8b7bff'], [516, '#e9c46a']].map(([x, c]) => `<g>
    <circle cx="${x}" cy="410" r="15" fill="#2b2140"/>
    <path d="M${x - 21} 460 Q${x} 420 ${x + 21} 460 Z" fill="${c}"/></g>`).join('')}`;
}

export function paintPinewoodCabin(v) {
  const rnd = seededScatter(60606);
  let snowfall = '';
  for (let i = 0; i < 80; i++) {
    snowfall += `<circle cx="${(rnd() * 640).toFixed(0)}" cy="${(rnd() * 430).toFixed(0)}" r="${(1.4 + rnd() * 2.4).toFixed(1)}" fill="#ffffff" opacity="${(0.35 + rnd() * 0.6).toFixed(2)}"/>`;
  }
  let logs = '';
  for (let r = 0; r < 5; r++) {
    logs += `<rect x="196" y="${238 + r * 27}" width="252" height="24" rx="11" fill="${r % 2 ? '#8a5a3b' : '#9c6a44'}"/>
      <circle cx="208" cy="${250 + r * 27}" r="8" fill="#c99a68"/><circle cx="436" cy="${250 + r * 27}" r="8" fill="#c99a68"/>`;
  }
  const ornamentColors = ['#ef476f', '#ffd93d', '#4cc9f0', '#ff9f43', '#b565d8'];
  let ornaments = '';
  [[540, 238], [518, 282], [562, 286], [532, 326], [556, 348], [512, 356], [576, 330]].forEach(([x, y], i) => {
    const fill = i === 2 ? pick(v, 'cabin-ornament', '#2ee6c8', ornamentColors[i % 5]) : ornamentColors[i % 5];
    ornaments += `<circle cx="${x}" cy="${y}" r="8.4" fill="${fill}"/><circle cx="${x - 3}" cy="${y - 3}" r="2.6" fill="rgba(255,255,255,.7)"/>`;
  });
  return `
  <defs><linearGradient id="cabin-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#101c42"/><stop offset=".65" stop-color="#2c3e70"/><stop offset="1" stop-color="#5a6fa8"/>
  </linearGradient></defs>
  <rect width="640" height="460" fill="url(#cabin-sky)"/>
  ${Array.from({ length: 46 }, (_, i) => {
    const r = seededScatter(500 + i)();
    return `<circle cx="${(i * 61 + r * 34) % 640}" cy="${14 + ((i * 29) % 150)}" r="${1 + r * 1.7}" fill="#fff" opacity="${.45 + r * .55}"/>`;
  }).join('')}
  ${has(v, 'cabin-star') ? '' : `<polygon points="${starPoints(196, 62, 14, 5.6, 4)}" fill="#fff3c4"/>`}
  <circle cx="566" cy="66" r="30" fill="#fff7e0"/><circle cx="566" cy="66" r="44" fill="#fff7e0" opacity=".18"/>
  <circle cx="554" cy="56" r="6" fill="#e8dfc4"/><circle cx="578" cy="78" r="4.6" fill="#e8dfc4"/>
  ${pineTree(52, 330, 1.9, '#4a3226', '#17456b')}${pineTree(120, 344, 1.45, '#4a3226', '#1d5578')}
  ${pineTree(606, 338, 1.7, '#4a3226', '#17456b')}
  <path d="M0 344 Q160 322 320 342 T640 338 L640 460 L0 460 Z" fill="#eaf4fb"/>
  <path d="M0 392 Q200 372 420 390 T640 386 L640 460 L0 460 Z" fill="#ffffff"/>
  <g>
    <path d="M84 208 Q140 196 178 214" stroke="#4a3226" stroke-width="9" fill="none" stroke-linecap="round"/>
    ${has(v, 'cabin-owl') ? '' : `<g transform="translate(118 178)">
      <ellipse rx="17" ry="21" fill="#8a5a3b"/><ellipse cy="7" rx="11" ry="13" fill="#d9b380"/>
      <circle cx="-7" cy="-8" r="6.4" fill="#fff7e8"/><circle cx="7" cy="-8" r="6.4" fill="#fff7e8"/>
      <circle cx="-7" cy="-8" r="3" fill="#241a30"/><circle cx="7" cy="-8" r="3" fill="#241a30"/>
      <path d="M-4 -1 L4 -1 L0 5 Z" fill="#f4a261"/>
      <path d="M-14 -18 L-10 -27 L-4 -19 M14 -18 L10 -27 L4 -19" fill="#6e452a"/></g>`}
  </g>
  <g>
    <rect x="392" y="118" width="34" height="66" fill="#7a4a4a"/>
    <rect x="386" y="110" width="46" height="14" rx="5" fill="#ffffff"/>
    <circle cx="410" cy="92" r="15" fill="#ffffff" opacity=".85"/>
    <circle cx="428" cy="70" r="19" fill="#ffffff" opacity=".7"/>
    ${has(v, 'cabin-smoke') ? '' : '<circle cx="456" cy="44" r="24" fill="#ffffff" opacity=".52"/>'}
    ${logs}
    <path d="M172 244 L322 138 L472 244 L444 244 L322 162 L200 244 Z" fill="#5c3d33"/>
    <path d="M172 244 L322 138 L472 244 L448 244 L322 156 L196 244 Z" fill="#ffffff"/>
    ${[232, 272, 312, 352, 392].map((x, i) => {
      if (i === 2 && has(v, 'cabin-icicle')) return '';
      const len = 20 + (i % 3) * 9;
      return `<path d="M${x} 238 L${x + 7} ${238 + len} L${x + 14} 238 Z" fill="#cfeefb"/>`;
    }).join('')}
    ${windowPane(226, 268, 52, 58, !has(v, 'cabin-window'), '#4a3226')}
    ${windowPane(366, 268, 52, 58, true, '#4a3226')}
    <rect x="300" y="282" width="46" height="92" rx="8" fill="#6e452a"/>
    <rect x="308" y="292" width="30" height="34" rx="5" fill="#5c3820"/>
    <circle cx="338" cy="334" r="4.4" fill="#ffd93d"/>
    <g transform="translate(323 306)">
      <circle r="17" fill="none" stroke="#2e9e5b" stroke-width="9"/>
      ${[0, 60, 120, 180, 240, 300].map(a => {
        const rad = (a * Math.PI) / 180;
        return `<circle cx="${17 * Math.cos(rad)}" cy="${17 * Math.sin(rad)}" r="3.6" fill="#e63946"/>`;
      }).join('')}
      <path d="M0 16 L-11 30 L-2 31 L0 24 L3 32 L12 29 Z" fill="${pick(v, 'cabin-wreath', '#4361ee', '#e63946')}"/>
    </g>
    <rect x="292" y="372" width="62" height="10" rx="4" fill="#8d99ae"/>
  </g>
  <g transform="translate(118 384)">
    <ellipse cx="0" cy="48" rx="44" ry="10" fill="#d7e9f5"/>
    <circle cy="28" r="30" fill="#ffffff"/><circle cy="-16" r="22" fill="#ffffff"/><circle cy="-48" r="16" fill="#ffffff"/>
    <circle cx="-5.4" cy="-52" r="2.6" fill="#241a30"/><circle cx="5.4" cy="-52" r="2.6" fill="#241a30"/>
    <path d="M0 -47 L26 -43 L0 -39 Z" fill="#f4842c"/>
    <path d="M-7 -36 Q0 -31 8 -36" stroke="#241a30" stroke-width="2.4" fill="none"/>
    <rect x="-15" y="-34" width="30" height="10" rx="5" fill="${pick(v, 'cabin-scarf', '#2ee6c8', '#e63946')}"/>
    <rect x="8" y="-28" width="10" height="24" rx="4" fill="${pick(v, 'cabin-scarf', '#2ee6c8', '#e63946')}"/>
    <circle cy="-14" r="3.4" fill="#241a30"/><circle cy="0" r="3.4" fill="#241a30"/><circle cy="26" r="3.8" fill="#241a30"/>
    <path d="M-20 -20 L-52 -42 M20 -20 L48 -46" stroke="#7a4a2b" stroke-width="5" stroke-linecap="round"/>
    <path d="M-52 -42 l-9 -4 M-52 -42 l-3 -10 M48 -46 l9 -6 M48 -46 l2 -11" stroke="#7a4a2b" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M-16 -60 h32 l-4 -14 h-24 Z" fill="#33406e"/><rect x="-19" y="-63" width="38" height="6" rx="3" fill="#33406e"/>
  </g>
  <g>
    ${pineTree(544, 404, 1.85, '#5c4033', '#1e6b4a')}
    <path d="M512 330 Q544 352 578 326 M504 368 Q544 392 586 364" stroke="#ffd93d" stroke-width="3.6" fill="none"/>
    ${ornaments}
    <polygon points="${starPoints(544, 216, 17, 7.4)}" fill="#ffd93d"/>
  </g>
  <g>
    ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c =>
      `<circle cx="${472 + c * 22 + (r % 2) * 10}" cy="${404 - r * 19}" r="10" fill="#a9744f"/>
       <circle cx="${472 + c * 22 + (r % 2) * 10}" cy="${404 - r * 19}" r="5.4" fill="#d9b380"/>`).join('')).join('')}
  </g>
  <g transform="translate(392 420) rotate(-4)">
    <path d="M-52 8 Q-64 -6 -48 -12 L44 -12 L44 2 L-38 2 Q-48 2 -46 8 Z" fill="${pick(v, 'cabin-sled', '#8b7bff', '#e63946')}"/>
    <path d="M-58 16 Q0 24 56 14" stroke="#8d99ae" stroke-width="5" fill="none"/>
    <line x1="-34" y1="2" x2="-34" y2="17" stroke="#5c4033" stroke-width="5"/>
    <line x1="30" y1="2" x2="30" y2="16" stroke="#5c4033" stroke-width="5"/>
    <rect x="-22" y="-30" width="42" height="20" rx="5" fill="#2a9d8f"/>
    <path d="M-1 -30 v20 M-22 -20 h42" stroke="#ffd93d" stroke-width="4"/>
  </g>
  ${signBoard(238, 408, 104, pick(v, 'cabin-sign', 'PINE 9', 'PINE 4'), '#5c4033', '#fff3d6', 17)}
  <line x1="238" y1="424" x2="238" y2="448" stroke="#5c4033" stroke-width="6"/>
  ${[24, 66, 108].map(x => `<g><rect x="${x}" y="386" width="9" height="42" rx="4" fill="#7a5a44"/>
    <rect x="${x - 3}" y="382" width="15" height="9" rx="4" fill="#ffffff"/></g>`).join('')}
  <rect x="16" y="400" width="118" height="7" rx="3" fill="#8a6a50"/>
  ${snowfall}`;
}
