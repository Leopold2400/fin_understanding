function validate(...values: number[]) {
  if (!values.every(Number.isFinite)) throw new Error("Use finite inputs");
}
function rate(r: number) {
  validate(r);
  if (r < 0 || r > 1) throw new Error("Rate outside 0–100%");
}
export function depreciation(d: number, t: number) {
  validate(d);
  rate(t);
  if (d < 0) throw new Error("Use a positive expense");
  const profit = -d * (1 - t),
    cash = d * t;
  return { profit, cash, ppe: -d, equity: profit, operating: profit + d };
}
export function fcff(
  ebit: number,
  t: number,
  da: number,
  capex: number,
  increase: number,
) {
  validate(ebit, da, capex, increase);
  rate(t);
  return ebit * (1 - t) + da - capex - increase;
}
export function wacc(
  debtWeight: number,
  costEquity: number,
  costDebt: number,
  t: number,
) {
  [debtWeight, costEquity, costDebt, t].forEach(rate);
  return (1 - debtWeight) * costEquity + debtWeight * costDebt * (1 - t);
}
export function pv(future: number, r: number, n: number) {
  validate(future, r, n);
  if (r <= -1 || n < 0) throw new Error("Invalid discount parameters");
  return future / (1 + r) ** n;
}
export function terminal(last: number, r: number, g: number) {
  validate(last, r, g);
  if (r <= g || g <= -1 || last <= 0)
    throw new Error("Check sustainable growth and cash flow");
  return (last * (1 + g)) / (r - g);
}
export function dcf(flows: number[], r: number, g: number) {
  if (!flows.length) throw new Error("Forecast required");
  return (
    flows.reduce((v, f, i) => v + pv(f, r, i + 1), 0) +
    pv(terminal(flows.at(-1)!, r, g), r, flows.length)
  );
}
export function equity(ev: number, debt: number, excessCash: number) {
  validate(ev, debt, excessCash);
  return ev - debt + excessCash;
}
export function portfolioVariance(
  w: number,
  a: number,
  b: number,
  rho: number,
) {
  rate(w);
  validate(a, b, rho);
  if (Math.abs(rho) > 1 || Math.min(a, b) < 0)
    throw new Error("Invalid risk inputs");
  return Math.max(
    0,
    (w * a) ** 2 + ((1 - w) * b) ** 2 + 2 * w * (1 - w) * a * b * rho,
  );
}
export function bond(face: number, coupon: number, y: number, n: number) {
  rate(coupon);
  validate(face, n, y);
  if (face <= 0 || !Number.isInteger(n) || n < 1 || n > 100)
    throw new Error("Invalid terms");
  let price = pv(face, y, n);
  for (let i = 1; i <= n; i++) price += pv(face * coupon, y, i);
  return price;
}
export function sweep(opening: number, r: number, available: number) {
  validate(opening, available);
  rate(r);
  if (opening < 0 || available < opening * r)
    throw new Error("Check interest coverage");
  const interest = opening * r,
    repaid = Math.min(opening, available - interest);
  return {
    interest,
    repaid,
    closing: opening - repaid,
    surplus: available - interest - repaid,
  };
}
export function returns(entry: number, exit: number, years: number) {
  validate(entry, exit, years);
  if (entry <= 0 || exit < 0 || years <= 0)
    throw new Error("Invalid investment");
  const moic = exit / entry;
  return { moic, irr: moic ** (1 / years) - 1 };
}

// A single completed service sale with no expenses, tax, dividends or other activity.
export function serviceSale(sales: number, collected: number) {
  validate(sales, collected);
  if (sales < 0 || collected < 0 || collected > sales)
    throw new Error("Collections must be within the invoice amount");
  const receivables = sales - collected;
  return {
    income: sales,
    equity: sales,
    receivables,
    cash: collected,
    operating: sales - receivables,
  };
}
