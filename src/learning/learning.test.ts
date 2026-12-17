import { drillFor } from "../content/drills";
import { it, expect } from "vitest";
import {
  initial,
  localDay,
  mastery,
  validate,
  due,
  type Attempt,
  type Session,
} from "../progress";
import { find, tracks, topics } from "../content/academy";
import { bank, keyOf } from "../content/bank";
import { tracks as interviews } from "../assessment/interviews";
import { begin, edit, submit } from "../assessment/state";
import { evidence, reviewAt, DAY, band } from "./mastery";
import {
  adaptive,
  adaptiveSet,
  diagnostic,
  baseline,
  adjust,
  plan,
  fresh,
} from "./plan";
import {
  career,
  pathsByCareer,
  activityMap,
  weekCount,
  longest,
  shift,
  mistake,
  patterns,
  records,
  milestones,
  period,
  trend,
  meanTime,
} from "./metrics";

const time = +new Date(2026, 3, 8, 12),
  date = localDay(new Date(time));
function attempt(offset = 0, patch: Partial<Attempt> = {}): Attempt {
  const d = shift(new Date(time), offset);
  return {
    id: "links",
    choice: false,
    n: 12,
    date: localDay(d),
    time: +d,
    mode: "Practice",
    currency: "£",
    value: "12",
    xp: 10,
    correct: true,
    hint: false,
    ...patch,
  };
}
function distinct(id: string) {
  const pool = bank.filter((a) => a.id === id);
  return [-7, -6, -5, -4, -1, 0].map((d, i) =>
    attempt(d, {
      ...pool[i],
      ...(pool[i].drill
        ? {
            value: JSON.stringify(
              drillFor(pool[i].drill!).build(pool[i].n).answers,
            ),
          }
        : {}),
    }),
  );
}
function run(
  mode: string,
  history: Attempt[],
  items = adaptiveSet(initial, time),
): Session {
  return {
    mode,
    items,
    answers: history,
    start: time,
    day: date,
    currency: "£",
  };
}
it("does not award mastery for bursts, hints or repeating one prompt", () => {
  expect(evidence([], time)).toBeUndefined();
  const h = distinct("links");
  expect(evidence(h, time)).toMatchObject({
    qualified: true,
    band: "Mastered",
    score: 94,
  });
  expect(
    mastery(
      h.map((a) => ({ ...a, hint: true })),
      time,
    ),
  ).toBeLessThan(40);
  expect(
    mastery(
      h.map((a) => ({ ...a, choice: false, drill: undefined })),
      time,
    ),
  ).toBeLessThan(70);
  expect(
    mastery(
      h.map((a) => ({ ...a, date, time })),
      time,
    ),
  ).toBeLessThan(70);
  expect(mastery(h, time + 74 * DAY)).toBe(47);
  expect(
    mastery([...h, attempt(0, { id: "time", correct: false })], time),
  ).toBe(47);
  expect([0, 24, 25, 49, 50, 69, 70, 84, 85, 100].map(band)).toEqual([
    "Beginner",
    "Beginner",
    "Developing",
    "Developing",
    "Competent",
    "Competent",
    "Proficient",
    "Proficient",
    "Mastered",
    "Mastered",
  ]);
});
it("respects distinct success days, hints and mistakes when scheduling", () => {
  for (const [i, n] of [3, 7, 14, 30, 30].entries()) {
    const h = Array.from({ length: i + 1 }, (_, j) => attempt(j - i));
    expect(reviewAt([...h, attempt()])).toBe(time + n * DAY);
  }
  const miss = attempt(0, { correct: false });
  expect(reviewAt([miss, attempt()])).toBe(time + DAY);
  expect(reviewAt([attempt(0, { hint: true })])).toBe(time + DAY);
  expect(due({ ...initial, history: [miss] }, time)).toEqual([miss]);
});
it("sends a recurring FCFF error to working capital, then back to FCFF", () => {
  const history = [
    attempt(-2, { id: "fcff", correct: false }),
    attempt(-1, { id: "fcff", correct: false }),
  ];
  expect(plan({ ...initial, history }, time)[0].topic.id).toBe("working");
  history.push(attempt(0, { id: "working" }));
  expect(plan({ ...initial, history }, time)[0].topic.id).toBe("fcff");
});
it("keeps all 78 starting topics available and steps up or revisits a prerequisite", () => {
  for (const topic of topics) {
    const items = adaptiveSet(initial, time, topic.id);
    expect(items).toHaveLength(5);
    expect(items[0].id).toBe(topic.id);
    const answers = [attempt(0, items[0])];
    const session = run(adaptive, answers, items);
    const result = adjust({ ...initial, history: answers }, session, time);
    expect(result.items[0]).toEqual(items[0]);
    if (topic.level < 3)
      expect(find(result.items[1].id).level).toBe(topic.level + 1);
    answers[0].correct = false;
    const retry = adjust({ ...initial, history: answers }, session, time);
    expect(retry.items[1].id).toBe(topic.prerequisite ?? topic.id);
    expect(keyOf(retry.items[1])).not.toBe(keyOf(items[0]));
  }
});
it("selects different input values after exhausting every prompt", () => {
  const list = bank.filter((a) => a.id === "links");
  const history = list.map((q) => attempt(0, q));
  const q = fresh({ ...initial, history }, "links");
  expect(q.n).not.toBe(10);
  expect(keyOf(q)).toBe(keyOf(list[0]));
});
it("adapts the second diagnostic pass by area and mixes question types", () => {
  const items = baseline(initial);
  const answers = items
    .slice(0, 7)
    .map((q, i) => attempt(0, { ...q, correct: i !== 2, hint: i === 4 }));
  let session = run(diagnostic, answers, items);
  for (let i = 7; i < 14; i++) {
    session = adjust({ ...initial, history: answers }, session, time);
    const question = session.items[i];
    expect(find(question.id).area).toBe(i - 7);
    expect(find(question.id).level).toBe([9, 11].includes(i) ? 0 : 1);
    expect(question.choice).not.toBe(items[i - 7].choice);
    answers.push(attempt(0, question));
  }
  expect(new Set(session.items.map(keyOf)).size).toBe(14);
});
it("recommends missed interview topics without adding them to practice mastery", () => {
  const t = interviews[0];
  const r = submit(
    t,
    edit(begin(t, false, time), 0, { note: "Uncertain", value: "912" }),
    time,
    date,
  );
  const p = { ...initial, assessments: { bank: r } };
  expect(plan(p, time)[0].topic.id).toBe("taxshield");
  expect(p.history).toHaveLength(0);
  expect(weekCount(activityMap(p), time)).toBe(1);
});
it("separates scale matches and sign reversals from other errors", () => {
  const a = attempt(0, { id: "working", value: "14", correct: false });
  expect(mistake(a)).toBe("Reversed sign");
  expect(mistake({ ...a, value: "-0.14" })).toContain("unit");
  expect(mistake({ ...a, value: "-5" })).toBe("Other calculation");
  expect(mistake({ ...a, correct: true })).toBeUndefined();
  expect(patterns([a, a, { ...a, choice: true }])[0].rows.length).toBe(2);
});
it("uses real calendar days, adjacent period comparisons and measured response times", () => {
  const log = [
    attempt(-14),
    attempt(-7, { correct: false }),
    attempt(-6),
    attempt(0, { responseMs: 38000 }),
  ];
  const { previous, current, delta } = period(log, time, 7);
  expect(previous).toHaveLength(1);
  expect(current).toHaveLength(2);
  expect(delta).toBe(100);
  expect(meanTime(current)).toBe(38000);
  expect(meanTime(previous)).toBeUndefined();
  const points = trend(log, time, 7);
  expect(points[1].accuracy).toBeUndefined();
  expect(points[1].mastery).toBeDefined();
  expect(points.at(-1)?.mastery).toBe(mastery(log, time));
  expect(
    longest([
      "2025-12-31",
      "2026-01-01",
      "2026-01-01",
      "2026-01-02",
      "2026-01-05",
    ]),
  ).toBe(3);
});
it("records independent sessions, long-term milestones and daily bests", () => {
  const history = [
    ...distinct("links"),
    ...Array.from({ length: 10 }, (_, i) =>
      attempt(0, {
        id: "time",
        mode: "Daily challenge",
        round:
          i === 9
            ? { count: 10, right: 10, solo: 10, elapsed: 10000 }
            : undefined,
      }),
    ),
  ];
  const p = { ...initial, history };
  expect(records(p)).toMatchObject({ best: 16, perfect: 1, highestDaily: 10 });
  expect(
    milestones(p, 200, time + 200 * DAY).topicsMet.map((t) => t.id),
  ).toContain("links");
  expect(validate(p)).toBe(true);
  expect(validate({ ...p, weeklyGoal: 8 })).toBe(false);
  expect(validate({ ...p, history: [attempt(0, { responseMs: -5 })] })).toBe(
    false,
  );
});
for (const [i, name] of tracks.slice(1).entries())
  it(name + " requires 15 mapped topics and more than one study day", () => {
    const track = i + 1;
    const ids = pathsByCareer[track].skills.flatMap(([, keys]) =>
      keys.split(" "),
    );
    expect(new Set(ids).size).toBe(15);
    expect(
      interviews.some((e) => e.id === pathsByCareer[track].interview),
    ).toBe(true);
    const history = ids.flatMap(distinct);
    expect(
      career(
        { ...initial, history: history.map((a) => ({ ...a, date, time })) },
        track,
        time,
      ).score,
    ).toBeUndefined();
    expect(
      career(
        { ...initial, history: history.filter((a) => a.id !== ids[0]) },
        track,
        time,
      ).rated,
    ).toBe(4);
    expect(career({ ...initial, history }, track, time).score).toBeGreaterThan(
      85,
    );
  });
