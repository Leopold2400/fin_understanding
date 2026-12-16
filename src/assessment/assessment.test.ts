import { it, expect } from "vitest";
import { tracks } from "./interviews";
import { files } from "./reviews";
import {
  all,
  assessmentXP,
  begin,
  complete,
  edit,
  marks,
  next,
  ready,
  score,
  submit,
  validAssessments,
  type Run,
} from "./state";
import { initial, streak, validate } from "../progress";
import { find } from "../content/academy";
import { reading } from "../content/bank";

const date = "2026-06-05";
const answers = [
  [
    [3, -14, 184, 204],
    [4, -17, 216, 255],
    [5, -20, 248, 306],
  ],
  [
    [85, 90, 146, 11.42606],
    [105, 114, 181, 11.5059],
    [125, 138, 216, 11.56006],
  ],
  [
    [-40, 16.66667, 2, 4.5],
    [-48, 14.28571, 6, 3.75],
    [-56, 12.5, 10, 3.21429],
  ],
  [
    [480, -1.5, 10.5, 5],
    [600, -1.8, 12, 15],
    [720, -2.1, 13.5, 25],
  ],
  [
    [4, 5, 47.05882, 22500],
    [6.4, 6, 58.53659, 45000],
    [8.8, 7, 66.66667, 67500],
  ],
  [
    [40, -1, 4, -3],
    [60, -1.43478, 4.66667, -3.6],
    [80, -1.83333, 5.33333, -4.2],
  ],
  [
    [10, 100, 5, 25],
    [12.5, 150, 6, 33.33333],
    [15, 200, 7, 42.85714],
  ],
  [
    [30, 16.66667, 4, 3],
    [20, 6.66667, 5, 4],
    [15, 3.57143, 6, 5],
  ],
];
const reference: [string, number][] = [
  ["236", 31],
  ["234", 90],
  ["24", 145.45455],
  ["145", 8.7],
  ["45", 89.5],
  ["25", 1.25],
  ["24", 17000],
  ["245", 800],
  ["245", 14.14214],
  ["24", 96.33321],
];
it("uses unique permanent IDs for each assessment", () => {
  expect(new Set(all.map((e) => e.id)).size).toBe(18);
  expect(tracks).toHaveLength(8);
  expect(files).toHaveLength(10);
});
for (const [i, t] of tracks.entries()) {
  it(
    t.title + " checks all three versions and persists each transition",
    () => {
      let prior: Run | undefined;
      const prompts = new Set<string>();
      for (let n = 0; n < 3; n++) {
        let run = begin(t, true, 1000, prior);
        expect(run.variant).toBe(n);
        const qs = t.build(n);
        expect(qs).toHaveLength(4);
        qs.forEach((q, j) => {
          prompts.add(q.ask);
          expect(find(q.topic)).toBeDefined();
          expect(reading(q.topic, q.source).url).toContain("/index.cnxml");
          expect.soft(q.answer, q.title).toBeCloseTo(answers[i][n][j], 4);
          expect(next(run, 5000)).toBe(run);
          run = edit(run, j, {
            value: answers[i][n][j].toFixed(2),
            hint: n === 0,
          });
          expect(submit(t, run, 6000, date)).toBe(run);
          run = edit(run, j, { note: "Example reasoning" });
          expect(ready(q, run.replies[j])).toBe(true);
          expect(validAssessments({ [t.id]: run })).toBe(true);
          run = submit(t, run, run.replies[j].start + 125000, date);
          expect(run.replies[j].elapsed).toBe(125000);
          expect(submit(t, run, 8000, date)).toBe(run);
          const reviewed = edit(run, j, {
            value: "2",
            note: "Changed",
            rubric: [true, false],
          });
          expect(reviewed.replies[j].note).toBe("Example reasoning");
          expect(reviewed.replies[j].rubric[0]).toBe(true);
          run = next(reviewed, 200000 * (j + 1));
          expect(validAssessments({ [t.id]: run })).toBe(true);
        });
        expect(complete(run)).toBe(true);
        expect(run.best).toBe(4);
        expect(score(t, run)).toBe(4);
        expect(assessmentXP({ [t.id]: run })).toBe(n === 0 ? 20 : 40);
        expect(run.dates).toEqual([date]);
        prior = run;
      }
      expect(prompts.size).toBe(12);
      expect(begin(t, false, 0, prior).variant).toBe(0);
    },
  );
}
for (const [i, f] of files.entries()) {
  it(f.title + " validates flags, false positives and corrected output", () => {
    const [key, answer] = reference[i];
    expect(find(f.topic)).toBeDefined();
    expect(reading(f.topic, f.source).url).toContain("/index.cnxml");
    expect(
      f.lines.map(([, wrong], j) => (wrong ? String(j + 1) : "")).join(""),
    ).toBe(key);
    expect(f.answer).toBeCloseTo(answer, 4);
    const flags = key.split("").map((s) => Number(s) - 1);
    let run = begin(f, true, 0);
    expect(run.timed).toBe(false);
    run = edit(run, 0, { flags, value: answer.toFixed(2) });
    const r = run.replies[0];
    expect(marks(f, r).points).toBe(2);
    expect(marks(f, { ...r, value: "-888" }).points).toBe(1);
    for (let j = 0; j < f.lines.length; j++) {
      const wrong = flags.includes(j)
        ? flags.filter((v) => v !== j)
        : [...flags, j];
      expect(marks(f, { ...r, flags: wrong }).points).toBe(1);
    }
    run = submit(f, run, 500, date);
    expect(validAssessments({ [f.id]: run })).toBe(true);
    expect(run.best).toBe(2);
    expect(assessmentXP({ [f.id]: run })).toBe(20);
  });
}
it("rejects malformed or empty answers and the opposite sign", () => {
  const q = tracks[0].build(0)[1];
  const r = { ...begin(tracks[0], false, 1).replies[0], note: "Trade credit" };
  for (const value of ["", "1,5", "--14", "£14", "NaN", "1e3"])
    expect(ready(q, { ...r, value })).toBe(false);
  for (const value of ["-14", "-14.00", " -14.004 "])
    expect(marks(q, { ...r, value }).numeric).toBe(true);
  for (const value of ["14", "-14.006"])
    expect(marks(q, { ...r, value }).numeric).toBe(false);
});
it("backs up independent records, counts local streak dates and rejects malformed restores", () => {
  const t = tracks[0],
    d = edit(begin(t, false, 0), 0, { value: "3", note: "One" });
  const bank = submit(t, d, 2, date);
  const data = {
    ...initial,
    assessments: { bank, cash: begin(files[0], false, 0) },
  };
  expect(validate(initial)).toBe(true);
  expect(validate(JSON.parse(JSON.stringify(data)))).toBe(true);
  expect(streak(data, new Date(2026, 5, 5, 12))).toBe(1);
  expect(data.history.length).toBe(0);
  for (const bad of [
    { alien: d },
    { bank: null },
    { cash: { ...d, timed: true } },
    { bank: { ...bank, credits: [50] } },
    { bank: { ...bank, variant: 3 } },
    { bank: { ...bank, replies: [] } },
    { bank: { ...bank, replies: [{ ...d.replies[0], flags: [-1] }] } },
    { bank: { ...bank, replies: [{ ...d.replies[0], elapsed: -1 }] } },
  ])
    expect(validate({ ...initial, assessments: bad })).toBe(false);
});
