// Mouse and keyboard geometry: panel pixels <-> 640x460 scene coordinates.
import { VIEW_W, VIEW_H } from './scene-primitives.js';

export function panelPointFromEvent(panelEl, event) {
  const rect = panelEl.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

export function clampScenePoint(point) {
  return {
    ...point,
    x: Math.max(14, Math.min(VIEW_W - 14, point.x)),
    y: Math.max(14, Math.min(VIEW_H - 14, point.y)),
  };
}

export const KEY_DIRECTIONS = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1],
  A: [-1, 0], D: [1, 0], W: [0, -1], S: [0, 1],
};
