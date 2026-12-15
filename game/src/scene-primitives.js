// Shared SVG building blocks for every Twinlight scene.
// Each scene painter receives the set of difference ids active in the twin
// panel; the original panel is painted with an empty set, so both pictures
// come from one source and differ only where a difference says so.

export const VIEW_W = 640;
export const VIEW_H = 460;

export function has(variant, id) { return variant.has(id); }
export function pick(variant, id, twinValue, baseValue) {
  return variant.has(id) ? twinValue : baseValue;
}

// Deterministic pseudo-random stream so decorative scatter (stars, flowers,
// windows) lands identically in both panels.
export function seededScatter(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function starPoints(cx, cy, outer, inner, points = 5, rotate = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((rotate + (i * 180) / points) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export function cloud(x, y, scale, fill, opacity = 0.92) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="${fill}" opacity="${opacity}">
    <ellipse cx="0" cy="0" rx="46" ry="17"/><ellipse cx="-30" cy="6" rx="30" ry="13"/>
    <ellipse cx="32" cy="6" rx="34" ry="14"/><ellipse cx="2" cy="-11" rx="30" ry="15"/></g>`;
}

export function pineTree(x, y, scale, trunk = '#6b4632', leaf = '#1f6f4a') {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <rect x="-4" y="-16" width="8" height="18" rx="2" fill="${trunk}"/>
    <path d="M0 -96 L26 -52 L12 -52 L32 -18 L-32 -18 L-12 -52 L-26 -52 Z" fill="${leaf}"/>
    <path d="M0 -96 L14 -66 L0 -66 Z" fill="rgba(255,255,255,.16)"/></g>`;
}

export function roundTree(x, y, scale, leaf = '#2e9e5b', fruit = '#ff6b6b') {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M-5 0 Q0 -34 4 -52 L10 -52 Q8 -26 7 0 Z" fill="#7a4a2b"/>
    <circle cx="0" cy="-74" r="36" fill="${leaf}"/><circle cx="-30" cy="-52" r="24" fill="${leaf}"/>
    <circle cx="30" cy="-54" r="25" fill="${leaf}"/>
    <circle cx="-16" cy="-82" r="9" fill="rgba(255,255,255,.18)"/>
    <circle cx="-20" cy="-60" r="4" fill="${fruit}"/><circle cx="14" cy="-88" r="4" fill="${fruit}"/>
    <circle cx="26" cy="-46" r="4" fill="${fruit}"/><circle cx="-2" cy="-40" r="4" fill="${fruit}"/></g>`;
}

export function flower(x, y, petal, center = '#ffd93d', scale = 1) {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 * Math.PI) / 180;
    petals += `<circle cx="${(7 * Math.cos(a)).toFixed(1)}" cy="${(7 * Math.sin(a)).toFixed(1)}" r="6" fill="${petal}"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M0 4 Q2 14 0 24" stroke="#2e7d46" stroke-width="3" fill="none"/>${petals}
    <circle r="4.4" fill="${center}"/></g>`;
}

export function lantern(x, y, body, glow = true, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    ${glow ? `<circle r="30" fill="${body}" opacity=".22"/>` : ''}
    <line x1="0" y1="-34" x2="0" y2="-15" stroke="#2b2140" stroke-width="2.4"/>
    <ellipse rx="15" ry="18" fill="${body}"/>
    <path d="M-15 0 Q0 6 15 0 M-11 -12 Q0 -6 11 -12 M-11 12 Q0 18 11 12" stroke="rgba(0,0,0,.22)" fill="none" stroke-width="2"/>
    <rect x="-7" y="-20" width="14" height="5" rx="2" fill="#8a5a2b"/>
    <rect x="-7" y="15" width="14" height="5" rx="2" fill="#8a5a2b"/>
    <path d="M0 20 l0 12 M-4 20 l-2 10 M4 20 l2 10" stroke="#e8b84b" stroke-width="2.4"/></g>`;
}

export function windowPane(x, y, w, h, lit, frame = '#3a2c4f') {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${frame}"/>
    <rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="2" fill="${lit ? '#ffd97a' : '#33406e'}"/>
    <line x1="${x + w / 2}" y1="${y + 3}" x2="${x + w / 2}" y2="${y + h - 3}" stroke="${frame}" stroke-width="2.4"/></g>`;
}

export function bird(x, y, scale = 1, color = '#26304f') {
  return `<path d="M${x - 13 * scale} ${y} Q${x - 4 * scale} ${y - 9 * scale} ${x} ${y}
    Q${x + 4 * scale} ${y - 9 * scale} ${x + 13 * scale} ${y}" stroke="${color}" stroke-width="${2.6 * scale}"
    fill="none" stroke-linecap="round"/>`;
}

export function flagOnPole(x, y, color, flip = false) {
  const dir = flip ? -1 : 1;
  return `<g><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 44}" stroke="#4a3a28" stroke-width="3.4"/>
    <path d="M${x} ${y} L${x + 34 * dir} ${y + 9} L${x} ${y + 19} Z" fill="${color}"/></g>`;
}

export function signBoard(x, y, w, text, board = '#7a4a2b', ink = '#fff3d6', size = 17) {
  return `<g><rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="7" fill="${board}"/>
    <rect x="${x - w / 2 + 4}" y="${y - 13}" width="${w - 8}" height="26" rx="5" fill="none" stroke="${ink}" stroke-width="1.6" opacity=".65"/>
    <text x="${x}" y="${y + size / 2 - 1}" text-anchor="middle" font-size="${size}" font-weight="800"
      fill="${ink}" font-family="Georgia,serif" letter-spacing="1">${text}</text></g>`;
}

export function bunting(x1, y1, x2, y2, sag, colors, count = 9) {
  let flags = '';
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + sag * 4 * t * (1 - t);
    flags += `<path d="M${x - 10} ${y} L${x + 10} ${y} L${x} ${y + 20} Z" fill="${colors[i % colors.length]}"/>`;
  }
  const midY = (y1 + y2) / 2 + sag;
  return `<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${midY + sag} ${x2} ${y2}" stroke="rgba(20,16,40,.55)" stroke-width="2.2" fill="none"/>${flags}`;
}

export function catSilhouette(x, y, scale, color = '#2b2140') {
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="${color}">
    <ellipse cx="0" cy="0" rx="17" ry="10"/><circle cx="16" cy="-8" r="8.5"/>
    <path d="M10 -14 L12 -23 L17 -15 Z M19 -15 L24 -22 L25 -12 Z"/>
    <path d="M-16 -2 Q-30 -12 -26 -26" stroke="${color}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="-12" y="6" width="5" height="12" rx="2"/><rect x="8" y="6" width="5" height="12" rx="2"/></g>`;
}
