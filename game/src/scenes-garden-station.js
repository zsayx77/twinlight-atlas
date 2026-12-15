// Scene painters 3-4: the Botanical Garden and Orbital Station Kestrel.
import { cloud, bird, roundTree, pineTree, flower, signBoard, pick, has, seededScatter, starPoints } from './scene-primitives.js';

export function paintBotanicalGarden(v) {
  const rnd = seededScatter(4242);
  const petalColors = ['#ef476f', '#ffd93d', '#ff8fab', '#8b7bff', '#ff9f43', '#ffffff'];
  let bedFlowers = '';
  for (let i = 0; i < 54; i++) {
    const x = 24 + rnd() * 592, y = 372 + rnd() * 72;
    if (x > 252 && x < 392 && y > 388) continue; // keep the stepping path clear
    bedFlowers += flower(x.toFixed(0), y.toFixed(0), petalColors[i % petalColors.length], '#fff3d6', 0.72 + rnd() * 0.4);
  }
  let grassTufts = '';
  for (let i = 0; i < 40; i++) {
    const x = 16 + rnd() * 608, y = 318 + rnd() * 128;
    grassTufts += `<path d="M${x} ${y} q-4 -13 -9 -16 M${x} ${y} q0 -14 3 -19 M${x} ${y} q5 -12 11 -14"
      stroke="#2e8b57" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  }
  const sunflower = (x, y, head = true) => `<g>
    <path d="M${x} ${y + 92} Q${x + 5} ${y + 44} ${x} ${y + 12}" stroke="#2e7d46" stroke-width="6" fill="none"/>
    <ellipse cx="${x - 17}" cy="${y + 58}" rx="17" ry="8" fill="#37b24d" transform="rotate(-28 ${x - 17} ${y + 58})"/>
    <ellipse cx="${x + 17}" cy="${y + 76}" rx="17" ry="8" fill="#2e9e5b" transform="rotate(28 ${x + 17} ${y + 76})"/>
    ${head ? `<polygon points="${starPoints(x, y, 27, 19, 12)}" fill="#ffc94d"/>
      <circle cx="${x}" cy="${y}" r="15" fill="#7a4a2b"/>
      <circle cx="${x - 5}" cy="${y - 4}" r="2.4" fill="#5c3820"/><circle cx="${x + 6}" cy="${y + 3}" r="2.4" fill="#5c3820"/>
      <circle cx="${x}" cy="${y + 8}" r="2.4" fill="#5c3820"/>` : ''}</g>`;
  return `
  <defs><linearGradient id="garden-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#8ed8f8"/><stop offset=".7" stop-color="#d8f3dc"/><stop offset="1" stop-color="#fef9c3"/>
  </linearGradient></defs>
  <rect width="640" height="460" fill="url(#garden-sky)"/>
  <circle cx="84" cy="70" r="34" fill="#ffd93d"/><circle cx="84" cy="70" r="46" fill="#ffd93d" opacity=".28"/>
  ${cloud(240, 58, .9, '#ffffff')}${cloud(470, 44, .72, '#ffffff')}${cloud(585, 96, .6, '#ffffff', .9)}
  ${bird(330, 92, .9, '#3a5a7c')}${bird(372, 76, .7, '#3a5a7c')}
  <g opacity=".9">
    <path d="M196 300 L196 190 Q320 96 444 190 L444 300" fill="#bfe3f2" opacity=".38"/>
    <path d="M196 300 L196 190 Q320 96 444 190 L444 300" fill="none" stroke="#5a8a72" stroke-width="6"/>
    ${[240, 284, 320, 356, 400].map(x => `<path d="M${x} 300 L${x} ${x === 320 ? 128 : 156}" stroke="#5a8a72" stroke-width="3.4" opacity=".75"/>`).join('')}
    <path d="M196 236 Q320 168 444 236" fill="none" stroke="#5a8a72" stroke-width="3.4" opacity=".75"/>
    <rect x="300" y="248" width="40" height="52" rx="18" fill="#7fb6c9" opacity=".8"/>
  </g>
  ${roundTree(74, 318, 1.25)}${roundTree(566, 306, 1.05, '#37b24d', '#ffd93d')}
  ${pineTree(150, 322, 1.15)}${pineTree(492, 326, .95)}
  <rect y="300" width="640" height="160" fill="#57b368"/>
  <path d="M0 300 Q160 282 320 300 T640 300 L640 460 L0 460 Z" fill="#6cc47c"/>
  <ellipse cx="320" cy="428" rx="330" ry="42" fill="#4da65e"/>
  ${grassTufts}
  <g>
    <line x1="92" y1="252" x2="92" y2="176" stroke="#7a4a2b" stroke-width="7"/>
    <rect x="66" y="128" width="52" height="52" rx="8" fill="${pick(v, 'garden-birdhouse', '#4361ee', '#e76f51')}"/>
    <path d="M58 132 L92 104 L126 132 Z" fill="#5c4033"/>
    <circle cx="92" cy="150" r="11" fill="#3a2c22"/><rect x="84" y="166" width="16" height="5" rx="2" fill="#5c4033"/>
    <circle cx="92" cy="140" r="7" fill="#4cc9f0"/><path d="M99 140 l9 3 -9 4 Z" fill="#f4a261"/>
  </g>
  <g>
    <ellipse cx="320" cy="356" rx="86" ry="20" fill="#9adbe8"/>
    <ellipse cx="320" cy="350" rx="86" ry="20" fill="#c4eef7"/>
    <path d="M252 350 a68 20 0 0 0 136 0 l-8 18 a60 15 0 0 1 -120 0 Z" fill="#8d99ae"/>
    <rect x="310" y="288" width="20" height="58" rx="7" fill="#aeb8c6"/>
    <ellipse cx="320" cy="292" rx="40" ry="11" fill="#c4eef7"/>
    <path d="M286 292 a34 10 0 0 0 68 0 l-6 12 a28 8 0 0 1 -56 0 Z" fill="#8d99ae"/>
    <path d="M320 288 Q306 246 282 240 M320 288 Q320 238 320 228 M320 288 Q336 246 358 240"
      stroke="#7fd4e8" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${has(v, 'garden-fountain') ? '' : `<path d="M320 288 Q292 258 262 262" stroke="#a8e6f5" stroke-width="4.4" fill="none" stroke-linecap="round"/>`}
    <circle cx="320" cy="224" r="7" fill="#a8e6f5"/>
    ${[282, 320, 358].map(x => `<circle cx="${x}" cy="238" r="4" fill="#d8f6fd"/>`).join('')}
  </g>
  <g>
    <ellipse cx="468" cy="392" rx="96" ry="34" fill="#7fd4e8"/>
    <ellipse cx="468" cy="388" rx="96" ry="34" fill="#a8e6f5"/>
    ${[[416, 384], [512, 378], [488, 402], [438, 404]].map(([x, y]) =>
      `<path d="M${x} ${y} a17 8 0 1 1 12 -7 l-12 7 Z" fill="#37b24d"/>`).join('')}
    ${flower(512, 372, '#ff8fab', '#ffd93d', 1.05)}
    ${has(v, 'garden-frog') ? '' : `<g transform="translate(452 378)"><ellipse rx="15" ry="10" fill="#57cc5e"/>
      <circle cx="-8" cy="-9" r="5.4" fill="#57cc5e"/><circle cx="8" cy="-9" r="5.4" fill="#57cc5e"/>
      <circle cx="-8" cy="-10" r="2.4" fill="#17351f"/><circle cx="8" cy="-10" r="2.4" fill="#17351f"/>
      <path d="M-7 2 Q0 6 7 2" stroke="#1e6b34" stroke-width="2.4" fill="none"/></g>`}
  </g>
  <g>
    ${[0, 1, 2, 3].map(i => `<rect x="520" y="${330 + i * 13}" width="104" height="9" rx="4" fill="#a9744f"/>`).join('')}
    <rect x="528" y="382" width="10" height="34" fill="#5c4033"/><rect x="606" y="382" width="10" height="34" fill="#5c4033"/>
    <rect x="540" y="356" width="46" height="15" rx="7" fill="${pick(v, 'garden-bench', '#8b7bff', '#ef476f')}"/>
    <rect x="592" y="350" width="24" height="18" rx="3" fill="#fff7e8" transform="rotate(-8 604 359)"/>
  </g>
  ${sunflower(592, 238, !has(v, 'garden-sunflower'))}${sunflower(40, 262)}${sunflower(624, 292)}
  ${signBoard(196, 330, 104, pick(v, 'garden-sign', 'TULIPS', 'ROSES'), '#5a7d4f', '#fffbe8', 16)}
  <line x1="196" y1="346" x2="196" y2="376" stroke="#5c4033" stroke-width="6"/>
  <g>
    <ellipse cx="282" cy="448" rx="34" ry="12" fill="#cfd8dc"/>
    <ellipse cx="322" cy="424" rx="30" ry="11" fill="#b8c6cc"/>
    ${has(v, 'garden-stone') ? '' : '<ellipse cx="300" cy="400" rx="26" ry="10" fill="#cfd8dc"/>'}
    <ellipse cx="330" cy="380" rx="22" ry="9" fill="#b8c6cc"/>
  </g>
  ${bedFlowers}
  ${flower(118, 396, pick(v, 'garden-flower', '#4361ee', '#ef476f'), '#ffd93d', 1.9)}
  <g transform="translate(468 118)">
    <ellipse cx="-15" cy="-8" rx="17" ry="11" fill="${pick(v, 'garden-butterfly', '#2ee6c8', '#b565d8')}" transform="rotate(-32)"/>
    <ellipse cx="15" cy="-8" rx="17" ry="11" fill="${pick(v, 'garden-butterfly', '#2ee6c8', '#b565d8')}" transform="rotate(32)"/>
    <ellipse cx="-12" cy="9" rx="13" ry="9" fill="#ff8fab" transform="rotate(28)"/>
    <ellipse cx="12" cy="9" rx="13" ry="9" fill="#ff8fab" transform="rotate(-28)"/>
    <ellipse rx="4.6" ry="15" fill="#3a2c4f"/>
    <path d="M-2 -14 Q-12 -26 -18 -27 M2 -14 Q12 -26 18 -27" stroke="#3a2c4f" stroke-width="2.4" fill="none"/>
  </g>
  <g transform="translate(180 150) scale(.72)">
    <ellipse cx="-15" cy="-8" rx="17" ry="11" fill="#f4a261" transform="rotate(-32)"/>
    <ellipse cx="15" cy="-8" rx="17" ry="11" fill="#f4a261" transform="rotate(32)"/>
    <ellipse rx="4.6" ry="15" fill="#3a2c4f"/>
  </g>`;
}

export function paintOrbitalStation(v) {
  const rnd = seededScatter(90210);
  let stars = '';
  for (let i = 0; i < 70; i++) {
    stars += `<circle cx="${(rnd() * 640).toFixed(0)}" cy="${(rnd() * 300).toFixed(0)}" r="${(0.9 + rnd() * 1.8).toFixed(1)}" fill="#ffffff" opacity="${(0.35 + rnd() * 0.65).toFixed(2)}"/>`;
  }
  const screen = (x, y, w, h, bars, color) => {
    let rects = '';
    bars.forEach((b, i) => {
      rects += `<rect x="${x + 10 + i * ((w - 20) / bars.length)}" y="${y + h - 10 - b}" width="${(w - 30) / bars.length}" height="${b}" rx="2" fill="${color}"/>`;
    });
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#12233f"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="none" stroke="#3d5a80" stroke-width="3"/>${rects}`;
  };
  return `
  <defs>
    <linearGradient id="station-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#46536e"/><stop offset="1" stop-color="#2c3650"/></linearGradient>
    <radialGradient id="station-planet" cx=".35" cy=".3" r="1">
      <stop offset="0" stop-color="#a8e6f5"/><stop offset=".55" stop-color="#4cc9f0"/><stop offset="1" stop-color="#4361ee"/>
    </radialGradient>
  </defs>
  <rect width="640" height="460" fill="url(#station-wall)"/>
  ${[106, 212, 428, 534].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="392" stroke="rgba(255,255,255,.09)" stroke-width="3"/>`).join('')}
  <rect y="392" width="640" height="68" fill="#232c44"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 84 + 10}" y="404" width="62" height="8" rx="4" fill="#ffd93d" opacity=".5"/>`).join('')}
  <g>
    <circle cx="320" cy="168" r="138" fill="#0a1030"/>
    <clipPath id="station-porthole"><circle cx="320" cy="168" r="132"/></clipPath>
    <g clip-path="url(#station-porthole)">
      ${stars}
      <circle cx="408" cy="118" r="58" fill="url(#station-planet)"/>
      <path d="M368 92 Q402 74 436 96 Q410 112 382 108 Z M356 138 Q396 122 444 142 Q404 160 366 152 Z" fill="#57cc5e" opacity=".85"/>
      ${has(v, 'station-ring') ? '' : `<ellipse cx="408" cy="126" rx="96" ry="22" fill="none" stroke="#ffd9a0" stroke-width="9" opacity=".9" transform="rotate(-14 408 126)"/>`}
      <circle cx="238" cy="96" r="17" fill="#e8e0f4"/><circle cx="231" cy="90" r="4.6" fill="#c9bfe0"/>
      <circle cx="246" cy="103" r="3.4" fill="#c9bfe0"/>
      ${has(v, 'station-star') ? '' : `<polygon points="${starPoints(262, 196, 15, 6, 4)}" fill="#fff3c4"/>`}
      <polygon points="${starPoints(206, 150, 10, 4, 4)}" fill="#ffffff"/>
      ${has(v, 'station-astronaut') ? '' : `<g transform="translate(262 246) rotate(-16)">
        <rect x="-15" y="-8" width="30" height="38" rx="12" fill="#f4f6fb"/>
        <circle cx="0" cy="-20" r="15" fill="#f4f6fb"/><circle cx="0" cy="-20" r="10.5" fill="#22355e"/>
        <path d="M-8 -24 a9 9 0 0 1 10 -4" stroke="#a8e6f5" stroke-width="3.4" fill="none"/>
        <rect x="-11" y="2" width="22" height="14" rx="4" fill="#e63946"/>
        <path d="M-15 2 L-32 -12 M15 2 L30 16" stroke="#f4f6fb" stroke-width="9" stroke-linecap="round"/>
        <path d="M-8 30 L-14 48 M9 30 L18 46" stroke="#f4f6fb" stroke-width="9" stroke-linecap="round"/></g>`}
    </g>
    <circle cx="320" cy="168" r="138" fill="none" stroke="#8d99ae" stroke-width="15"/>
    <circle cx="320" cy="168" r="150" fill="none" stroke="#5a6a86" stroke-width="5"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      return `<circle cx="${320 + 138 * Math.cos(a)}" cy="${168 + 138 * Math.sin(a)}" r="5" fill="#3d4a63"/>`;
    }).join('')}
  </g>
  <g>
    <path d="M52 392 L52 120 Q52 84 92 84 L150 84" fill="none" stroke="#e76f51" stroke-width="13"/>
    <path d="M52 392 L52 150" stroke="#c75137" stroke-width="13"/>
    ${[180, 250, 320].map(y => `<rect x="40" y="${y}" width="25" height="13" rx="4" fill="#8d99ae"/>`).join('')}
    <circle cx="104" cy="84" r="13" fill="#3d4a63"/>
    <circle cx="104" cy="84" r="8" fill="${pick(v, 'station-beacon', '#2ee6c8', '#ff5964')}"/>
    <circle cx="104" cy="84" r="19" fill="${pick(v, 'station-beacon', '#2ee6c8', '#ff5964')}" opacity=".25"/>
  </g>
  ${screen(78, 196, 118, 82, [24, 44, 32, 56, 40], pick(v, 'station-chart', '#ff9f43', '#2ee6c8'))}
  ${screen(452, 196, 118, 82, [38, 26, 52, 34, 46], '#8b7bff')}
  <g>
    <rect x="70" y="292" width="150" height="100" rx="13" fill="#39466a"/>
    <circle cx="112" cy="330" r="24" fill="#12233f" stroke="#8d99ae" stroke-width="4"/>
    <path d="M112 330 L${pick(v, 'station-gauge', 96, 128)} ${pick(v, 'station-gauge', 314, 316)}" stroke="#ff5964" stroke-width="4.4" stroke-linecap="round"/>
    ${[150, 176, 202].map((x, i) => `<circle cx="${x}" cy="316" r="8" fill="${['#2ee6c8', '#ffd93d', '#ff5964'][i]}"/>`).join('')}
    ${[150, 176, 202].map(x => `<rect x="${x - 10}" y="340" width="20" height="9" rx="4" fill="#8d99ae"/>`).join('')}
    <rect x="88" y="366" width="114" height="12" rx="6" fill="#232c44"/>
    <rect x="88" y="366" width="78" height="12" rx="6" fill="#2ee6c8"/>
  </g>
  <g>
    <rect x="500" y="292" width="112" height="100" rx="16" fill="#39466a"/>
    <rect x="516" y="308" width="80" height="58" rx="26" fill="#8fd8ef"/>
    <path d="M528 366 L540 326 L566 344 L584 322 L592 366 Z" fill="#57b368"/>
    <text x="556" y="386" text-anchor="middle" font-size="13" font-weight="800" fill="#dfe7ff" letter-spacing="1">${pick(v, 'station-sign', 'AIRLOCK 8', 'AIRLOCK 3')}</text>
  </g>
  <g transform="translate(430 356)">
    <ellipse cx="0" cy="42" rx="36" ry="8" fill="rgba(0,0,0,.3)"/>
    <rect x="-25" y="-24" width="50" height="58" rx="17" fill="#e8ecf7"/>
    <rect x="-16" y="-8" width="32" height="24" rx="7" fill="#12233f"/>
    <path d="M-10 8 L-3 -2 L4 6 L11 -4" stroke="#2ee6c8" stroke-width="3.4" fill="none"/>
    <circle cx="0" cy="-46" r="25" fill="#f4f6fb"/>
    <rect x="-18" y="-56" width="36" height="21" rx="10" fill="#22355e"/>
    <circle cx="-8" cy="-46" r="4.6" fill="${pick(v, 'station-robot', '#ff5964', '#2ee6c8')}"/>
    <circle cx="8" cy="-46" r="4.6" fill="${pick(v, 'station-robot', '#ff5964', '#2ee6c8')}"/>
    <line x1="0" y1="-71" x2="0" y2="-88" stroke="#8d99ae" stroke-width="4"/>
    <circle cx="0" cy="-93" r="6" fill="#ffd93d"/>
    <path d="M-25 -12 L-46 12 M25 -12 L44 -34" stroke="#c9d4ea" stroke-width="12" stroke-linecap="round"/>
    <circle cx="-48" cy="15" r="8" fill="#8d99ae"/><circle cx="46" cy="-37" r="8" fill="#8d99ae"/>
    <rect x="-19" y="34" width="14" height="14" rx="5" fill="#8d99ae"/>
    <rect x="5" y="34" width="14" height="14" rx="5" fill="#8d99ae"/>
  </g>
  <g>
    <rect x="238" y="356" width="118" height="10" rx="4" fill="#5a6a86"/>
    ${[258, 297, 336].map((x, i) => `<g><path d="M${x - 14} 356 h28 l-5 30 h-18 Z" fill="#e76f51"/>
      <circle cx="${x - 9}" cy="340" r="12" fill="#37b24d"/><circle cx="${x + 9}" cy="336" r="13" fill="#2e9e5b"/>
      <circle cx="${x}" cy="326" r="11" fill="#57cc5e"/>
      <circle cx="${x - 6}" cy="342" r="5" fill="${i === 1 ? pick(v, 'station-tomato', '#ffd93d', '#e63946') : '#e63946'}"/>
      <circle cx="${x + 9}" cy="330" r="5" fill="#e63946"/></g>`).join('')}
  </g>
  ${has(v, 'station-wrench') ? '' : `<g transform="translate(146 128) rotate(38)">
    <rect x="-5" y="-6" width="10" height="46" rx="5" fill="#c9d4ea"/>
    <path d="M-13 -22 a15 15 0 1 0 18 12 l-8 -8 3 -13 Z" fill="#c9d4ea"/></g>`}
  <g><rect x="520" y="92" width="74" height="52" rx="9" fill="#39466a"/>
    <rect x="532" y="104" width="50" height="7" rx="3" fill="#2ee6c8"/>
    <rect x="532" y="119" width="36" height="7" rx="3" fill="#ffd93d"/>
    <rect x="532" y="134" width="44" height="7" rx="3" fill="#8b7bff"/></g>
  <text x="320" y="30" text-anchor="middle" font-size="17" font-weight="800" fill="#aebadd" letter-spacing="5">KESTREL · DECK 7</text>`;
}
