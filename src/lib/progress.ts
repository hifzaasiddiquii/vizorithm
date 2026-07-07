const KEY = "vizorithm.progress.v1";

export type Progress = {
  completed: string[]; // algo slugs
  quizzes: { topic: string; score: number; total: number; at: number }[];
  streak: { last: string; count: number };
  hours: number;
  weak: string[];
  strong: string[];
};

const empty: Progress = {
  completed: [],
  quizzes: [],
  streak: { last: "", count: 0 },
  hours: 0,
  weak: [],
  strong: [],
};

export function loadProgress(): Progress {
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty;
    return { ...empty, ...JSON.parse(raw) };
  } catch {
    return empty;
  }
}

export function saveProgress(p: Progress) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new Event("vizorithm:progress"));
}

export function updateProgress(mut: (p: Progress) => void) {
  const p = loadProgress();
  mut(p);
  saveProgress(p);
  return p;
}

export function bumpStreak() {
  const today = new Date().toISOString().slice(0, 10);
  updateProgress((p) => {
    if (p.streak.last === today) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    p.streak.count = p.streak.last === y ? p.streak.count + 1 : 1;
    p.streak.last = today;
    p.hours = +(p.hours + 0.1).toFixed(1);
  });
}

export function markCompleted(slug: string) {
  updateProgress((p) => {
    if (!p.completed.includes(slug)) p.completed.push(slug);
  });
  bumpStreak();
}

export function recordQuiz(topic: string, score: number, total: number) {
  updateProgress((p) => {
    p.quizzes.unshift({ topic, score, total, at: Date.now() });
    p.quizzes = p.quizzes.slice(0, 20);
    const pct = score / total;
    if (pct < 0.5 && !p.weak.includes(topic)) p.weak.push(topic);
    if (pct >= 0.8 && !p.strong.includes(topic)) p.strong.push(topic);
  });
  bumpStreak();
}
