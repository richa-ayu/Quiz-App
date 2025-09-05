const KEY = "quiz_high_score_percent";

export function getHighScore() {
  const raw = localStorage.getItem(KEY);
  return raw ? Number(raw) : null;
}

export function saveHighScore(percent) {
  localStorage.setItem(KEY, String(percent));
}
