// Best stars and scores per atlas page, kept in localStorage.
const KEY = 'twinlight-atlas-progress-v1';

export function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export function recordResult(levelId, stars, score) {
  const progress = loadProgress();
  const old = progress[levelId] || { stars: 0, score: 0 };
  progress[levelId] = {
    stars: Math.max(old.stars, stars),
    score: Math.max(old.score, score),
  };
  try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch { /* private mode */ }
  return progress;
}

export function totalStars(progress) {
  return Object.values(progress).reduce((sum, entry) => sum + (entry.stars || 0), 0);
}
