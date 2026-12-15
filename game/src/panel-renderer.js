// Renders the twin panels, found markers, hint rings and the magnifier lens.
import { VIEW_W, VIEW_H } from './scene-primitives.js';

export function sceneSvgMarkup(level, variantIds) {
  return `<svg class="scene" viewBox="0 0 ${VIEW_W} ${VIEW_H}" preserveAspectRatio="xMidYMid slice"
    role="img" aria-label="${level.name}">${level.paint(new Set(variantIds))}</svg>`;
}

export function renderTwinPanels(level, leftEl, rightEl) {
  const allIds = level.differences.map(d => d.id);
  leftEl.innerHTML = sceneSvgMarkup(level, []);
  rightEl.innerHTML = sceneSvgMarkup(level, allIds);
}

function placeAt(el, diff) {
  el.style.left = `${(diff.x / VIEW_W) * 100}%`;
  el.style.top = `${(diff.y / VIEW_H) * 100}%`;
}

export function addFoundMarker(panelEl, diff) {
  const marker = document.createElement('div');
  marker.className = 'marker';
  marker.dataset.diffId = diff.id;
  placeAt(marker, diff);
  panelEl.appendChild(marker);
  return marker;
}

export function addRingMarker(panelEl, diff, className) {
  const ring = document.createElement('div');
  ring.className = `marker ${className}`;
  placeAt(ring, diff);
  panelEl.appendChild(ring);
  return ring;
}

export function burstSparks(panelEl, diff) {
  for (let i = 0; i < 10; i++) {
    const spark = document.createElement('div');
    spark.className = 'spark';
    placeAt(spark, diff);
    const angle = (i / 10) * Math.PI * 2;
    spark.style.setProperty('--dx', `${Math.cos(angle) * 52}px`);
    spark.style.setProperty('--dy', `${Math.sin(angle) * 52}px`);
    panelEl.appendChild(spark);
    setTimeout(() => spark.remove(), 760);
  }
}

export function showWrongCross(panelEl, point) {
  const cross = document.createElement('div');
  cross.className = 'wrong-x';
  cross.textContent = '×';
  cross.style.left = `${(point.x / VIEW_W) * 100}%`;
  cross.style.top = `${(point.y / VIEW_H) * 100}%`;
  panelEl.appendChild(cross);
  panelEl.classList.remove('shake');
  void panelEl.offsetWidth;
  panelEl.classList.add('shake');
  setTimeout(() => cross.remove(), 650);
}

// The lens holds a 2x copy of the panel's own SVG, offset so the point under
// the cursor sits at the lens centre.
export function updateMagnifierLens(panelEl, level, variantIds, point) {
  let lens = panelEl.querySelector('.lens');
  if (!lens) {
    lens = document.createElement('div');
    lens.className = 'lens';
    lens.innerHTML = sceneSvgMarkup(level, variantIds);
    panelEl.appendChild(lens);
  }
  const rect = panelEl.getBoundingClientRect();
  const zoom = 2;
  const svg = lens.querySelector('svg');
  svg.style.width = `${rect.width * zoom}px`;
  svg.style.height = `${rect.height * zoom}px`;
  svg.style.left = `${76 - (point.x / VIEW_W) * rect.width * zoom}px`;
  svg.style.top = `${76 - (point.y / VIEW_H) * rect.height * zoom}px`;
  lens.style.left = `${(point.x / VIEW_W) * 100}%`;
  lens.style.top = `${(point.y / VIEW_H) * 100}%`;
  return lens;
}

export function removeMagnifierLenses(...panelEls) {
  for (const el of panelEls) el.querySelectorAll('.lens').forEach(l => l.remove());
}

export function updateCrosshair(panelEl, point) {
  let ring = panelEl.querySelector('.crosshair');
  if (!ring) {
    ring = document.createElement('div');
    ring.className = 'crosshair';
    panelEl.appendChild(ring);
  }
  ring.style.left = `${(point.x / VIEW_W) * 100}%`;
  ring.style.top = `${(point.y / VIEW_H) * 100}%`;
  return ring;
}

export function removeCrosshairs(...panelEls) {
  for (const el of panelEls) el.querySelectorAll('.crosshair').forEach(c => c.remove());
}
