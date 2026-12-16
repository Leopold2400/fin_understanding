import { describe, it, expect } from "vitest";
import {
  statements,
  defaults,
  valuation,
  buyout,
  dcfGrid,
  lboGrid,
  models,
} from "./models";
import { initial, validate } from "../progress";
import { emptyLab } from "../lab/state";
import { report } from "../lab/reports";

const s = defaults("statements"),
  v = defaults("valuation"),
  b = defaults("buyout");
describe("Alder Components statements", () => {
  it("reconciles operating, investing and financing flows with cash and net assets", () => {
    const r = statements(s);
    expect(r.ebit).toBe(16);
    expect(r.tax).toBeCloseTo(3.55);
    expect(r.profit).toBeCloseTo(10.65);
    expect(r.cfo).toBeCloseTo(11.65);
    expect(r.cfi).toBe(-6);
    expect(r.cff).toBe(-8);
    expect(r.cash).toBeCloseTo(17.65);
    expect(r.assets).toBeCloseTo(103.65);
    expect(r.claims).toBeCloseTo(103.65);
  });
  it("keeps credit sales distinct from receipts", () => {
    const before = statements(s),
      after = statements({ ...s, collected: 85 });
    expect(after.profit).toBe(before.profit);
    expect(after.ar - before.ar).toBe(13);
    expect(after.cash - before.cash).toBeCloseTo(-13);
    expect(after.assets).toBeCloseTo(before.assets);
  });
  it("correctly posts increased depreciation and borrowing", () => {
    const before = statements(s),
      after = statements({ ...s, depreciation: 8, raised: 10 });
    expect(after.profit - before.profit).toBeCloseTo(-3);
    expect(after.cfo - before.cfo).toBeCloseTo(1);
    expect(after.cash - before.cash).toBeCloseTo(11);
    expect(after.ppe - before.ppe).toBe(-4);
    expect(after.debt - before.debt).toBe(10);
  });
  it("gives no tax refund on a loss", () => {
    const z = statements({ ...s, opex: 50, raised: 30, dividend: 0 });
    expect(z.profit).toBeLessThan(0);
    expect(z.tax).toBe(0);
  });
  it("reconciles across a range of transaction sizes", () => {
    for (let i = 0; i < 100; i++) {
      const r = statements({
        ...s,
        raised: 200,
        investment: i,
        sales: 100 + i,
        purchases: 57 + i,
        collected: i + 10,
        repayment: 10 + i,
      });
      expect(r.assets).toBeCloseTo(r.claims, 8);
      expect(r.cfo).toBeCloseTo(r.direct, 8);
    }
  });
  it("rejects impossible balances, missing values and overpayments", () => {
    for (const patch of [
      { collected: 111 },
      { collected: 0 },
      { suppliers: 68 },
      { cogs: 70 },
      { depreciation: 65 },
      { repayment: 31 },
      { tax: NaN },
      { opex: -1 },
    ])
      expect(() => statements({ ...s, ...patch })).toThrow();
  });
});
describe("Discounted cash flows", () => {
  it("agrees with independently worked CAPM, FCFF and equity values", () => {
    const a = valuation(v);
    expect(a.cost).toBeCloseTo(0.1);
    expect(a.discount).toBeCloseTo(0.0835);
    expect(a.flows[0]).toBeCloseTo(9.7);
    expect(a.flows[4]).toBeCloseTo(9.7 * 1.06 ** 4);
    expect(a.ev).toBeCloseTo(174.59);
    expect(a.price).toBeCloseTo(164.59 / 25);
    expect(a.ev).toBeCloseTo(a.explicit + a.continuation / 1.0835 ** 5, 8);
  });
  it("matches a constant 10m perpetuity at 10% with zero growth", () => {
    const a = valuation({ ...v, growth: 0, perpetuity: 0, weight: 0 });
    expect(a.ev).toBeCloseTo(100);
    expect(a.continuation).toBeCloseTo(100);
    expect(a.price).toBeCloseTo(3.6);
  });
  it("does not reprice operations when only the capital bridge changes", () => {
    const a = valuation(v),
      other = valuation({ ...v, debt: 60, cash: 10 });
    expect(a.ev).toBe(other.ev);
    expect(a.sharesValue - other.sharesValue).toBeCloseTo(40);
  });
  it("rejects a divergent perpetuity, invalid units and negative terminal FCFF", () => {
    expect(() =>
      valuation({ ...v, weight: 0, riskFree: 2, beta: 0, perpetuity: 2 }),
    ).toThrow(/WACC/);
    expect(() => valuation({ ...v, shares: 0 })).toThrow();
    expect(() => valuation({ ...v, capex: 50 })).toThrow(/positive/);
    expect(() => valuation({ ...v, expansion: -5 })).toThrow(/margin/);
  });
  it("varies independent rates around the current value and marks divergent cells", () => {
    const grid = dcfGrid(v).values;
    expect(grid[2][2]).toBeCloseTo(valuation(v).ev);
    expect(grid[4][2]!).toBeLessThan(grid[2][2]!);
    expect(grid[2][4]!).toBeGreaterThan(grid[2][2]!);
    expect(dcfGrid({ ...v, perpetuity: 8 }).values[0][2]).toBeNull();
  });
});
describe("Acquisition and exit", () => {
  it("funds all fees, rolls forward principal and calculates equity returns", () => {
    const a = buyout(b);
    expect(a.entryEV).toBe(160);
    expect(a.sponsor).toBeCloseTo(83.2);
    expect(a.sponsor + a.initialDebt).toBeCloseTo(a.uses);
    expect(a.rows[0].interest).toBeCloseTo(5.6);
    expect(a.rows[0].tax).toBeCloseTo(2.84);
    expect(a.rows[0].repaid).toBeCloseTo(5.5);
    expect(a.rows[1].interest).toBeCloseTo(74.5 * 0.07);
    expect(a.debt).toBeCloseTo(42.95);
    expect(a.moic).toBeCloseTo(2.06);
    expect(a.irr * 100).toBeCloseTo(15.52);
  });
  it("keeps retained cash after a capped repayment and computes debt-free returns", () => {
    const a = buyout({ ...b, leverage: 0.25, rate: 0, growth: 0, fees: 0 });
    expect(a.rows[0].debt).toBe(0);
    expect(a.cash).toBeCloseTo(45);
    expect(a.moic).toBeCloseTo(205 / 155);
    expect((1 + a.irr) ** 5).toBeCloseTo(a.moic);
  });
  it("retains cash if the sweep is zero and reduces interest when principal is paid", () => {
    const a = buyout({ ...b, sweep: 0 }),
      full = buyout(b);
    expect(a.debt).toBe(80);
    expect(a.cash).toBeGreaterThan(0);
    expect(a.irr).toBeLessThan(full.irr);
  });
  it("rejects financing gaps and limits the sponsor downside", () => {
    expect(() => buyout({ ...b, rate: 35 })).toThrow(/shortfall/);
    expect(() => buyout({ ...b, leverage: 9 })).toThrow(/equity/);
    const a = buyout({ ...b, exit: 1 });
    expect(a.residual).toBeLessThan(0);
    expect(a.irr).toBe(-1);
  });
  it("rebuilds each sensitivity coordinate", () => {
    const a = lboGrid(b);
    expect(a.values[0][4]).toBeCloseTo(
      buyout({ ...b, leverage: 3, exit: 10 }).irr * 100,
    );
    expect(lboGrid({ ...b, leverage: 0 }).values[0][0]).toBeNull();
  });
});
it("restores Phase 1 profiles and validates new workbook fields", () => {
  expect(validate(initial)).toBe(true);
  expect(
    validate({
      ...initial,
      lab: {
        ...emptyLab,
        drafts: { statements: { sales: "120" } },
        best: { buyout: 90 },
      },
    }),
  ).toBe(true);
  expect(
    validate({
      ...initial,
      lab: { ...emptyLab, drafts: { valuation: { missing: "a" } } },
    }),
  ).toBe(false);
  expect(
    validate({ ...initial, lab: { ...emptyLab, best: { buyout: 140 } } }),
  ).toBe(false);
});
it.each(models)("checks the %s report and walkthrough", (model) => {
  const data = report(model, defaults(model));
  expect(data.steps.every((step) => Number.isFinite(step.answer))).toBe(true);
  for (const sheet of data.sheets)
    for (const [, values] of sheet.rows) {
      expect(values.length).toBe(sheet.columns.length);
      expect(values.every(Number.isFinite)).toBe(true);
    }
});
