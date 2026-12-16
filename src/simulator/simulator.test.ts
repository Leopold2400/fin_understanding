import { it, expect } from "vitest";
import { roles } from "./briefs";
import {
  analystXP,
  clock,
  clockNow,
  dayXP,
  edit,
  grade,
  newDay,
  ready,
  send,
  summary,
  validOffice,
} from "./state";
import { find } from "../content/academy";
import { initial, streak, validate } from "../progress";
const refs = [
  [
    [8, 190],
    [294.525, 282.5],
    [16, 248],
  ],
  [
    [190, 126],
    [9, 105],
    [1.44444, 7.63169],
  ],
  [
    [300, -180],
    [300, 1500],
    [3000, 72],
  ],
  [
    [800, 500],
    [91.57527, 819.05018],
    [24, 4],
  ],
  [
    [-8, -5],
    [2, 3],
    [1120, -254.31882],
  ],
  [
    [4.3, 1],
    [12.00666, 14],
    [9.5, 5.55556],
  ],
];
const date = "2026-05-04";
const draft = { values: ["8", "190"], choice: 0, note: "Check comparability." };
it("has 18 original briefs and a reference for each objective output", () => {
  expect(roles).toHaveLength(6);
  expect(
    new Set(roles.flatMap((r) => r.tasks.map((t) => t.subject))).size,
  ).toBe(18);
  roles.forEach((role, i) =>
    role.tasks.forEach((t, j) => {
      expect(find(t.topic)).toBeDefined();
      expect(t.rows.every((row) => row.length === t.rows[0].length)).toBe(true);
      expect(new Set(t.diagnostic.slice(1, 4)).size).toBe(3);
      expect(new Set(t.rubric).size).toBe(3);
      t.checks.forEach(([, value], k) =>
        expect.soft(value, t.subject).toBeCloseTo(refs[i][j][k], 3),
      );
      const d = {
        ...newDay().messages[0],
        ...draft,
        values: refs[i][j].map((v) => v.toFixed(2)),
      };
      expect(grade(t, d)).toEqual([true, true, true]);
      expect(grade(t, { ...d, values: ["99999", "99999"], choice: 2 })).toEqual(
        [false, false, false],
      );
    }),
  );
});
it.each(roles)(
  "$title records one-time credit, accurate deadlines and per-role best on replay",
  (role) => {
    let day = newDay();
    for (let repeat = 0; repeat < 2; repeat++) {
      if (repeat) day = newDay(day);
      role.tasks.forEach((task, i) => {
        day = edit(day, i, {
          ...draft,
          values: task.checks.map(([, v]) => v.toFixed(2)),
          extra: repeat === 1,
        });
        day = send(role, day, i, date);
        expect(send(role, day, i, date)).toBe(day);
        expect(validOffice({ [role.id]: day })).toBe(true);
        expect(grade(task, edit(day, i, { choice: 1 }).messages[i])).toEqual([
          true,
          true,
          true,
        ]);
      });
      expect(day.best).toBe(9);
      expect(day.completed).toBe(1 + repeat);
      expect(dayXP(day)).toBe(90);
      expect(summary(role, day)).toMatchObject({
        done: 3,
        points: 9,
        onTime: repeat ? 1 : 3,
        met: 0,
      });
      expect(clock(clockNow(day))).toBe(repeat ? "16:20" : "14:50");
    }
  },
);
it("handles incomplete inputs and optional questions without duplicate time charges", () => {
  const day = newDay();
  for (const v of ["", "1,000", "£4", "Infinity", "NaN", "0x10"]) {
    const bad = edit(day, 0, { ...draft, values: [v, "190"] });
    expect(ready(bad.messages[0])).toBe(false);
    expect(send(roles[0], bad, 0, date)).toBe(bad);
  }
  const extra = edit(edit(day, 0, { extra: true }), 0, { extra: true });
  expect(clock(clockNow(extra))).toBe("09:00");
  const result = send(roles[0], edit(extra, 2, draft), 2, date);
  expect(clock(result.messages[2].sent!)).toBe("11:40");
  expect(summary(roles[0], result).points).toBe(1);
});
it("accepts old profiles and preserves simulator results, activity, and drafts through a backup", () => {
  const day = send(roles[0], edit(newDay(), 0, draft), 0, date);
  const office = { banking: day };
  const data = JSON.parse(JSON.stringify({ ...initial, office }));
  expect(validate(initial)).toBe(true);
  expect(validate(data)).toBe(true);
  expect(streak(data, new Date(2026, 4, 4))).toBe(1);
  expect(analystXP(data.office)).toBe(30);
  expect(validate({ ...initial, office: { other: day } })).toBe(false);
  expect(
    validate({ ...initial, office: { banking: { ...day, credit: [] } } }),
  ).toBe(false);
  expect(
    validate({
      ...initial,
      office: {
        banking: {
          ...day,
          messages: [
            { ...day.messages[0], note: null },
            ...day.messages.slice(1),
          ],
        },
      },
    }),
  ).toBe(false);
});
