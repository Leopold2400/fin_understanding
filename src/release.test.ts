import { expect, it } from "vitest";
import { correct, daily, initial, validate } from "./progress";
import { mistake } from "./learning/metrics";
import {
  defaults,
  valuation,
  statements,
  opening,
  buyout,
} from "./finance/models";
import { baseline, monteCarlo } from "./finance/calculators";
import { portfolioVariance, bond } from "./finance/core";
import { find } from "./content/academy";
import { exhibits } from "./content/exhibits";

it("checks economic identities across the full set of lesson seeds", () => {
  for (let n = 2; n <= 21; n++) {
    const a = statements({ ...defaults("statements"), collected: 89 + n });
    expect(a.assets).toBeCloseTo(a.claims, 9);
    expect(a.cfo).toBeCloseTo(a.direct, 9);
    expect(a.cash - opening.cash).toBeCloseTo(a.cfo + a.cfi + a.cff, 9);
    const v = valuation({
      ...defaults("valuation"),
      growth: 0,
      perpetuity: 0,
      weight: 2 * n,
    });
    const rate = (1 - 0.02 * n) * 0.1 + 0.02 * n * 0.06 * 0.75;
    expect(v.discount).toBeCloseTo(rate, 10);
    // Flat £100m annual sales, no incremental working capital, £10m annual FCFF.
    expect(v.ev).toBeCloseTo(10 / rate, 8);
    expect(v.continuation).toBeCloseTo(v.ev, 9);
    expect(v.sharesValue).toBeCloseTo(v.ev - 10, 9);
    const b = buyout({ ...defaults("buyout"), sweep: 5 * (n - 1) });
    expect(b.rows.reduce((d, r) => d - r.repaid, b.initialDebt)).toBeCloseTo(
      b.debt,
      9,
    );
    expect(b.sponsor * (1 + b.irr) ** 5).toBeCloseTo(b.proceeds, 8);
    expect(b.moic * b.sponsor).toBeCloseTo(b.proceeds, 9);
    expect(bond(100, 0.04, 0.04, n)).toBeCloseTo(100, 9);
    const w = n / 25;
    expect(portfolioVariance(w, 0.2, 0.1, -1)).toBeCloseTo(
      (w * 0.2 - (1 - w) * 0.1) ** 2,
      10,
    );
  }
});
it("checks every supported confidence level using the same loss sample", () => {
  let last = -Infinity;
  for (let confidence = 90; confidence <= 99; confidence++) {
    const risk = monteCarlo({ ...baseline("monte"), confidence });
    expect(risk.shortfall).toBeGreaterThanOrEqual(risk.valueAtRisk);
    expect(risk.valueAtRisk).toBeGreaterThan(last);
    last = risk.valueAtRisk;
  }
});
it("keeps funding gap signs meaningful on both sides of full funding", () => {
  const e = exhibits.find((e) => e.slug === "sinking")!;
  expect(e.run(2).values.D).toBeCloseTo(60.28);
  expect(e.run(21).values.D).toBeCloseTo(-2.61);
  expect(e.targets[3].label).toMatch(/surplus/);
});
it("matches specific plausible errors only for the corresponding base calculation", () => {
  for (const [id, value, flag] of [
    ["bridge", "120", "Enterprise versus equity value"],
    ["bridge", "90", "Excess cash omitted"],
    ["time", "92.59", "Discount period"],
    ["terminal", "257.14", "Terminal cash flow timing"],
    ["policy", "35", "Headline versus surprise"],
    ["policy", "0.1", "Basis points"],
    ["wacc", "9", "Interest tax shield"],
    ["fx", "62.5", "Exchange rate direction"],
    ["time", "85.7", "Possible early rounding"],
  ]) {
    const t = { id, n: 10, choice: false, correct: false, value };
    expect(correct(t, value)).toBe(false);
    expect(mistake(t)).toBe(flag);
    const result = find(id).generate(10).answer.toFixed(2);
    expect(correct(t, result)).toBe(true);
    expect(mistake({ ...t, correct: true, value: result })).toBeUndefined();
  }
  expect(correct({ id: "policy", n: 10, choice: false }, "0xa")).toBe(false);
});
it("preserves valid daily sessions and rejects impossible dates or mismatched answers", () => {
  const day = "2028-02-29",
    items = daily(day);
  const a = {
    ...items[0],
    value: "10",
    mode: "Daily challenge",
    hint: false,
    date: day,
    time: 100,
    currency: "£",
    correct: false,
    xp: 0,
  };
  const session = {
    day,
    items,
    start: 0,
    mode: a.mode,
    currency: "£",
    answers: [a],
  };
  expect(validate({ ...initial, daily: session })).toBe(true);
  for (const change of [
    { day: "2027-02-29" },
    { currency: "BTC" },
    { answers: [{ ...a, n: a.n === 2 ? 3 : 2 }] },
    { answers: [{ ...a, choice: true }] },
    { mode: "Practice" },
  ])
    expect(validate({ ...initial, daily: { ...session, ...change } })).toBe(
      false,
    );
  for (const change of [
    { notes: [] },
    { history: [{ ...a, date: "2026-02-30" }] },
    { history: [{ ...a, time: -1 }] },
    { history: [{ ...a, currency: "GBP" }] },
  ])
    expect(validate({ ...initial, ...change })).toBe(false);
});
