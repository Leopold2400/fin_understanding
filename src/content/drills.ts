import { exhibitDrills } from "./exhibits";
import { applied } from "./applied";
export const formats = [
  "Multiple select",
  "True or false",
  "Sequence",
  "Matching",
  "Model completion",
  "Statement completion",
  "Exhibit interpretation",
  "Applied calculation",
  "Exhibit calculation",
  "Business judgement",
] as const;
export type Format = (typeof formats)[number];
export type Challenge = {
  context?: string;
  source?: string;
  group?: string;
  question: string;
  formula?: string;
  pitfall?: string;
  options?: string[];
  labels?: string[];
  answers: string[];
  explain: string;
  hint: string;
  table?: string[][];
  chart?: { label: string; values: number[]; names: string[] };
};
export type Drill = {
  group?: string;
  key: string;
  id: string;
  format: Format;
  build: (n: number) => Challenge;
};
const item = (
  key: string,
  id: string,
  format: Format,
  build: (n: number) => Challenge,
): Drill => ({ key, id, format, build });
export const drills: Drill[] = [
  ...exhibitDrills,
  ...applied,
  item("uses", "working", "Multiple select", () => ({
    question:
      "Which movements use operating cash relative to profit, all else equal? Select every applicable movement.",
    options: [
      "Trade receivables rise",
      "Trade payables rise",
      "Inventory rises",
      "A customer pays an outstanding invoice",
    ],
    answers: ["Trade receivables rise", "Inventory rises"],
    hint: "Identify which changes tie up cash in operating assets.",
    explain:
      "An increase in receivables defers collection and extra stock absorbs resources. Higher trade payables defer supplier payments. Collecting an invoice releases cash.",
  })),
  item("diversify", "variance", "Multiple select", () => ({
    question:
      "Consider two assets with positive weights and positive volatility. Which statements hold under the two-asset variance formula?",
    options: [
      "Lower correlation reduces variance",
      "Perfectly correlated assets always eliminate risk",
      "A portfolio can be less volatile than either asset",
      "Uncorrelated returns imply zero portfolio volatility",
    ],
    answers: [
      "Lower correlation reduces variance",
      "A portfolio can be less volatile than either asset",
    ],
    hint: "Think about two assets of equal volatility and opposite price movements.",
    explain:
      "Correlation enters with a positive coefficient. Perfect negative correlation can eliminate risk at a suitable weight. Zero correlation removes covariance but leaves both individual variance terms.",
  })),
  item("offerterms", "premium", "Multiple select", () => ({
    question:
      "Which findings reduce buyer NPV in an all-cash transaction with all other assumptions fixed?",
    options: [
      "Higher integration costs",
      "A lower premium to sellers",
      "Delaying positive synergies at a positive discount rate",
      "Earlier recurring savings",
    ],
    answers: [
      "Higher integration costs",
      "Delaying positive synergies at a positive discount rate",
    ],
    hint: "Compare present values against the cost of obtaining control.",
    explain:
      "A greater integration bill increases cash outflows and later benefits have less present value. A lower premium or earlier savings would improve buyer NPV.",
  })),
  item("perpgrowth", "terminal", "True or false", (n) => ({
    question: `A positive perpetuity that grows at ${n}% per year has a finite value at a ${n}% discount rate.`,
    options: ["True", "False"],
    answers: ["False"],
    hint: "Compare the growth and discount factors on successive payments.",
    explain:
      "At equal rates every discounted payment has the same positive value. Their infinite sum diverges.",
  })),
  item("putrisk", "options", "True or false", (n) => ({
    question: `Ignoring fees and financing, an investor who buys a put for £${n} and holds it through expiry can lose at most £${n} on the option itself.`,
    options: ["True", "False"],
    answers: ["True"],
    hint: "What is the lowest gross payoff available to a put holder?",
    explain:
      "A buyer can let the put expire without exercising. Its gross payoff never falls below zero and the maximum option loss is the premium paid.",
  })),
  item("bondmove", "bond", "True or false", (n) => ({
    question: `A conventional fixed-coupon bond yielding ${n}% today will be worth more if its yield immediately rises to ${n + 1}% with identical cash flows.`,
    options: ["True", "False"],
    answers: ["False"],
    hint: "Revisit the denominator of each discounted cash flow.",
    explain:
      "A higher required yield lowers the present value of every future positive cash flow.",
  })),
  item("timeline", "links", "Sequence", () => ({
    formula:
      "Closing receivables = opening receivables + credit sales − collections, assuming no other movements",
    pitfall:
      "Billing and cash collection are separate events. Neither creates additional revenue once the service has been recognised.",
    question:
      "A customer pays only after invoicing. The business invoices only after completing the service. Put these events in time order.",
    answers: [
      "Accept the order",
      "Complete the service",
      "Issue the invoice",
      "Collect the receivable",
    ],
    hint: "Follow the terms of this order. The service must be complete before billing.",
    explain:
      "The order comes before performance. Invoicing follows completion under the agreed terms. Collecting the amount settles the claim without creating a second sale.",
  })),
  item("valuechain", "terminal", "Sequence", () => ({
    question:
      "Starting with year 5 FCFF, order the operations to obtain the present value of the continuing business using the growing perpetuity method.",
    answers: [
      "Grow FCFF once to year 6",
      "Divide year 6 FCFF by WACC less growth",
      "Discount the resulting value back five years",
    ],
    hint: "First calculate the payment immediately after the forecast period.",
    explain:
      "Year 6 is the first continuing payment. The perpetuity formula gives value at the end of year 5. Discount that value five periods to today.",
  })),
  item("debtorder", "sweep", "Sequence", () => ({
    question:
      "Order the year-end sweep workflow with interest based on opening principal.",
    answers: [
      "Bring forward opening debt",
      "Calculate full-year interest",
      "Deduct interest from available cash",
      "Apply the principal sweep",
      "Carry closing debt into next year",
    ],
    hint: "Do not let this year’s repayment reduce interest due on the opening balance.",
    explain:
      "Calculate interest on the opening balance. Pay interest first and apply the eligible surplus to principal. The smaller closing balance affects next year’s interest.",
  })),
  item("risktypes", "operational", "Matching", () => ({
    formula:
      "Expected credit loss = probability of default × exposure × loss given default",
    pitfall:
      "A settlement delay can create a liquidity shortfall even if the asset retains its full market value.",
    question: "Match each incident to its primary exposure.",
    labels: [
      "Borrower defaults",
      "Payment file is duplicated",
      "Sale cannot settle before a margin call",
      "Interest rates move against a gilt holding",
    ],
    answers: [
      "Credit risk",
      "Operational risk",
      "Liquidity risk",
      "Market risk",
    ],
    hint: "Identify the immediate source of loss or funding difficulty.",
    explain:
      "Credit risk concerns repayment, operational risk covers process failures, liquidity risk concerns cash availability and market risk captures adverse price movements.",
  })),
  item("values", "bridge", "Matching", () => ({
    question:
      "Match each valuation measure to its definition in a simple debt and equity structure.",
    labels: ["Enterprise value", "Equity value", "Net debt"],
    answers: [
      "Value of operations",
      "Residual ordinary shareholder claim",
      "Debt less excess cash",
    ],
    hint: "Start with the business, then identify the claims against it.",
    explain:
      "Operating value includes both lender and equity claims. Deduct net debt from EV to find the residual for shareholders.",
  })),
  item("costs", "buy", "Matching", () => ({
    question:
      "Match each factory item to the cost concept that best explains it.",
    labels: [
      "Non-refundable study already completed",
      "Profit forgone from the best alternative order",
      "Contract cost that ends on outsourcing",
    ],
    answers: ["Sunk cost", "Opportunity cost", "Avoidable cost"],
    hint: "Ask what changes as a consequence of the decision.",
    explain:
      "Sunk costs cannot be recovered. An alternative use creates an opportunity cost. A future payment that disappears under an option is avoidable.",
  })),
  item("missingflow", "fcff", "Model completion", (n) => ({
    question:
      "Fill both missing lines of the forecast in £m. The business pays tax at 25%.",
    table: [
      ["Year 1", "£m"],
      ["EBIT", String(n * 4)],
      ["D&A", "5"],
      ["Capex", "7"],
      ["Increase in NWC", "2"],
    ],
    labels: ["After-tax operating profit", "FCFF"],
    answers: [String(n * 3), String(n * 3 - 4)],
    hint: "Tax EBIT, add back D&A, then deduct reinvestment.",
    explain: `After-tax operating profit = ${4 * n} × 75% = ${3 * n}. FCFF = ${3 * n} + 5 − 7 − 2 = ${3 * n - 4}.`,
  })),
  item("missingdebt", "sweep", "Model completion", (n) => ({
    question:
      "Complete the debt schedule in £m with a full year-end sweep. Report repayments as positive amounts.",
    table: [
      ["Loan", "Inputs"],
      ["Opening principal", "60"],
      ["Cash interest rate", "5%"],
      ["Cash before interest", String(n + 3)],
    ],
    labels: ["Interest expense", "Principal repayment", "Closing principal"],
    answers: ["3", String(n), String(60 - n)],
    hint: "Full-year interest uses opening debt. Sweep the remaining cash.",
    explain: `Interest = 60 × 5% = 3. After paying interest, ${n} is available for repayment. Closing debt is ${60 - n}.`,
  })),
  item("missingstatements", "taxshield", "Statement completion", (n) => ({
    question: `An additional £${4 * n}m of depreciation is fully deductible at 25% with immediate tax relief. Fill the signed changes in £m. Assume no other transactions.`,
    labels: [
      "Income statement · Net profit",
      "Cash flow · Operating cash",
      "Balance sheet · Net PP&E",
      "Balance sheet · Retained earnings",
    ],
    answers: [String(-3 * n), String(n), String(-4 * n), String(-3 * n)],
    hint: "Check that the two asset movements sum to the equity movement.",
    explain: `Net income falls ${3 * n}. Add back ${4 * n} to raise operating cash by ${n}. PP&E falls ${4 * n}. Total assets and equity both fall ${3 * n}.`,
  })),
  item("receipt", "links", "Statement completion", (n) => ({
    question: `The business collects £${n}m for a sale recognised in full last month. Enter the signed changes in £m for this month.`,
    labels: [
      "Income statement · Revenue",
      "Cash flow · Operating cash",
      "Balance sheet · Receivables",
      "Balance sheet · Total assets",
    ],
    answers: ["0", String(n), String(-n), "0"],
    hint: "The customer already owed the full amount at the start of the month.",
    explain: `The collection raises cash by ${n} and reduces receivables by ${n}. Revenue and total assets stay unchanged.`,
  })),
  item("margins", "margin", "Exhibit interpretation", (n) => {
    const options = ["North", "South", "West"];
    const mix = [
      [10, 25, 15],
      [15, 10, 25],
      [25, 15, 10],
    ][n % 3];
    const sales = [20 * n, 20 * (n + 1), 60 * n];
    const winner = options[mix.indexOf(25)];
    return {
      formula: "Operating margin = EBIT ÷ sales × 100%",
      pitfall:
        "Comparing earnings without adjusting for the scale of the divisions can reverse their ranking.",
      question: "Which division earns the highest operating margin?",
      table: [
        ["Division", "Sales (£m)", "EBIT (£m)"],
        ...options.map((name, i) => [
          name,
          String(sales[i]),
          String((sales[i] * mix[i]) / 100),
        ]),
      ],
      options,
      answers: [winner],
      hint: "Compare EBIT as a share of sales across the three divisions.",
      explain: `Divide EBIT by sales. North earns ${mix[0]}%, South earns ${mix[1]}% and West earns ${mix[2]}%. ${winner} has the highest margin. The largest absolute EBIT can reflect scale alone.`,
    };
  }),
  item("curvechart", "curve", "Exhibit interpretation", (n) => {
    const changes = [
      [25, 75, -30],
      [75, -30, 25],
      [25, -30, 75],
    ][n % 3];
    const options = ["Year 1 to 2", "Year 2 to 3", "Year 3 to 4"];
    const values = [n * 10];
    for (const change of changes) values.push(values.at(-1)! + change);
    const winner = options[changes.indexOf(75)];
    return {
      formula:
        "Change in basis points = (later yield in percentage points − earlier yield in percentage points) × 100",
      pitfall:
        "The highest yield level and the largest increase in yield can occur at different maturities.",
      question:
        "Which interval has the steepest rise in spot yield per year of additional maturity?",
      chart: {
        label: "Annual spot yield (%)",
        names: ["1 year", "2 years", "3 years", "4 years"],
        values: values.map((v) => v / 100),
      },
      options,
      answers: [winner],
      hint: "Compare consecutive changes in percentage points.",
      explain: `The changes in basis points are ${changes.map((v) => (v > 0 ? "+" + v : String(v))).join(", ")}. The biggest rise is 75 basis points (${winner}). The curve alone cannot establish the future policy path.`,
    };
  }),
];
const byKey = new Map(drills.map((d) => [d.key, d]));
export const drillFor = (key: string) => byKey.get(key)!;
export function unpack(value: string): string[] {
  try {
    const x = JSON.parse(value);
    return Array.isArray(x) && x.every((s) => typeof s === "string") ? x : [];
  } catch {
    return [];
  }
}
export const numeric = (d: Drill) =>
  d.format === "Exhibit calculation" ||
  d.format === "Applied calculation" ||
  d.format === "Model completion" ||
  d.format === "Statement completion";
export function isReady(key: string, n: number, value: string) {
  const d = drillFor(key),
    entries = unpack(value);
  if (d.format === "Multiple select") return entries.length > 0;
  return (
    entries.length === d.build(n).answers.length &&
    entries.every(
      (v) =>
        v.trim() !== "" &&
        (!numeric(d) ||
          (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v.trim()) &&
            Number.isFinite(+v))),
    )
  );
}
export function grade(key: string, n: number, value: string) {
  const d = drillFor(key),
    entries = unpack(value),
    correct = d.build(n).answers;
  if (!isReady(key, n, value) || entries.length !== correct.length)
    return false;
  if (d.format === "Multiple select")
    return correct.every((v) => entries.includes(v));
  return entries.every((v, i) =>
    numeric(d)
      ? Math.abs(+v - Number(correct[i])) <= 0.005000001
      : v === correct[i],
  );
}
