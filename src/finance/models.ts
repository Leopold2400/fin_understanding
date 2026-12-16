import { dcf, equity, fcff, pv, returns, terminal, wacc } from "./core";

export const models = ["statements", "valuation", "buyout"] as const;
export type Model = (typeof models)[number];
export const titles = {
  statements: "Three statements",
  valuation: "DCF valuation",
  buyout: "LBO returns",
};
type Unit = "m" | "%" | "×" | "pp" | "";
type Field = {
  label: string;
  base: number;
  unit: Unit;
  min: number;
  max: number;
};
const field = (
  label: string,
  base: number,
  unit: Unit = "m",
  min = 0,
  max = 1000,
): Field => ({ label, base, unit, min, max });
const statementFields = {
  sales: field("Credit sales", 100),
  collected: field("Receipts from customers", 98),
  purchases: field("Inventory bought on credit", 57),
  suppliers: field("Payments to suppliers", 56),
  cogs: field("Cost of goods sold", 55),
  opex: field("Cash operating costs", 25),
  depreciation: field("Depreciation", 4),
  investment: field("Cash capex", 6),
  raised: field("New borrowing", 0),
  repayment: field("Debt repayment", 5),
  dividend: field("Dividends paid", 3),
  rate: field("Interest rate", 6, "%", 0, 40),
  tax: field("Tax rate", 25, "%", 0, 60),
};
const operating = {
  revenue: field("Base revenue", 100, "m", 1, 10000),
  growth: field("Annual sales growth", 6, "%", -30, 40),
  margin: field("Base EBITDA margin", 20, "%", 1, 75),
  expansion: field("Annual margin change", 0, "pp", -5, 5),
  da: field("D&A / sales", 4, "%", 0, 40),
  capex: field("Capex / sales", 6, "%", 0, 50),
  nwc: field("Operating NWC / sales", 15, "%", 0, 80),
  tax: statementFields.tax,
};
const valuationFields = {
  ...operating,
  riskFree: field("Risk-free rate", 4, "%", 0, 15),
  beta: field("Levered beta", 1.2, "", 0, 4),
  premium: field("Equity risk premium", 5, "%", 0, 20),
  weight: field("Target debt weight", 30, "%", 0, 90),
  rate: field("Pre-tax debt cost", 6, "%", 0, 40),
  perpetuity: field("Perpetual growth", 2, "%", -5, 8),
  debt: field("Debt outstanding", 30),
  cash: field("Excess cash", 20),
  shares: field("Diluted shares (millions)", 25, "", 0.01, 10000),
};
const buyoutFields = {
  entry: field("Entry multiple", 8, "×", 1, 30),
  leverage: field("Debt / EBITDA", 4, "×", 0, 10),
  rate: field("Interest rate", 7, "%", 0, 40),
  sweep: field("Cash sweep", 100, "%", 0, 100),
  fees: field("Fees / entry EV", 2, "%", 0, 15),
  exit: field("Exit multiple", 8, "×", 1, 30),
  ...operating,
};
export const fields = {
  statements: statementFields,
  valuation: valuationFields,
  buyout: buyoutFields,
};
export type Inputs<M extends Model> = Record<keyof (typeof fields)[M], number>;
export function defaults<M extends Model>(model: M) {
  return Object.fromEntries(
    Object.entries(fields[model]).map(([k, f]) => [k, f.base]),
  ) as Inputs<M>;
}
export function checkInputs(model: Model, input: Record<string, number>) {
  for (const [key, f] of Object.entries(fields[model])) {
    if (
      !Number.isFinite(input[key]) ||
      input[key] < f.min ||
      input[key] > f.max
    )
      throw Error(`${f.label} must be between ${f.min} and ${f.max}${f.unit}.`);
  }
}
function requireModel(ok: boolean, why: string) {
  if (!ok) throw Error(why);
}
export const opening = {
  cash: 20,
  ar: 10,
  stock: 12,
  ppe: 58,
  ap: 10,
  debt: 30,
  capital: 40,
  retained: 20,
};
export function statements(x: Inputs<"statements">) {
  checkInputs("statements", x);
  const b = opening;
  const ar = b.ar + x.sales - x.collected,
    stock = b.stock + x.purchases - x.cogs,
    ap = b.ap + x.purchases - x.suppliers;
  const ppe = b.ppe + x.investment - x.depreciation,
    debt = b.debt + x.raised - x.repayment;
  requireModel(
    ar >= -1e-8,
    "Receipts exceed opening receivables plus sales. Reduce collections or increase credit sales.",
  );
  requireModel(
    stock >= -1e-8,
    "Cost of sales exceeds available inventory. Add purchases or reduce cost of goods sold.",
  );
  requireModel(
    ap >= -1e-8,
    "Payments exceed opening payables plus credit purchases.",
  );
  requireModel(
    ppe >= -1e-8,
    "Depreciation exceeds the carrying value of equipment including additions.",
  );
  requireModel(
    debt >= -1e-8,
    "Debt repayment exceeds opening debt plus new borrowing.",
  );
  const gross = x.sales - x.cogs,
    ebitda = gross - x.opex,
    ebit = ebitda - x.depreciation;
  const interest = (b.debt * x.rate) / 100,
    pbt = ebit - interest,
    tax = (Math.max(0, pbt) * x.tax) / 100,
    profit = pbt - tax;
  const retained = b.retained + profit - x.dividend;
  const cfo =
    profit + x.depreciation - (ar - b.ar) - (stock - b.stock) + (ap - b.ap);
  const cfi = -x.investment,
    cff = x.raised - x.repayment - x.dividend;
  const cash = b.cash + cfo + cfi + cff;
  requireModel(
    cash >= -1e-8,
    "Cash shortfall. Increase borrowing or customer collections, or reduce cash outflows.",
  );
  const assets = cash + ar + stock + ppe,
    capital = b.capital,
    claims = ap + debt + capital + retained;
  const direct = x.collected - x.suppliers - x.opex - interest - tax;
  requireModel(
    Math.abs(assets - claims) < 1e-7 && Math.abs(direct - cfo) < 1e-7,
    "Statement reconciliation failed.",
  );
  return {
    ar,
    ap,
    stock,
    ppe,
    debt,
    capital,
    retained,
    cash,
    assets,
    claims,
    gross,
    ebitda,
    ebit,
    interest,
    pbt,
    tax,
    profit,
    cfo,
    cfi,
    cff,
    direct,
  };
}
function forecast(x: Record<keyof typeof operating, number>) {
  let prior = x.revenue;
  return Array.from({ length: 5 }, (_, i) => {
    const year = i + 1,
      sales = prior * (1 + x.growth / 100),
      margin = x.margin + x.expansion * year;
    requireModel(
      margin > 0 && margin <= 100,
      "The projected EBITDA margin must stay above zero and at or below 100%. Reduce the annual margin change.",
    );
    const ebitda = (sales * margin) / 100,
      da = (sales * x.da) / 100,
      ebit = ebitda - da,
      capex = (sales * x.capex) / 100,
      nwc = ((sales - prior) * x.nwc) / 100;
    const tax = (Math.max(ebit, 0) * x.tax) / 100;
    const flow = fcff(ebit, ebit > 0 ? x.tax / 100 : 0, da, capex, nwc);
    prior = sales;
    return { year, sales, margin, ebitda, da, ebit, capex, nwc, tax, flow };
  });
}
export function valuation(x: Inputs<"valuation">) {
  checkInputs("valuation", x);
  const cost = (x.riskFree + x.beta * x.premium) / 100;
  const discount = wacc(x.weight / 100, cost, x.rate / 100, x.tax / 100),
    growth = x.perpetuity / 100;
  requireModel(
    discount > growth + 1e-10,
    "WACC must exceed perpetual growth. Lower growth or revisit the cost of capital.",
  );
  const rows = forecast(x).map((row) => ({
    ...row,
    discounted: pv(row.flow, discount, row.year),
  }));
  const flows = rows.map((r) => r.flow);
  requireModel(
    flows[4] > 1e-8,
    "Year 5 free cash flow must be positive for a growing perpetuity. Review margins and reinvestment.",
  );
  const continuation = terminal(flows[4], discount, growth),
    pvTerminal = pv(continuation, discount, 5);
  const explicit = rows.reduce((s, r) => s + r.discounted, 0);
  const ev = dcf(flows, discount, growth);
  const sharesValue = equity(ev, x.debt, x.cash);
  requireModel(
    Number.isFinite(ev) && Math.abs(ev - (explicit + pvTerminal)) < 1e-6,
    "Discounted cash flows do not reconcile.",
  );
  return {
    cost,
    discount,
    rows,
    flows,
    continuation,
    pvTerminal,
    explicit,
    ev,
    sharesValue,
    price: sharesValue / x.shares,
  };
}
export function buyout(x: Inputs<"buyout">) {
  checkInputs("buyout", x);
  const initialEbitda = (x.revenue * x.margin) / 100,
    entryEV = initialEbitda * x.entry,
    initialDebt = initialEbitda * x.leverage;
  const fees = (entryEV * x.fees) / 100,
    uses = entryEV + fees,
    sponsor = uses - initialDebt;
  requireModel(
    sponsor > 1e-8,
    "Sponsor equity must be positive. Reduce debt / EBITDA or raise the entry multiple.",
  );
  let debt = initialDebt,
    cash = 0;
  const rows = forecast(x).map((r) => {
    const openingDebt = debt,
      interest = (debt * x.rate) / 100;
    const tax = (Math.max(0, r.ebit - interest) * x.tax) / 100;
    const beforeInterest = r.ebitda - tax - r.capex - r.nwc;
    const available = beforeInterest - interest;
    requireModel(
      available + cash >= -1e-8,
      `Year ${r.year} has a cash shortfall after interest. Lower leverage, interest or capex, or revisit operations.`,
    );
    // The sweep applies to current positive cash generation only. Retained funds cover later deficits.
    const repayable = (Math.max(0, available) * x.sweep) / 100;
    const repaid = Math.min(debt, repayable);
    debt -= repaid;
    cash += available - repaid;
    return { ...r, openingDebt, interest, tax, available, repaid, debt, cash };
  });
  requireModel(
    Math.abs(initialDebt + sponsor - uses) < 1e-7 &&
      Math.abs(rows.reduce((d, r) => d - r.repaid, initialDebt) - debt) <
        1e-7 &&
      Math.abs(
        rows.reduce((v, r) => v + r.available, 0) - (initialDebt - debt + cash),
      ) < 1e-7,
    "Check funding, swept principal and retained cash.",
  );
  const exitEV = rows[4].ebitda * x.exit;
  const residual = equity(exitEV, debt, cash),
    proceeds = Math.max(0, residual);
  return {
    initialEbitda,
    entryEV,
    initialDebt,
    fees,
    uses,
    sponsor,
    rows,
    exitEV,
    debt,
    cash,
    residual,
    proceeds,
    ...returns(sponsor, proceeds, 5),
  };
}
export type Grid = {
  axis: string;
  rows: number[];
  cols: number[];
  values: (number | null)[][];
};
function offsets(value: number, delta: number) {
  return [-2, -1, 0, 1, 2].map((n) => Number((value + delta * n).toFixed(9)));
}
export function dcfGrid(x: Inputs<"valuation">): Grid {
  const v = valuation(x),
    rows = offsets(v.discount * 100, 0.5),
    cols = offsets(x.perpetuity, 0.5);
  return {
    axis: "WACC / g",
    rows,
    cols,
    values: rows.map((r) =>
      cols.map((g) =>
        r <= g || r < 0 || g < -5 || g > 8
          ? null
          : dcf(v.flows, r / 100, g / 100),
      ),
    ),
  };
}
export function lboGrid(x: Inputs<"buyout">): Grid {
  buyout(x);
  const rows = offsets(x.leverage, 0.5),
    cols = offsets(x.exit, 1);
  return {
    axis: "Debt / Exit",
    rows,
    cols,
    values: rows.map((leverage) =>
      cols.map((exit) => {
        try {
          return 100 * buyout({ ...x, leverage, exit }).irr;
        } catch {
          return null;
        }
      }),
    ),
  };
}
