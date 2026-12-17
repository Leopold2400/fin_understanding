import { it, expect, describe } from "vitest";
import {
  bond,
  dcf,
  depreciation,
  equity,
  fcff,
  portfolioVariance,
  pv,
  returns,
  sweep,
  terminal,
  wacc,
} from "./finance/core";
import { topics, find, areas } from "./content/academy";
import {
  initial,
  mastery,
  correct,
  daily,
  options,
  validate,
  due,
  streak,
  type Attempt,
} from "./progress";
describe("financial reference calculations", () => {
  it("reconciles all three statements including the cash tax saving", () => {
    for (const t of [0, 0.19, 0.25, 1]) {
      const r = depreciation(20, t);
      expect(r.cash).toBeCloseTo(r.operating);
      expect(r.cash + r.ppe).toBeCloseTo(r.equity);
      expect(r.profit).toBeCloseTo(r.equity);
    }
    expect(depreciation(20, 0.25).cash).toBe(5);
  });
  it("subtracts operating reinvestment from NOPAT", () =>
    expect(fcff(100, 0.25, 20, 30, 10)).toBe(55));
  it("weights after-tax debt", () =>
    expect(wacc(0.4, 0.1, 0.05, 0.25)).toBeCloseTo(0.075));
  it("uses the first continuing cash flow", () =>
    expect(terminal(100, 0.1, 0.02)).toBeCloseTo(1275));
  it("discounts end-year cash flows and continuing value", () => {
    expect(dcf([100, 100], 0.1, 0)).toBeCloseTo(1000);
    expect(dcf([15, 20], 0.08, 0.03)).toBeCloseTo(
      15 / 1.08 + (20 + 412) / 1.1664,
    );
  });
  it("bridges to equity without double counting cash", () =>
    expect(equity(500, 120, 40)).toBe(420));
  it("sweeps only available funds and does not create negative principal", () => {
    const y1 = sweep(100, 0.05, 85);
    expect(y1).toEqual({ interest: 5, repaid: 80, closing: 20, surplus: 0 });
    expect(sweep(y1.closing, 0.05, 25)).toEqual({
      interest: 1,
      repaid: 20,
      closing: 0,
      surplus: 4,
    });
  });
  it("computes MOIC and IRR for two cash flows", () => {
    expect(returns(100, 144, 2).moic).toBe(1.44);
    expect(returns(100, 144, 2).irr).toBeCloseTo(0.2);
  });
  it("includes covariance and allows perfect hedges", () => {
    expect(portfolioVariance(0.5, 0.2, 0.2, -1)).toBeCloseTo(0);
    expect(portfolioVariance(0.5, 0.2, 0.1, 0.5)).toBeCloseTo(0.0175, 8);
  });
  it("prices a par bond, a discount bond and a zero", () => {
    expect(bond(100, 0.04, 0.04, 10)).toBeCloseTo(100);
    expect(bond(100, 0.04, 0.05, 10)).toBeLessThan(100);
    expect(bond(121, 0, 0.1, 2)).toBeCloseTo(100);
  });
  it("rejects invalid assumptions", () => {
    for (const fn of [
      () => pv(10, -1, 1),
      () => terminal(80, 0.02, 0.02),
      () => portfolioVariance(0.3, 0.2, 0.3, 1.1),
      () => wacc(1.1, 0.07, 0.02, 0.2),
      () => returns(0, 40, 2),
      () => sweep(30, 0.1, 1),
      () => bond(10, 0.1, 0.05, 0),
      () => dcf([], 0, 0),
    ])
      expect(fn).toThrow();
  });
});
describe("question bank", () => {
  it("provides unique ids and full level coverage", () => {
    expect(new Set(topics.map((t) => t.id)).size).toBe(topics.length);
    areas.forEach((_, i) =>
      expect(
        [
          ...new Set(topics.filter((t) => t.area === i).map((t) => t.level)),
        ].sort(),
      ).toEqual([0, 1, 2, 3]),
    );
  });
  it.each(topics)(
    "checks numeric variants, rounding and options — $id",
    (t) => {
      for (let n = 2; n <= 21; n++) {
        const q = t.generate(n),
          a = { n, id: t.id, choice: false };
        expect(Number.isFinite(q.answer)).toBe(true);
        expect(q.prompt).not.toMatch(/NaN|undefined|Infinity/);
        expect(correct(a, q.answer.toFixed(2))).toBe(true);
        expect(correct(a, String(q.answer + 1))).toBe(false);
        expect(new Set(options(a)).size).toBe(3);
        expect(
          options(a).filter((s) => correct({ ...a, choice: true }, s)),
        ).toEqual([t.choices[0]]);
      }
    },
  );
  it("compares each template with an independently worked case at n = 10", () => {
    const expected = [
      10, -12, 10, 90, 85.73, 25, 8.4, 262.29, 120, 73, 69, 18.92, 98, 88, 2.1,
      40, 120, 286, 23, 66.67, 5.5, 1.2, 10.97, 13, 90.7, 40, 5.77, 4, 10, 12,
      10, 10, 13, 80, 3, 70, 21, 11.11, 4, 16, 1.1, 8.5, 25, 50, 80, 20, 11000,
      10, 8, 10, 1, -5, 7, 12, 120, 2.5, -8, 10, 15, 55, -1, 85, 1.1, 32, 90,
      30, 9, 24.87, 1.4, 36.3, 300, 16, 10, 850, 12.5, 3.5, 5, 500,
    ];
    topics.forEach((t, i) =>
      expect(t.generate(10).answer, t.id).toBeCloseTo(expected[i], 2),
    );
  });
  it("generates a deterministic daily mix across all seven areas", () => {
    const a = daily("2026-09-10");
    expect(a).toEqual(daily("2026-09-10"));
    expect(a).not.toEqual(daily("2026-09-11"));
    expect(new Set(a.map((t) => find(t.id).area)).size).toBe(7);
    expect(a.reduce((s, t) => s + 10 + find(t.id).level * 5, 0)).toBe(170);
  });
});
describe("progress", () => {
  const a: Attempt = {
    id: "links",
    time: 0,
    date: "2026-03-29",
    hint: false,
    n: 2,
    correct: true,
    value: "2",
    choice: false,
    currency: "£",
    mode: "Practice",
    xp: 10,
  };
  it("weights practice, hint use, difficulty and recency", () => {
    expect(mastery([a, a], 0)).toBeGreaterThan(mastery([a], 0));
    expect(mastery([{ ...a, hint: true }], 0)).toBeLessThan(mastery([a], 0));
    expect(mastery([{ ...a, id: "irr" }], 0)).toBeGreaterThan(mastery([a], 0));
    expect(mastery([a], 90 * 86400000)).toBeLessThan(mastery([a], 0));
    expect(mastery([{ ...a, correct: false }], 0)).toBe(0);
  });
  it("schedules review and counts local calendar days", () => {
    expect(due({ ...initial, history: [a] }, 0)).toHaveLength(0);
    expect(due({ ...initial, history: [a] }, 3 * 86400000)).toHaveLength(1);
    expect(
      due({ ...initial, history: [{ ...a, correct: false }] }, 0),
    ).toHaveLength(1);
    expect(
      streak(
        { ...initial, history: [a, { ...a, date: "2026-03-28" }] },
        new Date(2026, 2, 30),
      ),
    ).toBe(2);
  });
  it("validates backup data", () => {
    expect(validate({ ...initial, history: [a] })).toBe(true);
    expect(validate({ ...initial, history: [{}] })).toBe(false);
    expect(validate({ ...initial, last: "missing" })).toBe(false);
  });
});
import { serviceSale } from "./finance/core";
it("balances the statement exercise throughout collection", () => {
  for (let i = 0; i <= 100; i += 5) {
    const r = serviceSale(10, i / 10);
    expect(r.cash + r.receivables).toBeCloseTo(r.equity);
    expect(r.operating).toBeCloseTo(r.cash);
    expect(r.income).toBe(10);
  }
  expect(() => serviceSale(10, 11)).toThrow();
});
