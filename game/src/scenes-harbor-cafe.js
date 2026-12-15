// Scene painters 1-2: Harbor at Dusk and the Corner Café kitchen.
// Each painter draws the whole picture; the twin panel passes its active
// difference ids and only those details change.
import { cloud, bird, flagOnPole, signBoard, windowPane, catSilhouette, pick, has, seededScatter } from './scene-primitives.js';

export function paintHarborAtDusk(v) {
  const rnd = seededScatter(7101);
  let sparkles = '';
  for (let i = 0; i < 46; i++) {
    const x = 20 + rnd() * 600, y = 348 + rnd() * 100, w = 8 + rnd() * 26;
    sparkles += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="3" rx="1.5" fill="#ffd9a0" opacity="${(0.14 + rnd() * 0.3).toFixed(2)}"/>`;
  }
  let windows = '';
  const houses = [
    { x: 168, w: 74, h: 96, c: '#8a4b6e', roof: '#4a2c52' },
    { x: 248, w: 66, h: 78, c: '#b0623f', roof: '#5c3247' },
    { x: 318, w: 58, h: 88, c: '#6e5a8e', roof: '#3d2c57' },
  ];
  for (const h of houses) {
    windows += `<rect x="${h.x}" y="${330 - h.h}" width="${h.w}" height="${h.h}" fill="${h.c}"/>
      <path d="M${h.x - 6} ${330 - h.h} L${h.x + h.w / 2} ${306 - h.h} L${h.x + h.w + 6} ${330 - h.h} Z" fill="${h.roof}"/>`;
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
      const wx = h.x + 12 + c * (h.w - 34), wy = 330 - h.h + 16 + r * 34;
      const isDiffWindow = h.x === 168 && r === 0 && c === 1;
      windows += windowPane(wx, wy, 18, 24, isDiffWindow ? !has(v, 'harbor-window') : (r + c) % 2 === 0);
    }
  }
  return `
  <defs>
    <linearGradient id="harbor-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3b2d6e"/><stop offset=".45" stop-color="#b84a6e"/>
      <stop offset=".78" stop-color="#f28c5a"/><stop offset="1" stop-color="#ffc46b"/>
    </linearGradient>
    <linearGradient id="harbor-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e2705e"/><stop offset=".25" stop-color="#7a4a72"/>
      <stop offset="1" stop-color="#2c2a5e"/>
    </linearGradient>
  </defs>
  <rect width="640" height="460" fill="url(#harbor-sky)"/>
  <circle cx="478" cy="128" r="72" fill="#ffd97a" opacity=".28"/>
  <circle cx="478" cy="128" r="47" fill="#ffdf8e"/>
  <circle cx="478" cy="128" r="47" fill="none" stroke="#fff3c4" stroke-width="3" opacity=".7"/>
  ${cloud(150, 66, 1.05, '#5a3d7d', .85)}${cloud(330, 48, .8, '#6e4479', .8)}
  ${cloud(575, 62, .9, '#5a3d7d', .85)}${cloud(255, 118, .62, '#8a4b72', .75)}
  ${has(v, 'harbor-cloud') ? cloud(478, 104, 1.15, '#4a3268', .96) : ''}
  ${bird(268, 84, 1.1)}${bird(306, 66, .85)}${bird(140, 132, .8)}
  ${has(v, 'harbor-bird') ? '' : bird(356, 96, 1)}
  <path d="M0 300 Q120 252 250 288 T640 276 L640 340 L0 340 Z" fill="#4a3260" opacity=".65"/>
  <rect y="330" width="640" height="130" fill="url(#harbor-sea)"/>
  <path d="M452 338 L504 338 L492 452 L464 452 Z" fill="#ffcf7d" opacity=".34"/>
  ${sparkles}
  ${windows}
  <g>
    <path d="M66 330 L84 150 L122 150 L140 330 Z" fill="#f4ead8"/>
    <path d="M76 262 L130 262 L134 300 L72 300 Z" fill="#d94f5c"/>
    <path d="M82 196 L124 196 L127 228 L79 228 Z" fill="#d94f5c"/>
    <rect x="80" y="126" width="46" height="28" rx="4" fill="#2c2a4e"/>
    <rect x="88" y="131" width="30" height="18" rx="3" fill="#ffe9a0"/>
    <path d="M74 128 L103 102 L132 128 Z" fill="#33254f"/>
    <path d="M118 138 L300 196 L118 214 Z" fill="#ffe9a0" opacity=".16"/>
    ${windowPane(94, 282, 18, 24, true)}
    ${has(v, 'harbor-flag') ? '' : flagOnPole(103, 58, '#2ee6c8')}
  </g>
  <rect x="0" y="326" width="430" height="14" fill="#5c3d33"/>
  ${[26, 96, 176, 256, 336, 406].map(x => `<rect x="${x}" y="338" width="12" height="34" fill="#4a2f28"/>`).join('')}
  ${signBoard(196, 356, 118, pick(v, 'harbor-sign', 'PIER 6', 'PIER 9'))}
  <g>
    <line x1="392" y1="196" x2="392" y2="330" stroke="#4a3226" stroke-width="5"/>
    <path d="M398 206 L398 306 L462 306 Z" fill="${pick(v, 'harbor-sail', '#ff6b6b', '#2ec4b6')}"/>
    <path d="M386 222 L386 306 L338 306 Z" fill="#fff3d6"/>
    <path d="M398 206 L462 306 M386 222 L338 306" stroke="rgba(0,0,0,.18)" stroke-width="2"/>
    ${flagOnPole(392, 178, '#ffc94d')}
    <path d="M322 330 L478 330 L452 362 L348 362 Z" fill="#7a3b4f"/>
    <rect x="322" y="324" width="156" height="10" rx="4" fill="#a8546b"/>
    <circle cx="372" cy="344" r="7" fill="#ffd97a"/><circle cx="404" cy="344" r="7" fill="#ffd97a"/>
    <circle cx="436" cy="344" r="7" fill="#ffd97a"/>
  </g>
  <g opacity=".92">
    <line x1="556" y1="252" x2="556" y2="338" stroke="#3d2a22" stroke-width="4"/>
    <path d="M561 262 L561 330 L602 330 Z" fill="#e8e0f4"/>
    <path d="M551 276 L551 330 L518 330 Z" fill="#b8a8d9"/>
    <path d="M508 338 L612 338 L594 360 L526 360 Z" fill="#4a3a6e"/>
  </g>
  <g>
    <ellipse cx="548" cy="404" rx="26" ry="7" fill="rgba(0,0,0,.25)"/>
    <path d="M530 404 L538 372 L558 372 L566 404 Z" fill="${pick(v, 'harbor-buoy', '#2ee6c8', '#e63946')}"/>
    <rect x="534" y="386" width="28" height="8" fill="#fff3d6"/>
    <circle cx="548" cy="366" r="7" fill="#ffd93d"/>
  </g>
  <g>
    <rect x="34" y="366" width="34" height="44" rx="6" fill="${pick(v, 'harbor-barrel', '#8b7bff', '#2a9d8f')}"/>
    <rect x="34" y="378" width="34" height="6" fill="rgba(0,0,0,.25)"/>
    <rect x="34" y="394" width="34" height="6" fill="rgba(0,0,0,.25)"/>
    <rect x="74" y="382" width="40" height="32" rx="4" fill="#a9744f"/>
    <path d="M74 382 L114 414 M114 382 L74 414" stroke="#7d5233" stroke-width="4"/>
  </g>
  ${[452, 600].map(x => `<g><line x1="${x}" y1="330" x2="${x}" y2="282" stroke="#2c2440" stroke-width="4"/>
    <circle cx="${x}" cy="274" r="17" fill="#ffd97a" opacity=".3"/><circle cx="${x}" cy="274" r="8" fill="#ffe9a0"/></g>`).join('')}
  <path d="M0 446 Q80 436 160 446 T320 446 T480 446 T640 446 L640 460 L0 460 Z" fill="#1e1c46" opacity=".55"/>`;
}

export function paintCornerCafe(v) {
  const jarColors = ['#e63946', '#f4a261', '#2a9d8f', '#e9c46a', '#8b7bff', '#ef476f'];
  let jars = '';
  jarColors.forEach((c, i) => {
    const x = 392 + i * 38;
    const fill = i === 2 ? pick(v, 'cafe-jar', '#4361ee', c) : c;
    jars += `<g><rect x="${x}" y="128" width="28" height="40" rx="6" fill="${fill}" opacity=".9"/>
      <rect x="${x + 3}" y="120" width="22" height="10" rx="3" fill="#7a4a2b"/>
      <rect x="${x + 5}" y="140" width="18" height="14" rx="3" fill="#fff7e8" opacity=".85"/></g>`;
  });
  let tiles = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 16; c++) {
    tiles += `<rect x="${c * 40 + (r % 2) * 20 - 20}" y="${238 + r * 26}" width="38" height="24" rx="3"
      fill="${(r + c) % 2 ? '#cfe8dd' : '#bfe0d2'}" opacity=".55"/>`;
  }
  const lamp = (x, id) => {
    const off = id && has(v, id);
    return `<g><line x1="${x}" y1="0" x2="${x}" y2="52" stroke="#3a2c4f" stroke-width="3.4"/>
      ${off ? '' : `<circle cx="${x}" cy="86" r="34" fill="#ffd97a" opacity=".32"/>`}
      <path d="M${x - 27} 82 L${x} 48 L${x + 27} 82 Z" fill="${off ? '#8d99ae' : '#e76f51'}"/>
      <circle cx="${x}" cy="86" r="9" fill="${off ? '#aeb8c6' : '#ffe9a0'}"/></g>`;
  };
  const clockMinute = pick(v, 'cafe-clock', 140, 60);
  return `
  <defs><linearGradient id="cafe-wall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f7e3c3"/><stop offset="1" stop-color="#eecfa8"/></linearGradient></defs>
  <rect width="640" height="460" fill="url(#cafe-wall)"/>
  <rect y="236" width="640" height="124" fill="#a8d5c4"/>${tiles}
  <rect y="360" width="640" height="100" fill="#8a5a3b"/>
  ${[0, 1, 2, 3].map(i => `<line x1="0" y1="${384 + i * 24}" x2="640" y2="${384 + i * 24}" stroke="#74492c" stroke-width="3"/>`).join('')}
  <g>
    <rect x="36" y="86" width="172" height="196" rx="12" fill="#5c4033"/>
    <rect x="48" y="98" width="148" height="150" rx="8" fill="#bfe3f2"/>
    <circle cx="158" cy="140" r="24" fill="#ffd93d"/>
    ${cloud(96, 132, .55, '#ffffff', .95)}${cloud(150, 196, .45, '#ffffff', .9)}
    <path d="M48 248 L86 204 L118 232 L146 208 L196 248 Z" fill="#7fb069"/>
    <line x1="122" y1="98" x2="122" y2="248" stroke="#5c4033" stroke-width="7"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${36 + i * 29} 86 h29 l-7 26 h-15 Z" fill="${i % 2 ? '#fff3d6' : '#e76f51'}"/>`).join('')}
    <rect x="30" y="276" width="184" height="12" rx="5" fill="#7a4a2b"/>
    ${[66, 122, 178].map(x => `<g><path d="M${x - 14} 276 h28 l-5 22 h-18 Z" fill="#c1663e"/>
      <circle cx="${x - 8}" cy="262" r="10" fill="#2e9e5b"/><circle cx="${x + 8}" cy="258" r="12" fill="#37b24d"/>
      <circle cx="${x}" cy="248" r="9" fill="#2e9e5b"/></g>`).join('')}
  </g>
  <g>
    <rect x="238" y="70" width="128" height="104" rx="10" fill="#2f3e46"/>
    <rect x="246" y="78" width="112" height="88" rx="7" fill="none" stroke="#e9c46a" stroke-width="2"/>
    <text x="302" y="104" text-anchor="middle" font-size="19" font-weight="800" fill="#ffe9a0" font-family="Georgia,serif">MENU</text>
    <text x="262" y="130" font-size="16" fill="#fff7e8" font-family="Georgia,serif">SOUP</text>
    <text x="344" y="130" text-anchor="end" font-size="16" font-weight="800" fill="#fff7e8">${pick(v, 'cafe-menu', '9', '6')}</text>
    <text x="262" y="154" font-size="16" fill="#fff7e8" font-family="Georgia,serif">TART</text>
    <text x="344" y="154" text-anchor="end" font-size="16" fill="#fff7e8">7</text>
  </g>
  ${lamp(120)}${lamp(320, 'cafe-lamp')}${lamp(520)}
  <g>
    <circle cx="566" cy="96" r="38" fill="#fff7e8" stroke="#5c4033" stroke-width="7"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      return `<circle cx="${566 + 29 * Math.sin(a)}" cy="${96 - 29 * Math.cos(a)}" r="2.6" fill="#5c4033"/>`;
    }).join('')}
    <line x1="566" y1="96" x2="${566 + 17 * Math.sin((305 * Math.PI) / 180)}" y2="${96 - 17 * Math.cos((305 * Math.PI) / 180)}" stroke="#2f3e46" stroke-width="5" stroke-linecap="round"/>
    <line x1="566" y1="96" x2="${566 + 25 * Math.sin((clockMinute * Math.PI) / 180)}" y2="${96 - 25 * Math.cos((clockMinute * Math.PI) / 180)}" stroke="#e76f51" stroke-width="4" stroke-linecap="round"/>
    <circle cx="566" cy="96" r="4.5" fill="#2f3e46"/>
  </g>
  <rect x="384" y="168" width="238" height="10" rx="4" fill="#7a4a2b"/>${jars}
  <rect x="384" y="222" width="238" height="10" rx="4" fill="#7a4a2b"/>
  ${[404, 452, 500, 548, 592].map((x, i) => `<g><rect x="${x}" y="188" width="30" height="34" rx="4"
    fill="${['#4361ee', '#e63946', '#2a9d8f', '#f4a261', '#8b7bff'][i]}"/>
    <rect x="${x + 5}" y="196" width="20" height="5" fill="#fff7e8" opacity=".8"/></g>`).join('')}
  <g>
    <rect x="238" y="196" width="104" height="74" rx="8" fill="#fff7e8" stroke="#c9a87c" stroke-width="3"/>
    ${has(v, 'cafe-poster')
      ? `<circle cx="290" cy="228" r="19" fill="#33406e"/><circle cx="299" cy="221" r="16" fill="#fff7e8"/>
         <circle cx="262" cy="212" r="3" fill="#e9c46a"/><circle cx="320" cy="246" r="3" fill="#e9c46a"/>`
      : `<circle cx="290" cy="230" r="18" fill="#ffd93d"/>
         ${Array.from({ length: 8 }, (_, i) => {
           const a = (i * 45 * Math.PI) / 180;
           return `<line x1="${290 + 23 * Math.cos(a)}" y1="${230 + 23 * Math.sin(a)}" x2="${290 + 31 * Math.cos(a)}" y2="${230 + 31 * Math.sin(a)}" stroke="#f4a261" stroke-width="4" stroke-linecap="round"/>`;
         }).join('')}`}
    <text x="290" y="264" text-anchor="middle" font-size="12" font-weight="800" fill="#7a4a2b" letter-spacing="2">BAKE DAILY</text>
  </g>
  <rect x="210" y="318" width="430" height="20" rx="6" fill="#5c4033"/>
  <rect x="224" y="338" width="402" height="66" fill="#7a4a2b"/>
  ${[252, 342, 432, 522].map(x => `<rect x="${x}" y="350" width="72" height="42" rx="6" fill="#8a5a3b" stroke="#5c4033" stroke-width="3"/>`).join('')}
  <g>
    <rect x="238" y="252" width="92" height="66" rx="10" fill="#495867"/>
    <rect x="250" y="262" width="68" height="26" rx="6" fill="#2f3e46"/>
    <circle cx="264" cy="275" r="6" fill="#e63946"/><circle cx="284" cy="275" r="6" fill="#2ee6c8"/>
    <rect x="272" y="292" width="24" height="10" rx="3" fill="#c0c8d4"/>
    <path d="M330 268 q26 8 12 34" stroke="#495867" stroke-width="8" fill="none"/>
  </g>
  ${has(v, 'cafe-cup') ? '' : `<g><path d="M372 292 h34 l-5 26 h-24 Z" fill="#e63946"/>
    <path d="M406 298 q16 4 0 16" stroke="#e63946" stroke-width="5" fill="none"/>
    <path d="M382 282 q4 -8 0 -14 M394 282 q4 -8 0 -14" stroke="#b08968" stroke-width="3" fill="none"/></g>`}
  <g>
    <ellipse cx="496" cy="318" rx="56" ry="9" fill="#d9c7a7"/>
    <path d="M452 318 a44 44 0 0 1 88 0 Z" fill="#bfe3f2" opacity=".55"/>
    <rect x="462" y="292" width="68" height="26" rx="5" fill="#f7b2c4"/>
    <rect x="462" y="292" width="68" height="9" fill="#fff7e8"/>
    ${has(v, 'cafe-cake') ? '' : '<circle cx="496" cy="284" r="9" fill="#e63946"/><path d="M496 276 q6 -8 12 -8" stroke="#2e7d46" stroke-width="3" fill="none"/>'}
    <circle cx="478" cy="286" r="6" fill="#e63946"/><circle cx="514" cy="286" r="6" fill="#e63946"/>
  </g>
  ${[586, 610].map(x => `<g><rect x="${x}" y="282" width="16" height="36" rx="4" fill="#2a9d8f"/>
    <rect x="${x + 5}" y="268" width="6" height="16" fill="#2a9d8f"/></g>`).join('')}
  <g>
    <ellipse cx="128" cy="392" rx="40" ry="10" fill="${pick(v, 'cafe-stool', '#4361ee', '#e76f51')}"/>
    <line x1="104" y1="398" x2="96" y2="440" stroke="#5c4033" stroke-width="7"/>
    <line x1="152" y1="398" x2="160" y2="440" stroke="#5c4033" stroke-width="7"/>
    ${catSilhouette(122, 372, 1.15, '#3a2c4f')}
  </g>
  <g><ellipse cx="300" cy="428" rx="150" ry="20" fill="#b84a6e" opacity=".8"/>
    <ellipse cx="300" cy="428" rx="112" ry="14" fill="#e76f8a" opacity=".8"/></g>`;
}
