import type { Attempt } from "../progress";
import { find } from "../content/academy";
import { keyOf } from "../content/bank";

export const DAY = 86400000;
export const bands = [
  "Beginner",
  "Developing",
  "Competent",
  "Proficient",
  "Mastered",
];
export const band = (score: number) =>
  bands[[25, 50, 70, 85].filter((n) => score >= n).length];
export function group(log: Attempt[]) {
  const byTopic = new Map<string, Attempt[]>();
  for (const a of log) {
    if (!byTopic.has(a.id)) byTopic.set(a.id, []);
    byTopic.get(a.id)!.push(a);
  }
  return byTopic;
}
// Evidence comes from a rolling window per topic. Repeating one prompt
// immediately can improve accuracy but cannot establish long-term recall.
export function evidence(attempts: Attempt[], now: number) {
  const log = attempts.slice(-12);
  const last = log.at(-1);
  if (!last) return undefined;
  const first = log[0];
  const hits = log.filter((a) => a.correct && !a.hint);
  const dates = new Set(hits.map((a) => a.date)).size;
  const breadth = new Set(hits.map(keyOf)).size;
  let weights = 0,
    correct = 0,
    independent = 0;
  for (const a of log) {
    const weight = 2 ** (-Math.max(0, last.time - a.time) / DAY / 30);
    weights += weight;
    if (a.correct) {
      correct += weight;
      if (!a.hint) independent += weight;
    }
  }
  const acc = correct / weights,
    solo = independent / weights;
  const level = find(last.id).level;
  const recall = hits.filter((a) => a.time - first.time >= DAY);
  const retained = hits.some((a) => a.time - first.time >= 3 * DAY);
  const factors = [
    35 * acc,
    20 * (0.7 + level * 0.1) * solo,
    20 * Math.min(1, dates / 3) * solo,
    15 * Math.min(1, recall.length / 2) * solo,
    10 * solo,
  ];
  const age = Math.max(0, (now - last.time) / DAY);
  const freshness = 2 ** (-Math.max(0, age - 14) / 60);
  const qualified = log.length >= 6 && dates >= 3 && breadth >= 3 && retained;
  const cap = qualified ? 100 : dates < 2 || breadth < 2 ? 69 : 84;
  const confidence = Math.min(1, 0.35 + log.length * 0.13);
  const score = Math.min(
    cap,
    Math.round(factors.reduce((a, b) => a + b, 0) * confidence * freshness),
  );
  return {
    score,
    dates,
    breadth,
    retained,
    count: log.length,
    qualified,
    cap,
    band: band(score),
    factors,
  };
}
export function mastery(attempts: Attempt[], now = Date.now()) {
  const logs = Array.from(group(attempts).values());
  return logs.length
    ? Math.round(
        logs.reduce((sum, h) => sum + evidence(h, now)!.score, 0) / logs.length,
      )
    : 0;
}
export function reviewAt(log: Attempt[]) {
  const last = log.at(-1)!;
  if (!last.correct) return last.time;
  const days = new Set<string>();
  for (let i = log.length - 1; i >= 0; i--) {
    if (!log[i].correct || log[i].hint) break;
    days.add(log[i].date);
  }
  const interval = last.hint
    ? 1
    : days.size === 1 && log.slice(-4).some((a) => !a.correct)
      ? 1
      : [3, 7, 14, 30][Math.min(3, days.size - 1)];
  return last.time + interval * DAY;
}
