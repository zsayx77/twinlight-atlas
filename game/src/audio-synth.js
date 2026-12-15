// Tiny WebAudio synth: every sound is generated, nothing is downloaded.
let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (AudioCtor) context = new AudioCtor();
  }
  if (context && context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type = 'sine', gain = 0.16) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }
export function playFindSound(streak) {
  const base = 620 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.335, 0.07, 0.2, 'sine', 0.16);
  tone(base * 2, 0.14, 0.26, 'triangle', 0.1);
}
export function playWrongSound() {
  tone(196, 0, 0.22, 'square', 0.07);
  tone(147, 0.08, 0.28, 'square', 0.07);
}
export function playHintSound() {
  tone(880, 0, 0.14, 'triangle', 0.12);
  tone(1175, 0.1, 0.2, 'triangle', 0.12);
}
export function playWinSound() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.15));
}
export function playTickSound() { tone(1047, 0, 0.07, 'sine', 0.06); }
export function playClickSound() { tone(740, 0, 0.06, 'triangle', 0.07); }
