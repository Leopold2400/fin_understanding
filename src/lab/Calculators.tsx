import { useState, useMemo } from "react";
import {
  AlertCircle,
  ArrowRight,
  RotateCcw,
  RefreshCcw,
  SlidersHorizontal,
} from "lucide-react";
import {
  tools,
  toolKeys,
  inputs,
  baseline,
  portfolio,
  bondStudy,
  breakEven,
  monteCarlo,
  type Tool,
} from "../finance/calculators";
import { number } from "./reports";
import type { LabState } from "./state";
import "./calculators.css";
type Data = {
  kpis: [string, string][];
  title: string;
  labels: string[];
  lines: [string, number[]][];
  axis: string;
  unit: string;
  bars?: boolean;
  highlight: number;
  rows: [string, string][];
  read: string;
  assumptions: string;
  formula: string;
};
function calculate(
  tool: Tool,
  draft: Record<string, string>,
  currency: string,
): Data {
  const cash = (v: number) => currency + number(v),
    pct = (v: number) => number(v) + "%",
    whole = (v: number) => number(v, 0);
  const overrides = Object.fromEntries(
    Object.entries(draft).map(([k, v]) => [k, v.trim() ? Number(v) : NaN]),
  );
  if (tool === "portfolio") {
    const x = { ...baseline(tool), ...overrides },
      v = portfolio(x);
    return {
      kpis: [
        ["Expected return", pct(v.expected)],
        ["Volatility", pct(v.volatility)],
        ["Sharpe ratio", v.sharpe === null ? "Undefined" : number(v.sharpe)],
      ],
      title: "Equity allocation",
      axis: "Equity weight",
      labels: v.curve.map((p) => whole(p.weight) + "%"),
      unit: "%",
      lines: [
        ["Volatility", v.curve.map((p) => p.volatility)],
        ["Expected return", v.curve.map((p) => p.expected)],
      ],
      highlight: Math.round(x.weight / 5),
      rows: [
        ["Bond weight", pct(100 - x.weight)],
        [
          "Minimum-risk equity weight",
          v.lowest ? pct(v.lowest.weight) : "Any weight",
        ],
        ["Minimum volatility", pct(v.lowest?.volatility ?? v.volatility)],
        ["Stressed portfolio return", pct(v.shock)],
      ],
      read: `Under the specified joint shock, the portfolio returns ${pct(v.shock)}. ${v.lowest ? "The least volatile mix holds " + pct(v.lowest.weight) + " in equities. It may sacrifice return." : "Both assets have equal volatility and move together, so mixing them does not reduce risk."}`,
      assumptions:
        "Annual simple returns, two long-only positions and no fees. The chart samples weights in five-point steps. The minimum uses continuous weights. Stress returns replace both expected returns at once. The Sharpe ratio is undefined at zero volatility.",
      formula:
        "σ² = w²σₑ² + (1−w)²σᵦ² + 2w(1−w)ρσₑσᵦ. Sharpe = (return − risk-free rate) ÷ volatility.",
    };
  }
  if (tool === "bonds") {
    const x = { ...baseline(tool), ...overrides },
      v = bondStudy(x);
    const change = (v.shocked / v.current - 1) * 100;
    return {
      kpis: [
        ["Bond price", cash(v.current)],
        ["Modified duration", number(v.duration) + " yr"],
        ["Price change", pct(change)],
      ],
      title: "Price against yield",
      axis: "Yield",
      labels: v.curve.map((p) => pct(p.rate)),
      unit: currency,
      lines: [["Bond price", v.curve.map((p) => p.price)]],
      highlight: v.curve.reduce(
        (a, r, i) =>
          Math.abs(r.rate - x.yieldRate) <
          Math.abs(v.curve[a].rate - x.yieldRate)
            ? i
            : a,
        0,
      ),
      rows: [
        ["Annual coupon", cash((x.face * x.coupon) / 100)],
        ["Convexity", number(v.convexity) + " yr²"],
        ["Shocked yield", pct(x.yieldRate + x.shock / 100)],
        ["Exact shocked price", cash(v.shocked)],
        ["Duration + convexity estimate", cash(v.estimate)],
        ["Estimation error", cash(v.estimate - v.shocked)],
      ],
      read: `At a yield of ${pct(x.yieldRate + x.shock / 100)}, the bond trades at ${cash(v.shocked)}. The duration estimate captures the initial slope. Convexity adjusts for curvature, but larger shocks still require full repricing.`,
      assumptions:
        "Annual payments, whole years, redemption at par and no accrued interest, calls or defaults. Yields are annual effective rates. A parallel shift of 100 basis points equals one percentage point.",
      formula:
        "Price = sum of discounted coupons and principal. ΔP/P ≈ −modified duration × Δy + ½ × convexity × Δy².",
    };
  }
  if (tool === "breakeven") {
    const x = { ...baseline(tool), ...overrides },
      v = breakEven(x);
    const attainable = v.threshold !== null && v.threshold <= x.capacity;
    return {
      kpis: [
        ["Contribution", cash(v.contribution)],
        [
          "Break-even units",
          v.threshold === null ? "None" : whole(v.threshold),
        ],
        ["Monthly profit", cash(v.profit)],
      ],
      title: "Revenue and cost",
      axis: "Units sold",
      labels: v.curve.map((p) => whole(p.units)),
      unit: currency,
      lines: [
        ["Revenue", v.curve.map((p) => p.revenue)],
        ["Total cost", v.curve.map((p) => p.cost)],
      ],
      highlight: Math.round((v.units / x.capacity) * (v.curve.length - 1)),
      rows: [
        ["Fulfilled demand", whole(v.units) + " units"],
        ["Unmet demand", whole(x.demand - v.units) + " units"],
        ["Revenue", cash(v.revenue)],
        ["Total cost", cash(v.cost)],
        ["Profit at capacity", cash(v.maximum.profit)],
      ],
      read:
        v.contribution <= 0
          ? "Each additional sale generates zero or negative contribution. Revisit price and unit costs before pursuing volume."
          : !attainable
            ? "Break-even volume exceeds capacity. More demand alone cannot close this gap."
            : v.profit < 0
              ? `An additional ${whole(v.threshold! - v.units)} sales per month would cover costs within capacity.`
              : `Sales could fall by ${whole(v.units - v.threshold!)} units before the business drops below break-even.`,
      assumptions:
        "Monthly figures with constant selling price, variable cost and fixed costs within available capacity. Sales equal the lower of demand and capacity. Break-even uses the first whole quantity with non-negative profit. No tax, inventory or financing costs.",
      formula:
        "Profit = units sold × (price − variable cost) − fixed costs. For positive contribution, round fixed costs ÷ unit contribution up to whole units.",
    };
  }
  const x = { ...baseline("monte"), ...overrides },
    v = monteCarlo(x);
  return {
    kpis: [
      ["Probability of loss", pct(v.loss)],
      [x.confidence + "% VaR", cash(v.valueAtRisk)],
      ["Expected shortfall", cash(v.shortfall)],
    ],
    title: "Simulated final wealth",
    axis: "Final wealth",
    labels: v.histogram.map(
      (bin) =>
        cash(bin.from) + (bin.to === bin.from ? "" : " – " + cash(bin.to)),
    ),
    unit: "outcomes",
    lines: [["Simulations", v.histogram.map((bin) => bin.frequency)]],
    bars: true,
    highlight: v.histogram.reduce(
      (a, r, i) => (r.frequency > v.histogram[a].frequency ? i : a),
      0,
    ),
    rows: [
      ["Simulated mean", cash(v.mean)],
      [
        "Theoretical mean",
        cash(x.capital * Math.exp((x.drift * x.years) / 100)),
      ],
      ["5th percentile", cash(v.p05)],
      ["Median", cash(v.median)],
      ["95th percentile", cash(v.p95)],
    ],
    read: `Over ${x.years} ${x.years === 1 ? "year" : "years"}, the worst ${(100 - x.confidence) * 100} of 10,000 simulated outcomes have an average signed loss of ${cash(v.shortfall)}. A negative loss represents a gain. A real portfolio may experience more extreme losses.`,
    assumptions:
      "A single lognormal asset with constant annual drift and volatility. Independent normal shocks, no withdrawals or fees. VaR is the smallest loss among the worst tail. The histogram pools extreme high outcomes into the last bar. Change the seed for another reproducible sample.",
    formula:
      "Final wealth = initial capital × exp[(drift − ½σ²) × years + σ × √years × Z], with Z a standard normal draw.",
  };
}
const brief = {
  portfolio: "Balance equity exposure, diversification and downside risk.",
  bonds: "Measure how a change in yields affects a fixed-rate bond.",
  breakeven: "Test whether demand and production capacity cover your costs.",
  monte: "Explore 10,000 possible outcomes for a single investment.",
};
function Plot({ data }: { data: Data }) {
  const [idx, focus] = useState<number | null>(null);
  const { lines, labels, bars } = data;
  const n = labels.length,
    active = idx === null || idx >= n ? data.highlight : idx;
  const group = lines.flatMap(([, a]) => a),
    bottom = bars ? 0 : Math.min(...group),
    high = Math.max(...group);
  const pad = (high - bottom || Math.abs(high) || 1) * 0.09;
  const lo = bars ? 0 : bottom - pad,
    hi = high + pad;
  const y = (v: number) => (100 * (hi - v)) / (hi - lo);
  const x = (i: number) => (100 * (i + 0.5)) / n;
  const colours = ["#3c73ec", "#0ca78e"];
  const format = (v: number) =>
    new Intl.NumberFormat("en-GB", {
      notation: "compact",
      maximumFractionDigits: 2,
    }).format(v);
  return (
    <section className="card plot padded calcPlot">
      <div className="line">
        <h2>{data.title}</h2>
        <small>{data.unit}</small>
      </div>
      <div className="plotLegend">
        {lines.map(([name], i) => (
          <span key={name}>
            <i style={{ background: colours[i] }} />
            {name}
          </span>
        ))}
      </div>
      <div className="plotArea">
        {[0, 1, 2, 3, 4].map((t) => (
          <div key={t} className="tick" style={{ top: t * 25 + "%" }}>
            <span>{format(hi - ((hi - lo) * t) / 4)}</span>
          </div>
        ))}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {bars
            ? lines[0][1].map((v, i) => (
                <rect
                  key={i}
                  x={(100 * i) / n + 0.25}
                  y={y(v)}
                  height={100 - y(v)}
                  width={99 / n - 0.35}
                  fill={i === active ? colours[1] : colours[0]}
                  opacity={i === active ? 1 : 0.76}
                />
              ))
            : lines.map(([label, series], i) => (
                <polyline
                  key={label}
                  vectorEffect="non-scaling-stroke"
                  strokeWidth="2.7"
                  fill="none"
                  stroke={colours[i]}
                  points={series.map((v, j) => x(j) + "," + y(v)).join(" ")}
                />
              ))}
        </svg>
        {labels.map((text, i) => (
          <button
            type="button"
            className={"plotPoint " + (i === active ? "active" : "")}
            key={i}
            onMouseEnter={() => focus(i)}
            onClick={() => focus(i)}
            onFocus={() => focus(i)}
            aria-label={
              data.axis +
              " " +
              text +
              ", " +
              lines.map(([name, s]) => name + " " + number(s[i])).join(", ")
            }
          >
            {!bars &&
              i === active &&
              lines.map(([name, s], k) => (
                <span
                  key={name}
                  style={{ top: y(s[i]) + "%", background: colours[k] }}
                />
              ))}
          </button>
        ))}
        <div className="plotLabel">
          {bars ? <span>Lower</span> : <span>{labels[0]}</span>}
          <strong>{data.axis}</strong>
          <span>{bars ? "Higher" : labels[n - 1]}</span>
        </div>
      </div>
      <div className="tooltipLab" aria-live="polite">
        <strong>{labels[active]}</strong>
        {lines.map(([name, s]) => (
          <span key={name}>
            {name}{" "}
            <strong>
              {number(s[active], bars ? 0 : 2)}
              {data.unit === "%" ? "%" : ""}
            </strong>
          </span>
        ))}
      </div>
    </section>
  );
}
function nextSeed(previous?: string) {
  const { base, min, max } = inputs.monte.seed;
  const current = Number(previous ?? base);
  const candidate = Math.floor(Math.random() * (max - min + 1)) + min;
  return String(
    candidate === current
      ? candidate === max
        ? min
        : candidate + 1
      : candidate,
  );
}
export function Calculators({
  state,
  save,
  currency,
}: {
  state: LabState;
  save: (s: LabState) => void;
  currency: string;
}) {
  const tool = state.calculator ?? "portfolio";
  const draft = state.values?.[tool];
  const result = useMemo(() => {
    try {
      return { data: calculate(tool, draft ?? {}, currency) };
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [tool, draft, currency]);
  const data = result.data;
  const update = (values: Record<string, string>) =>
    save({ ...state, values: { ...state.values, [tool]: values } });
  return (
    <>
      <div className="selectors">
        {toolKeys.map((t) => (
          <button
            key={t}
            aria-pressed={tool === t}
            onClick={() => save({ ...state, calculator: t })}
          >
            {tools[t]}
          </button>
        ))}
      </div>
      <div className="labHeading">
        <h1>{tools[tool]}</h1>
        <p>{brief[tool]}</p>
      </div>
      <div className="labGrid" key={tool}>
        <section className="card assumptions calc">
          <div className="line">
            <h2>
              <SlidersHorizontal size={17} /> Inputs
            </h2>
            <button className="link" onClick={() => update({})}>
              <RotateCcw size={14} />
              Reset
            </button>
          </div>
          {Object.entries(inputs[tool]).map(([k, f]) => (
            <label key={k}>
              <span>{f.label}</span>
              <span className="labInput">
                <input
                  type="number"
                  step={f.integer ? 1 : "any"}
                  aria-label={f.label}
                  min={f.min}
                  max={f.max}
                  value={draft?.[k] ?? String(f.base)}
                  onChange={(e) => {
                    if (e.target.value.length <= 25)
                      update({ ...draft, [k]: e.target.value });
                  }}
                />
                <span>{f.unit === "£" ? currency : f.unit}</span>
              </span>
            </label>
          ))}
          {tool === "monte" && (
            <button
              className="btn secondary"
              onClick={() =>
                update({
                  ...draft,
                  seed: nextSeed(draft?.seed),
                })
              }
            >
              <RefreshCcw size={16} />
              New sample
            </button>
          )}
          <small>
            Changes save locally. Use Reset to restore these inputs.
          </small>
        </section>
        <div className="stack labResults">
          {data ? (
            <>
              <div className="metrics card">
                {data.kpis.map(([k, v]) => (
                  <div key={k}>
                    <small>{k}</small>
                    <strong>{v}</strong>
                  </div>
                ))}
              </div>
              <Plot data={data} />
              <div className="card readout">
                <strong className="positive">How to read this</strong>
                <p>{data.read}</p>
              </div>
            </>
          ) : (
            <div role="alert" className="card padded stack">
              <AlertCircle className="negative" />
              <h2>Check your inputs</h2>
              <p>{result.error}</p>
              <button className="link" onClick={() => update({})}>
                Restore base case
              </button>
            </div>
          )}
        </div>
      </div>
      {data && (
        <div className="sheets">
          <section className="card padded stack">
            <h2>Results</h2>
            {data.rows.map(([label, v]) => (
              <div key={label} className="line">
                <span>{label}</span>
                <strong>{v}</strong>
              </div>
            ))}
          </section>
          <section className="card padded stack">
            <h2>Method and assumptions</h2>
            <div className="formula">{data.formula}</div>
            <p>{data.assumptions}</p>
            <button className="link" onClick={() => window.scrollTo(0, 0)}>
              Back to inputs <ArrowRight size={14} />
            </button>
          </section>
        </div>
      )}
    </>
  );
}
