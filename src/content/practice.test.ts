import { it, expect } from "vitest";
import { cases } from "../cases/content";
import { blankCase, caseXP, calculated } from "../cases/state";
import { initial, validate, streak, correct, due } from "../progress";
import { emptyLab } from "../lab/state";
import { topics, find } from "./academy";
import { drills, formats, grade, isReady } from "./drills";

it("keeps stable unique drill references with answerable variants for every format", () => {
  expect(new Set(drills.map((d) => d.key)).size).toBe(drills.length);
  expect(new Set(drills.map((d) => d.format))).toEqual(new Set(formats));
  const prompts = topics
    .flatMap((t) => [t.generate(10).prompt, t.challenge])
    .concat(drills.map((d) => d.build(10).question));
  expect(new Set(prompts).size).toEqual(prompts.length);
  expect(prompts.length).toBeGreaterThanOrEqual(100);
  for (const d of drills) {
    expect(find(d.id)).toBeDefined();
    for (let n = 2; n <= 21; n++) {
      const q = d.build(n);
      expect(q.explain.length).toBeGreaterThan(30);
      expect(q.hint.length).toBeGreaterThan(10);
      if (q.options) {
        expect(new Set(q.options).size).toEqual(q.options.length);
        expect(q.answers.every((a) => q.options!.includes(a))).toBe(true);
      }
      if (q.labels) expect(q.labels).toHaveLength(q.answers.length);
      expect(
        correct(
          { drill: d.key, id: d.id, n, choice: false },
          JSON.stringify(q.answers),
        ),
      ).toBe(true);
      expect(
        grade(d.key, n, JSON.stringify(["wrong", ...q.answers.slice(1)])),
      ).toBe(false);
      expect(isReady(d.key, n, "")).toBe(false);
    }
  }
});
it("grades sets without ordering, sequences in order and numerical cells within tolerance", () => {
  expect(
    grade("uses", 10, '["Inventory rises","Trade receivables rise"]'),
  ).toBe(true);
  expect(grade("uses", 10, '["Inventory rises","Inventory rises"]')).toBe(
    false,
  );
  expect(
    grade(
      "timeline",
      10,
      JSON.stringify([
        "Accept the order",
        "Issue the invoice",
        "Complete the service",
        "Collect the receivable",
      ]),
    ),
  ).toBe(false);
  expect(grade("missingflow", 10, '["30.005","26"]')).toBe(true);
  expect(grade("missingflow", 10, '["30","26.01"]')).toBe(false);
  expect(isReady("missingflow", 10, '["30"," "]')).toBe(false);
  expect(grade("receipt", 10, '["0","10","-10","0"]')).toBe(true);
});
it("reconciles all six case exhibits to independent reference answers", () => {
  const expected = [20000, 3000, -70000, 1000, 3000, 48.94];
  expect(new Set(cases.map((c) => c.id)).size).toBe(6);
  cases.forEach((c, i) => {
    expect(c.rows.every((r) => r.length === c.columns.length)).toBe(true);
    expect(c.criteria).toHaveLength(3);
    expect(c.hypotheses).toHaveLength(4);
    expect(c.requests).toHaveLength(4);
    const s = blankCase();
    s.answers[4] = String(expected[i]);
    expect(calculated(c, s)).toBe(true);
    s.answers[4] = String(expected[i] + 0.01);
    expect(calculated(c, s)).toBe(false);
  });
});
it("reads earlier profiles and validates new case notes, attempts and lab fields", () => {
  expect(validate({ ...initial, lab: emptyLab })).toBe(true);
  const entry = { ...blankCase(), credit: "2026-03-04" };
  const profile = {
    ...initial,
    lab: {
      ...emptyLab,
      calculator: "bonds" as const,
      values: { bonds: { coupon: "8" } },
    },
    casebook: { motors: entry },
    history: [
      {
        drill: "receipt",
        id: "links",
        choice: false,
        n: 10,
        value: '["0","10","10","0"]',
        date: "2026-03-03",
        time: 100,
        hint: false,
        correct: false,
        xp: 0,
        mode: "Practice",
        currency: "£",
      },
    ],
  };
  expect(validate(profile)).toBe(true);
  expect(due(profile)[0].drill).toBe("receipt");
  expect(caseXP(profile.casebook)).toBe(20);
  expect(streak(profile, new Date(2026, 2, 4))).toBe(2);
  expect(
    validate({
      ...profile,
      history: [{ ...profile.history[0], id: "variance" }],
    }),
  ).toBe(false);
  expect(
    validate({
      ...profile,
      lab: { ...emptyLab, values: { bonds: { other: "8" } } },
    }),
  ).toBe(false);
  expect(
    validate({
      ...profile,
      casebook: { motors: { ...entry, picks: [[0, 0], []] } },
    }),
  ).toBe(false);
});

it("can follow each optional prerequisite back to a starting lesson without cycles", () => {
  for (const t of topics) {
    const seen = new Set([t.id]);
    let current = t;
    while (current.prerequisite) {
      expect(seen.has(current.prerequisite)).toBe(false);
      current = find(current.prerequisite);
      expect(current).toBeDefined();
      seen.add(current.id);
    }
  }
});
it("rotates exhibit answers across variations", () => {
  for (const d of drills.filter((d) => d.format === "Exhibit interpretation")) {
    expect(new Set([2, 3, 4].map((n) => d.build(n).answers[0])).size).toBe(3);
  }
});
