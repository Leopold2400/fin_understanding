import { describe, expect, it } from "vitest";
import {
  baseline,
  bondStudy,
  breakEven,
  monteCarlo,
  portfolio,
} from "./calculators";

describe("portfolio scenarios", () => {
  const x = baseline("portfolio");
  it("weights both return and covariance and finds the continuous minimum", () => {
    const v = portfolio(x);
    expect(v.expected).toBeCloseTo(6.4);
    expect(v.shock).toBeCloseTo(-17);
    expect(v.volatility).toBeCloseTo(Math.sqrt(133.552), 8);
    expect(v.sharpe).toBeCloseTo(3.4 / Math.sqrt(133.552), 8);
    expect(v.lowest!.weight).toBeCloseTo((100 * (49 - 18.9)) / (373 - 37.8), 8);
    expect(v.curve.every((a) => a.volatility >= v.lowest!.volatility)).toBe(
      true,
    );
  });
  it("handles perfect hedges, identical volatilities and a boundary optimum", () => {
    expect(portfolio({ ...x, weight: 50, rho: -1, stockVol: 7 })).toMatchObject(
      { volatility: 0, sharpe: null },
    );
    expect(portfolio({ ...x, stockVol: 7, rho: 1 }).lowest).toBeNull();
    expect(portfolio({ ...x, rho: 1 }).lowest!.weight).toBe(0);
    expect(() => portfolio({ ...x, rho: -1.1 })).toThrow();
  });
});
describe("bond shocks", () => {
  const x = baseline("bonds");
  it("reconciles all payments and reprices at par", () => {
    const v = bondStudy({ ...x, yieldRate: 4 });
    expect(v.current).toBeCloseTo(100, 9);
    expect(v.shocked).toBeCloseTo(92.27826507, 7);
    expect(v.flows.reduce((s, f) => s + f.pv, 0)).toBeCloseTo(v.current, 10);
    expect(v.flows.at(-1)?.cash).toBe(104);
    expect(v.curve.every((r, i) => !i || r.price < v.curve[i - 1].price)).toBe(
      true,
    );
  });
  it("matches zero-coupon price, duration, convexity and small-shock estimate", () => {
    const v = bondStudy({
      ...x,
      coupon: 0,
      face: 121,
      years: 2,
      yieldRate: 10,
      shock: 1,
    });
    expect(v.current).toBeCloseTo(100, 10);
    expect(v.duration).toBeCloseTo(2 / 1.1, 10);
    expect(v.convexity).toBeCloseTo(6 / 1.21, 10);
    expect(v.shocked).toBeCloseTo(v.estimate, 8);
    expect(() => bondStudy({ ...x, yieldRate: -4, shock: -101 })).toThrow(
      /shocked/,
    );
    expect(() => bondStudy({ ...x, years: 2.5 })).toThrow();
  });
});
describe("break-even volume", () => {
  const x = baseline("breakeven");
  it("limits volume to capacity and handles losses or zero contribution", () => {
    expect(breakEven(x)).toMatchObject({
      contribution: 35,
      threshold: 500,
      profit: 7000,
    });
    expect(breakEven({ ...x, capacity: 400 })).toMatchObject({
      units: 400,
      profit: -3500,
    });
    expect(breakEven({ ...x, price: 45 }).threshold).toBeNull();
    expect(breakEven({ ...x, price: 44, fixed: 0 })).toMatchObject({
      threshold: 0,
      profit: -700,
    });
  });
  it("rounds up in minor units even near an integer boundary", () => {
    const y = { ...x, price: 0.3, variable: 0.2, fixed: 1 };
    expect(breakEven(y).threshold).toBe(10);
    expect(breakEven({ ...y, fixed: 1.01 }).threshold).toBe(11);
    expect(() => breakEven({ ...y, price: 0.012 })).toThrow();
  });
});
describe("terminal wealth simulation", () => {
  const x = baseline("monte");
  it("is reproducible with a known seed and retains all outcomes", () => {
    const v = monteCarlo(x);
    expect(v).toEqual(monteCarlo(x));
    expect(v.histogram.reduce((s, b) => s + b.frequency, 0)).toBe(10000);
    expect(v.histogram.at(-1)!.frequency).toBeGreaterThanOrEqual(100);
    expect(Math.abs(v.mean - 100000 * Math.exp(0.06))).toBeLessThan(800);
    expect(v.mean).toBeGreaterThan(v.median);
    expect(v.p05).toBeLessThan(v.median);
    expect(v.p95).toBeGreaterThan(v.median);
    expect(monteCarlo({ ...x, seed: 43 }).mean).not.toEqual(v.mean);
  });
  it("uses the 500 worst outcomes at 95% confidence and narrows the tail at 99%", () => {
    const v = monteCarlo(x),
      rare = monteCarlo({ ...x, confidence: 99 });
    expect(v.valueAtRisk).toBe(x.capital - v.p05);
    expect(v.shortfall).toBeGreaterThan(v.valueAtRisk);
    expect(rare.mean).toEqual(v.mean);
    expect(rare.valueAtRisk).toBeGreaterThan(v.valueAtRisk);
    expect(rare.shortfall).toBeGreaterThan(v.shortfall);
    expect(() => monteCarlo({ ...x, confidence: 99.5 })).toThrow();
  });
  it("preserves signed losses under deterministic growth", () => {
    const v = monteCarlo({ ...x, sigma: 0, years: 2 });
    expect(v.histogram).toHaveLength(1);
    expect(v.loss).toBe(0);
    expect(v.shortfall).toBeCloseTo(100000 * (1 - Math.exp(0.12)), 6);
    expect(v.valueAtRisk).toBeCloseTo(v.shortfall, 6);
    expect(monteCarlo({ ...x, sigma: 0, drift: -1 }).loss).toBe(100);
  });
});
