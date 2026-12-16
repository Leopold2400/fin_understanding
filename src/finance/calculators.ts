import { bond, portfolioVariance } from "./core";

const f = (
  label: string,
  base: number,
  min: number,
  max: number,
  unit = "%",
  integer = false,
) => ({ label, base, min, max, unit, integer });
export const tools = {
  portfolio: "Portfolio risk",
  bonds: "Bond valuation",
  breakeven: "Break-even",
  monte: "Monte Carlo",
};
export type Tool = keyof typeof tools;
export const toolKeys = Object.keys(tools) as Tool[];
export const inputs = {
  portfolio: {
    weight: f("Weight in equities", 60, 0, 100),
    stockReturn: f("Equity return", 8, -100, 100),
    bondReturn: f("Bond return", 4, -100, 100),
    stockVol: f("Equity volatility", 18, 0, 100),
    bondVol: f("Bond volatility", 7, 0, 100),
    rho: f("Correlation", 0.15, -1, 1, ""),
    riskFree: f("Risk-free rate", 3, -10, 50),
    stockStress: f("Equity shock", -25, -100, 100),
    bondStress: f("Bond shock", -5, -100, 100),
  },
  bonds: {
    face: f("Face value", 100, 1, 1e6, "£"),
    coupon: f("Annual coupon", 4, 0, 40),
    yieldRate: f("Yield to maturity", 5, -5, 40),
    years: f("Years to maturity", 10, 1, 50, "yr", true),
    shock: f("Yield shock", 100, -500, 1000, "bp"),
  },
  breakeven: {
    price: f("Unit price", 80, 0.01, 1e5, "£"),
    variable: f("Variable cost per unit", 45, 0, 1e5, "£"),
    fixed: f("Monthly fixed costs", 17500, 0, 1e8, "£"),
    capacity: f("Monthly capacity", 1000, 1, 1e6, "", true),
    demand: f("Monthly demand", 700, 0, 1e6, "", true),
  },
  monte: {
    capital: f("Initial capital", 100000, 1, 1e8, "£"),
    drift: f("Annual drift", 6, -25, 30),
    sigma: f("Annual volatility", 18, 0, 70),
    years: f("Horizon", 1, 1, 20, "yr", true),
    confidence: f("Confidence level", 95, 90, 99, "%", true),
    seed: f("Random seed", 42, 1, 999999, "", true),
  },
};
type Params<K extends Tool> = Record<keyof (typeof inputs)[K], number>;
export function baseline<K extends Tool>(tool: K) {
  return Object.fromEntries(
    Object.entries(inputs[tool]).map(([k, v]) => [k, v.base]),
  ) as Params<K>;
}
function check(tool: Tool, x: Record<string, number>) {
  for (const [key, f] of Object.entries(inputs[tool])) {
    if (
      !Number.isFinite(x[key]) ||
      x[key] < f.min ||
      x[key] > f.max ||
      (f.integer && !Number.isInteger(x[key]))
    )
      throw Error(
        `Enter ${f.integer ? "a whole number" : "a value"} between ${f.min} and ${f.max} for ${f.label.toLowerCase()}.`,
      );
  }
}
export function portfolio(x: Params<"portfolio">) {
  check("portfolio", x);
  function mix(w: number) {
    const expected = w * x.stockReturn + (1 - w) * x.bondReturn;
    const volatility = Math.sqrt(
      portfolioVariance(w, x.stockVol, x.bondVol, x.rho),
    );
    return {
      expected,
      volatility,
      weight: w * 100,
      sharpe: volatility < 1e-8 ? null : (expected - x.riskFree) / volatility,
      shock: w * x.stockStress + (1 - w) * x.bondStress,
    };
  }
  const denom =
    x.stockVol ** 2 + x.bondVol ** 2 - 2 * x.stockVol * x.bondVol * x.rho;
  const lowest =
    denom <= 1e-10
      ? null
      : mix(
          Math.max(
            0,
            Math.min(
              1,
              (x.bondVol ** 2 - x.rho * x.stockVol * x.bondVol) / denom,
            ),
          ),
        );
  return {
    ...mix(x.weight / 100),
    lowest,
    curve: Array.from({ length: 21 }, (_, i) => mix(i / 20)),
  };
}
export function bondStudy(x: Params<"bonds">) {
  check("bonds", x);
  const rate = x.yieldRate / 100,
    dy = x.shock / 10000;
  if (rate + dy < -0.05 - 1e-9)
    throw Error(
      "The shocked yield must be at least −5%. Reduce the negative shock.",
    );
  const price = (r: number) => bond(x.face, x.coupon / 100, r, x.years);
  const current = price(rate),
    shocked = price(rate + dy);
  const flows = Array.from({ length: x.years }, (_, i) => {
    const t = i + 1,
      cash = x.face * (x.coupon / 100 + Number(t === x.years));
    return { t, cash, pv: cash / (1 + rate) ** t };
  });
  const duration =
    flows.reduce((s, r) => s + r.t * r.pv, 0) / current / (1 + rate);
  const convexity =
    flows.reduce((s, r) => s + r.t * (r.t + 1) * r.pv, 0) /
    current /
    (1 + rate) ** 2;
  const estimate = current * (1 - duration * dy + 0.5 * convexity * dy ** 2);
  const low = Math.min(rate - 0.025, rate + dy),
    high = Math.max(rate + 0.025, rate + dy);
  const curve = Array.from({ length: 21 }, (_, i) => {
    const r = low + ((high - low) * i) / 20;
    return { rate: r * 100, price: price(r) };
  });
  return { current, shocked, duration, convexity, estimate, curve, flows };
}
export function breakEven(x: Params<"breakeven">) {
  check("breakeven", x);
  const cents = (n: number) => Math.round(n * 100);
  if (
    [x.price, x.variable, x.fixed].some(
      (n) => Math.abs(n * 100 - cents(n)) > 1e-5,
    )
  )
    throw Error("Enter prices and costs to at most two decimal places.");
  const contribution = cents(x.price) - cents(x.variable);
  const threshold =
    contribution > 0
      ? Math.ceil(cents(x.fixed) / contribution)
      : x.fixed === 0
        ? 0
        : null;
  function at(q: number) {
    const revenue = q * cents(x.price),
      cost = cents(x.fixed) + q * cents(x.variable);
    return {
      units: q,
      revenue: revenue / 100,
      cost: cost / 100,
      profit: (revenue - cost) / 100,
    };
  }
  const sold = Math.min(x.capacity, x.demand);
  const steps = Math.min(20, x.capacity);
  return {
    ...at(sold),
    threshold,
    contribution: contribution / 100,
    maximum: at(x.capacity),
    curve: Array.from({ length: steps + 1 }, (_, i) =>
      at(Math.round((x.capacity * i) / steps)),
    ),
  };
}
export function monteCarlo(x: Params<"monte">) {
  check("monte", x);
  let state = x.seed;
  const uniform = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return (state + 0.5) / 4294967296;
  };
  const count = 10000,
    s = x.sigma / 100,
    mu = x.drift / 100;
  const samples = Array.from({ length: count }, () => {
    const z =
      Math.sqrt(-2 * Math.log(uniform())) * Math.cos(2 * Math.PI * uniform());
    return (
      x.capital *
      Math.exp((mu - (s * s) / 2) * x.years + s * Math.sqrt(x.years) * z)
    );
  }).sort((a, b) => a - b);
  const k = (100 - x.confidence) * 100;
  const mean = (values: number[]) =>
    values.reduce((sum, v) => sum + v, 0) / values.length;
  const valueAtRisk = x.capital - samples[k - 1],
    shortfall = x.capital - mean(samples.slice(0, k));
  const loss = (100 * samples.filter((v) => v < x.capital).length) / count;
  // Cap the plotted range at the 99th percentile. Retain the full right tail in the overflow bin.
  const start = samples[0],
    end = samples[9899],
    bins = end === start ? 1 : 24;
  const width = bins === 1 ? 0 : (end - start) / bins;
  const frequencies = Array<number>(bins).fill(0);
  for (const v of samples)
    frequencies[
      bins === 1 ? 0 : Math.min(bins - 1, Math.floor((v - start) / width))
    ]++;
  const histogram = frequencies.map((frequency, i) => ({
    from: start + i * width,
    to: i === bins - 1 ? samples[count - 1] : start + (i + 1) * width,
    frequency,
  }));
  return {
    count,
    mean: mean(samples),
    median: (samples[4999] + samples[5000]) / 2,
    p05: samples[499],
    p95: samples[9499],
    loss,
    valueAtRisk,
    shortfall,
    histogram,
  };
}
