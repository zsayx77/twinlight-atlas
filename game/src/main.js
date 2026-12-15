// Twinlight Atlas — game flow: levels, timer, scoring, hints, screens.
// The twin panels are painted by the scene modules; this file owns state.
import { LEVELS, DIFFICULTIES } from './levels.js';
import {
  renderTwinPanels, addFoundMarker, addRingMarker, burstSparks, showWrongCross,
  updateMagnifierLens, removeMagnifierLenses, updateCrosshair, removeCrosshairs,
  sceneSvgMarkup,
} from './panel-renderer.js';
import { panelPointFromEvent, clampScenePoint, KEY_DIRECTIONS } from './input-helpers.js';
import {
  setMuted, isMuted, playFindSound, playWrongSound, playHintSound,
  playWinSound, playTickSound, playClickSound,
} from './audio-synth.js';
import { loadProgress, recordResult, totalStars } from './storage-progress.js';

const $ = id => document.getElementById(id);
const els = {
  left: $('panel-left'), right: $('panel-right'), overlay: $('overlay'),
  levelTitle: $('level-title'), remain: $('remain-count'), dots: $('remain-dots'),
  timerText: $('timer-text'), timerBar: $('timer-bar'), score: $('score-text'),
  streak: $('streak-text'), found: $('found-count'), hintCount: $('hint-count'),
  toast: $('toast'),
};
const panels = [els.left, els.right];

const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');

const state = {
  levelIndex: 0,
  difficulty: 'standard',
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  clicks: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: 180,
  timeTotal: 180,
  playing: false,
  paused: false,
  lensOn: false,
  crosshair: { panel: 0, x: 320, y: 230, visible: false },
  lastWholeSecond: -1,
  startedAt: 0,
};

function level() { return LEVELS[state.levelIndex]; }
function difficulty() { return DIFFICULTIES[state.difficulty]; }
function remaining() { return level().differences.filter(d => !state.found.has(d.id)); }
function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

let toastTimer = 0;
function showToast(text, ms = 1700) {
  els.toast.textContent = text;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  if (!shotMode) toastTimer = setTimeout(() => els.toast.classList.remove('show'), ms);
}

function updateHud() {
  const total = level().differences.length;
  const left = total - state.found.size;
  els.levelTitle.textContent = `${level().name} · ${level().place.split('·')[0].trim()}`;
  els.remain.textContent = left;
  els.found.textContent = `${state.found.size}/${total}`;
  els.dots.innerHTML = level().differences
    .map(d => `<i class="${state.found.has(d.id) ? 'done' : ''}"></i>`).join('');
  els.timerText.textContent = formatTime(state.timeLeft);
  els.timerBar.style.width = `${Math.max(0, (state.timeLeft / state.timeTotal) * 100)}%`;
  document.querySelector('.timer-card').classList.toggle('danger', state.timeLeft <= 30 && state.playing);
  els.score.textContent = state.score.toLocaleString('en-US');
  els.streak.textContent = `×${Math.max(1, state.streak)}`;
  els.hintCount.textContent = state.hintsLeft;
}

function startLevel(index, keepScore = false) {
  state.levelIndex = index;
  state.found = new Set();
  state.streak = 0;
  state.bestStreak = 0;
  state.mistakes = 0;
  state.clicks = 0;
  state.hintsUsed = 0;
  state.hintsLeft = difficulty().hints;
  state.timeTotal = Math.round(level().seconds * difficulty().timeScale);
  state.timeLeft = state.timeTotal;
  state.playing = true;
  state.paused = false;
  state.startedAt = performance.now();
  if (!keepScore) state.score = 0;
  hideOverlay();
  renderTwinPanels(level(), els.left, els.right);
  removeCrosshairs(els.left, els.right);
  state.crosshair = { panel: 0, x: 320, y: 230, visible: false };
  updateHud();
}

function markAt(point, panelEl) {
  if (!state.playing || state.paused || !els.overlay.hidden) return;
  state.clicks++;
  const diffs = level().differences;
  const hit = diffs
    .map(d => ({ d, dist: Math.hypot(d.x - point.x, d.y - point.y) / d.r }))
    .filter(entry => entry.dist <= 1)
    .sort((a, b) => a.dist - b.dist)[0];
  if (hit && state.found.has(hit.d.id)) {
    showToast('Already found — keep hunting!');
    return;
  }
  if (!hit) {
    state.mistakes++;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - difficulty().penalty);
    showWrongCross(panelEl, point);
    showToast(`Not a difference · −${difficulty().penalty}s`);
    playWrongSound();
    updateHud();
    if (state.timeLeft <= 0) endLevel(false);
    return;
  }
  state.found.add(hit.d.id);
  state.streak++;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const points = 100 + (state.streak - 1) * 40;
  state.score += points;
  for (const panel of panels) {
    addFoundMarker(panel, hit.d);
    burstSparks(panel, hit.d);
  }
  playFindSound(state.streak);
  const left = remaining().length;
  showToast(left === 0 ? 'That was the last one!' : `Nice find! +${points} · ${left} to go`);
  updateHud();
  if (left === 0) endLevel(true);
}

function useHint() {
  if (!state.playing || state.paused || !els.overlay.hidden) return;
  if (state.hintsLeft <= 0) { showToast('No hints left — trust your eyes!'); return; }
  const pool = remaining();
  if (!pool.length) return;
  const target = pool[Math.floor(Math.random() * pool.length)];
  state.hintsLeft--;
  state.hintsUsed++;
  state.score = Math.max(0, state.score - 50);
  const rings = panels.map(panel => addRingMarker(panel, target, 'hint-ring'));
  setTimeout(() => rings.forEach(r => r.remove()), shotMode ? 60000 : 2300);
  showToast('Hint: watch the pulsing ring · −50');
  playHintSound();
  updateHud();
  return target;
}

function starsForWin() {
  if (state.mistakes <= 2 && state.hintsUsed <= 1) return 3;
  if (state.mistakes <= 5) return 2;
  return 1;
}

function endLevel(won) {
  if (!state.playing) return;
  state.playing = false;
  let stars = 0;
  let timeBonus = 0;
  if (won) {
    timeBonus = Math.ceil(state.timeLeft) * 5;
    state.score += timeBonus;
    stars = starsForWin();
    recordResult(level().id, stars, state.score);
    playWinSound();
  } else {
    for (const diff of remaining()) {
      for (const panel of panels) addRingMarker(panel, diff, 'reveal-ring');
    }
    playWrongSound();
  }
  updateHud();
  const accuracy = state.clicks ? Math.round((state.found.size / state.clicks) * 100) : 100;
  const elapsed = formatTime(state.timeTotal - state.timeLeft);
  const recap = level().differences
    .map(d => `<li>${state.found.has(d.id) ? '✓' : '·'} ${d.label}</li>`).join('');
  const hasNext = state.levelIndex < LEVELS.length - 1;
  showOverlay(`
    <h2>${won ? `${level().name} — solved!` : 'Time up!'}</h2>
    <p class="sub">${won ? level().blurb : 'The dashed rings show what was still hiding.'}</p>
    <div class="big-stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'off'}">★</span>`).join('')}</div>
    <div class="stat-row">
      <div class="stat"><b>${state.score.toLocaleString('en-US')}</b><span>Score</span></div>
      <div class="stat"><b>${accuracy}%</b><span>Accuracy</span></div>
      <div class="stat"><b>${elapsed}</b><span>Time used</span></div>
      <div class="stat"><b>×${Math.max(1, state.bestStreak)}</b><span>Best streak</span></div>
      ${won ? `<div class="stat"><b>+${timeBonus}</b><span>Time bonus</span></div>` : ''}
    </div>
    <ul class="howto" style="columns:2;max-width:640px;list-style:none;padding:0">${recap}</ul>
    <div class="actions">
      <button data-action="replay">Play again</button>
      <button data-action="atlas">Atlas</button>
      ${hasNext && won ? '<button class="primary" data-action="next">Next page →</button>' : ''}
      ${!won ? '<button class="primary" data-action="replay">Try again</button>' : ''}
    </div>`);
}

function showOverlay(html) {
  els.overlay.innerHTML = `<div class="sheet">${html}</div>`;
  els.overlay.hidden = false;
}
function hideOverlay() {
  els.overlay.hidden = true;
  els.overlay.innerHTML = '';
}

function showAtlas() {
  const progress = loadProgress();
  const cards = LEVELS.map((entry, i) => {
    const stars = (progress[entry.id] || {}).stars || 0;
    return `<button class="level-card" data-level="${i}">
      ${sceneSvgMarkup(entry, [])}
      <span class="meta"><b>${entry.name}</b>
      <span>${entry.place} · ${entry.differences.length} differences</span><br>
      <span class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span></span>
    </button>`;
  }).join('');
  showOverlay(`
    <h2>The Twinlight Atlas</h2>
    <p class="sub">Six pages, ${LEVELS.reduce((n, l) => n + l.differences.length, 0)} hidden differences ·
      ${totalStars(progress)}/${LEVELS.length * 3} stars earned. Every page is open — pick any.</p>
    <div class="difficulty" role="group" aria-label="Difficulty">
      ${Object.entries(DIFFICULTIES).map(([key, d]) =>
        `<button data-difficulty="${key}" aria-pressed="${state.difficulty === key}">${d.label}</button>`).join('')}
    </div>
    <div class="level-grid">${cards}</div>
    <div class="actions"><button data-action="close">Back to the hunt</button></div>`);
}

function showHelp() {
  showOverlay(`
    <h2>How to play</h2>
    <p class="sub">Two pictures, one scene — the twin is lying in small ways.</p>
    <ul class="howto">
      <li><b>Click either picture</b> where the two disagree. A gold ring marks the find on both.</li>
      <li>The big counter shows <b>how many differences remain</b>; dots track each one.</li>
      <li><b>Streaks</b> multiply your points — consecutive finds are worth more.</li>
      <li>A wrong click costs <b>time</b>. The timer bar turns red under 30 seconds.</li>
      <li><b>Hint</b> pulses a ring around one hiding place. <b>Magnifier</b> gives a 2× lens.</li>
      <li>Keyboard: <kbd>←↑↓→</kbd>/<kbd>WASD</kbd> move the ring, <kbd>Tab</kbd> switches panel,
        <kbd>Enter</kbd> marks, <kbd>H</kbd> hint, <kbd>M</kbd> magnifier, <kbd>P</kbd> pause.</li>
      <li>Finish fast with few mistakes to earn <b>three stars</b> on every atlas page.</li>
    </ul>
    <div class="actions"><button class="primary" data-action="close">Start hunting</button></div>`);
}

function togglePause(force) {
  if (!state.playing) return;
  state.paused = force !== undefined ? force : !state.paused;
  if (state.paused) {
    showOverlay(`<h2>Paused</h2><p class="sub">The twin waits. It is patient. It is lying.</p>
      <div class="actions"><button class="primary" data-action="resume">Resume</button>
      <button data-action="atlas">Atlas</button><button data-action="replay">Restart page</button></div>`);
  } else {
    hideOverlay();
  }
}

function toggleLens(force) {
  state.lensOn = force !== undefined ? force : !state.lensOn;
  $('btn-lens').setAttribute('aria-pressed', String(state.lensOn));
  if (!state.lensOn) removeMagnifierLenses(els.left, els.right);
  else showToast('Magnifier on — hover a picture');
}

// ---- wiring -------------------------------------------------------------
panels.forEach((panel, index) => {
  panel.addEventListener('click', event => markAt(panelPointFromEvent(panel, event), panel));
  panel.addEventListener('mousemove', event => {
    if (!state.lensOn) return;
    const point = panelPointFromEvent(panel, event);
    const variant = index === 0 ? [] : level().differences.map(d => d.id);
    updateMagnifierLens(panel, level(), variant, point);
  });
  panel.addEventListener('mouseleave', () => removeMagnifierLenses(panel));
});

$('btn-hint').addEventListener('click', useHint);
$('btn-lens').addEventListener('click', () => toggleLens());
$('btn-pause').addEventListener('click', () => togglePause());
$('btn-levels').addEventListener('click', () => { playClickSound(); showAtlas(); });
$('btn-help').addEventListener('click', () => { playClickSound(); showHelp(); });
$('btn-sound').addEventListener('click', event => {
  setMuted(!isMuted());
  event.currentTarget.textContent = isMuted() ? 'Sound off' : 'Sound on';
  event.currentTarget.setAttribute('aria-pressed', String(isMuted()));
  if (!isMuted()) playClickSound();
});

els.overlay.addEventListener('click', event => {
  const card = event.target.closest('[data-level]');
  if (card) { startLevel(Number(card.dataset.level)); return; }
  const diffBtn = event.target.closest('[data-difficulty]');
  if (diffBtn) {
    state.difficulty = diffBtn.dataset.difficulty;
    showAtlas();
    return;
  }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  playClickSound();
  if (action === 'close') hideOverlay();
  if (action === 'resume') togglePause(false);
  if (action === 'atlas') showAtlas();
  if (action === 'replay') startLevel(state.levelIndex);
  if (action === 'next') startLevel(Math.min(LEVELS.length - 1, state.levelIndex + 1), true);
});

document.addEventListener('keydown', event => {
  const key = event.key;
  if (key === 'Escape' || key.toLowerCase() === 'p') {
    if (state.paused) togglePause(false);
    else if (!els.overlay.hidden) hideOverlay();
    else togglePause(true);
    return;
  }
  if (!els.overlay.hidden || state.paused || !state.playing) return;
  if (key === 'Tab') {
    event.preventDefault();
    state.crosshair.panel = 1 - state.crosshair.panel;
    state.crosshair.visible = true;
    removeCrosshairs(els.left, els.right);
    updateCrosshair(panels[state.crosshair.panel], state.crosshair);
    return;
  }
  const dir = KEY_DIRECTIONS[key];
  if (dir) {
    event.preventDefault();
    const step = event.shiftKey ? 48 : 17;
    state.crosshair = clampScenePoint({
      ...state.crosshair,
      x: state.crosshair.x + dir[0] * step,
      y: state.crosshair.y + dir[1] * step,
    });
    state.crosshair.visible = true;
    removeCrosshairs(els.left, els.right);
    updateCrosshair(panels[state.crosshair.panel], state.crosshair);
    return;
  }
  if (key === 'Enter' || key === ' ') {
    if (event.target.tagName === 'BUTTON' && key === ' ') return;
    event.preventDefault();
    state.crosshair.visible = true;
    updateCrosshair(panels[state.crosshair.panel], state.crosshair);
    markAt(state.crosshair, panels[state.crosshair.panel]);
    return;
  }
  if (key.toLowerCase() === 'h') useHint();
  if (key.toLowerCase() === 'm') toggleLens();
});

setInterval(() => {
  if (!state.playing || state.paused || shotMode || !els.overlay.hidden) return;
  state.timeLeft = Math.max(0, state.timeLeft - 0.2);
  const whole = Math.ceil(state.timeLeft);
  if (whole !== state.lastWholeSecond) {
    state.lastWholeSecond = whole;
    if (whole <= 10 && whole > 0) playTickSound();
  }
  updateHud();
  if (state.timeLeft <= 0) endLevel(false);
}, 200);

// ---- screenshot presets: real game states, frozen for the camera --------
function applyShotPreset(name) {
  const presets = {
    cover: { level: 0, found: ['harbor-sail', 'harbor-window', 'harbor-buoy', 'harbor-sign'],
      time: 167, score: 1450, streak: 4, hints: 2,
      toast: 'Nice find! +220 · streak ×4 · 4 to go' },
    market: { level: 4, found: ['market-lantern', 'market-sign', 'market-umbrella', 'market-cat', 'market-balloon'],
      time: 98, score: 1980, streak: 3, hints: 2, hintAt: 'market-skewer',
      toast: 'Hint: watch the pulsing ring · −50' },
    station: { level: 3, found: ['station-ring', 'station-robot', 'station-chart'],
      time: 141, score: 860, streak: 2, hints: 3, lens: { panel: 1, x: 408, y: 126 },
      crosshair: { panel: 0, x: 262, y: 240 }, toast: 'Magnifier 2× · 7 to go' },
    cabin: { level: 5, found: ['cabin-star', 'cabin-smoke', 'cabin-owl', 'cabin-icicle',
        'cabin-window', 'cabin-wreath', 'cabin-scarf', 'cabin-ornament'],
      time: 24, score: 2640, streak: 6, hints: 1, toast: 'Streak ×6 · only 2 to go — hurry!' },
    atlas: { level: 0, found: [], time: 180, score: 0, streak: 0, hints: 3, atlas: true },
  };
  const preset = presets[name] || presets.cover;
  startLevel(preset.level);
  const ids = preset.found === 'all' ? level().differences.map(d => d.id) : preset.found;
  for (const id of ids) {
    const diff = level().differences.find(d => d.id === id);
    state.found.add(id);
    for (const panel of panels) addFoundMarker(panel, diff);
  }
  state.timeLeft = preset.time;
  state.score = preset.score;
  state.streak = preset.streak;
  state.bestStreak = Math.max(preset.streak, 3);
  state.hintsLeft = preset.hints;
  state.clicks = ids.length + 1;
  state.mistakes = 1;
  if (preset.hintAt) {
    const diff = level().differences.find(d => d.id === preset.hintAt);
    for (const panel of panels) addRingMarker(panel, diff, 'hint-ring');
  }
  if (preset.lens) {
    state.lensOn = true;
    $('btn-lens').setAttribute('aria-pressed', 'true');
    const panel = panels[preset.lens.panel];
    const variant = preset.lens.panel === 0 ? [] : level().differences.map(d => d.id);
    requestAnimationFrame(() => updateMagnifierLens(panel, level(), variant, preset.lens));
  }
  if (preset.crosshair) {
    state.crosshair = { ...preset.crosshair, visible: true };
    updateCrosshair(panels[preset.crosshair.panel], preset.crosshair);
  }
  if (preset.toast) showToast(preset.toast, 60000);
  updateHud();
  if (preset.win) { state.playing = true; endLevel(true); }
  if (preset.atlas) showAtlas();
}

if (shotMode) {
  applyShotPreset(shotMode);
} else {
  const startAt = Math.min(LEVELS.length - 1, Math.max(0, Number(params.get('level')) || 0));
  startLevel(startAt);
  if (!localStorage.getItem('twinlight-atlas-seen')) {
    try { localStorage.setItem('twinlight-atlas-seen', '1'); } catch { /* ignore */ }
    showHelp();
  }
}

// Small handle for automated play-testing.
window.__twinlight = { state, startLevel, markAt, useHint, LEVELS };
