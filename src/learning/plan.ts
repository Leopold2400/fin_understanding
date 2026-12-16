import { areas, find, paths, topics, type Topic } from "../content/academy";
import { bank, keyOf } from "../content/bank";
import { all, marks, questions } from "../assessment/state";
import { roles } from "../simulator/briefs";
import { summary } from "../simulator/state";
import {
  localDay,
  random,
  type Profile,
  type Session,
  type Attempt,
  type Task,
} from "../progress";
import { group, evidence, reviewAt } from "./mastery";

export const adaptive = "Adaptive practice",
  diagnostic = "Skills diagnostic";
const pools = new Map(
  topics.map((t) => [t.id, bank.filter((q) => q.id === t.id)]),
);
export type Suggestion = { topic: Topic; why: string; rank: number };
const seed = (date: string, n: number) =>
  Number(date.replaceAll("-", "")) + n * 737;
export function plan(p: Profile, now: number) {
  const logs = group(p.history),
    date = localDay(new Date(now));
  const suggestions = new Map<string, Suggestion>();
  const suggest = (id: string, why: string, rank: number) => {
    if ((suggestions.get(id)?.rank ?? -Infinity) < rank)
      suggestions.set(id, { topic: find(id), why, rank });
  };
  for (const [id, log] of logs) {
    const t = find(id),
      recent = log.slice(-5),
      last = recent.at(-1)!,
      miss = recent.filter((a) => !a.correct).length;
    const level = evidence(log, now)!.score;
    if (!last.correct) {
      suggest(
        id,
        miss >= 2
          ? miss + " misses in the last " + recent.length + " attempts."
          : "Your last answer was incorrect.",
        90 + miss,
      );
      if (
        miss >= 2 &&
        t.prerequisite &&
        (logs.get(t.prerequisite)?.at(-1)?.time ?? -Infinity) < last.time &&
        (evidence(logs.get(t.prerequisite) ?? [], now)?.score ?? 0) < 70
      )
        suggest(
          t.prerequisite,
          "Review this foundation after repeated misses on " + t.title + ".",
          100 + miss,
        );
    } else if (reviewAt(log) <= now)
      suggest(id, "Due for spaced review. Check what you remember.", 80);
    else if (last.hint) suggest(id, "Try a new question without the hint.", 55);
    else if (miss >= 2) suggest(id, "Consolidate a recent correction.", 50);
    else if (log.length >= 3 && level < 50)
      suggest(id, "Rebuild confidence with another example.", 42);
  }
  const weak = (id: string, why: string, since: string) => {
    if ((logs.get(id)?.at(-1)?.date ?? "") < since) suggest(id, why, 72);
  };
  for (const e of all) {
    const run = p.assessments?.[e.id];
    if (!run) continue;
    const qs = questions(e, run.variant);
    run.replies.forEach((r, i) => {
      if (
        r.elapsed !== undefined &&
        marks(qs[i], r).points < ("lines" in e ? 2 : 1)
      )
        weak(
          qs[i].topic,
          "Revisit a missed check in " + e.title + ".",
          localDay(new Date(r.start + r.elapsed)),
        );
    });
  }
  for (const role of roles) {
    const day = p.office?.[role.id];
    if (day)
      summary(role, day).scores.forEach((s, i) => {
        if (day.messages[i].sent && s < 3)
          weak(
            role.tasks[i].topic,
            "A check was missed in " + role.tasks[i].subject + ".",
            day.dates.at(-1) ?? "",
          );
      });
  }
  const rnd = random(seed(date, p.history.length));
  for (const area of paths[p.track]) {
    const list = topics.filter((t) => t.area === area);
    const log = p.history.filter((a) => find(a.id).area === area).slice(-5);
    const target = log.length
      ? Math.min(
          3,
          Math.max(
            0,
            find(log.at(-1)!.id).level +
              (log.slice(-2).every((a) => a.correct && !a.hint) ? 1 : -1),
          ),
        )
      : 0;
    for (const t of list) {
      const past = logs.get(t.id);
      const gap = Math.abs(t.level - target);
      const rank =
        30 -
        4 * gap -
        paths[p.track].indexOf(area) * (p.track ? 1.8 : 0.35) -
        (past ? 8 : 0) +
        rnd() * 3;
      suggest(
        t.id,
        past
          ? "Practise a different question on this topic."
          : log.length
            ? "Expand your coverage in this subject."
            : p.track
              ? "Explore a topic in your career path."
              : "Build a baseline in a new subject.",
        rank,
      );
    }
  }
  return [...suggestions.values()].sort((a, b) => b.rank - a.rank);
}
export function fresh(
  p: Profile,
  id: string,
  used: Task[] = [],
  day = localDay(),
  preferChoice?: boolean,
): Task {
  const hits = p.history.filter((a) => a.id === id);
  const latest = new Map(hits.map((a, i) => [keyOf(a), i]));
  const choices = pools
    .get(id)!
    .filter((q) => !used.some((a) => keyOf(a) === keyOf(q)));
  const pool = choices.length ? choices : pools.get(id)!;
  const q =
    (preferChoice === undefined
      ? undefined
      : pool.find((a) => !a.drill && a.choice === preferChoice)) ??
    pool
      .slice()
      .sort(
        (a, b) => (latest.get(keyOf(a)) ?? -1) - (latest.get(keyOf(b)) ?? -1),
      )[0];
  const previous = hits
    .slice()
    .reverse()
    .find((a) => keyOf(a) === keyOf(q));
  const n =
    2 +
    Math.floor(
      random(
        seed(
          day,
          p.history.length + used.length + topics.indexOf(find(id)) * 37,
        ),
      )() * 20,
    );
  return { ...q, n: n === previous?.n ? ((n - 1) % 20) + 2 : n };
}
export function adaptiveSet(p: Profile, now: number, id?: string) {
  const picks = plan(p, now).map((s) => s.topic.id);
  return [...new Set([id ?? picks[0], ...picks])]
    .slice(0, 5)
    .map((k) => fresh(p, k, [], localDay(new Date(now))));
}
function atLevel(log: Attempt[], area: number, level: number, skip?: string) {
  const options = topics.filter((t) => t.area === area && t.level === level);
  const last = new Map(log.map((a, i) => [a.id, i]));
  return (
    options.find((t) => t.id !== skip && !last.has(t.id)) ??
    options
      .slice()
      .sort((a, b) => (last.get(a.id) ?? -1) - (last.get(b.id) ?? -1))[0]
  );
}
export function baseline(p: Profile) {
  return [0, 1].flatMap((level) =>
    areas.map((_, i) =>
      fresh(
        p,
        atLevel(p.history, i, level).id,
        [],
        localDay(),
        (i + level) % 2 === 1,
      ),
    ),
  );
}
// Re-select the next exercise after scoring. Never change earlier questions.
export function adjust(p: Profile, s: Session, now: number): Session {
  const i = s.answers.length,
    last = s.answers.at(-1);
  if (!last || i === s.items.length || ![adaptive, diagnostic].includes(s.mode))
    return s;
  const used = s.items.slice(0, i);
  let id: string;
  if (s.mode === diagnostic) {
    if (i < areas.length) return s;
    const first = s.answers[i - areas.length],
      t = find(first.id);
    const advanced = p.history
      .filter((a) => find(a.id).area === t.area && find(a.id).level >= 1)
      .slice(-3);
    const stretch =
      advanced.length >= 2 && advanced.every((a) => a.correct && !a.hint);
    const level =
      first.correct && !first.hint
        ? stretch
          ? Math.min(3, find(advanced.at(-1)!.id).level + 1)
          : 1
        : 0;
    id = atLevel(p.history, t.area, level, first.id).id;
  } else {
    const t = find(last.id);
    const success = last.correct && !last.hint;
    const unique = (k: string) => !used.some((x) => x.id === k);
    const picks = plan(p, now).filter((a) => unique(a.topic.id));
    if (!success && s.answers.filter((a) => a.id === last.id).length < 2) {
      id = t.prerequisite && unique(t.prerequisite) ? t.prerequisite : t.id;
    } else if (!success || i % 2 === 0 || picks[0]?.rank >= 72) {
      id = picks[0].topic.id;
    } else {
      const up = atLevel(p.history, t.area, Math.min(3, t.level + 1), t.id);
      id = unique(up.id) ? up.id : picks[0].topic.id;
    }
  }
  const items = s.items.slice();
  items[i] = fresh(
    p,
    id,
    used,
    s.day,
    s.mode === diagnostic ? !s.answers[i - areas.length].choice : undefined,
  );
  return { ...s, items };
}
