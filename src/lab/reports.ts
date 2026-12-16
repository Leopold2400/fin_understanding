import {
  statements,
  valuation,
  buyout,
  opening,
  dcfGrid,
  lboGrid,
  defaults,
  type Inputs,
  type Grid,
  type Model,
} from "../finance/models";

export const number = (n: number, digits = 2) =>
  Number(n.toFixed(digits)).toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
const exact = (n: number) => String(Number(n.toFixed(7)));
type Row = [string, number[], ("total" | "%" | "×")?];
export type Sheet = {
  title: string;
  columns: string[];
  rows: Row[];
  note: string;
};
type Step = {
  title: string;
  question: string;
  hint: string;
  answer: number;
  why: string;
  unit?: string;
};
type Chart = {
  title: string;
  labels: string[];
  series: { name: string; data: number[] }[];
  waterfall?: boolean;
};
export type Report = {
  metrics: [string, number, string?][];
  chart: Chart;
  sheets: Sheet[];
  explanation: string;
  insight: string;
  check: string;
  warning?: string;
  grid?: Grid;
  steps: Step[];
  judgement: { question: string; choices: [string, string][]; answer: number };
};
const years = ["Y1", "Y2", "Y3", "Y4", "Y5"];
function statementReport(x: Inputs<"statements">): Report {
  const s = statements(x),
    b = opening;
  const end = [
    s.cash,
    s.ar,
    s.stock,
    s.ppe,
    s.assets,
    s.ap,
    s.debt,
    s.capital,
    s.retained,
    s.claims,
  ];
  const begin = [
    b.cash,
    b.ar,
    b.stock,
    b.ppe,
    100,
    b.ap,
    b.debt,
    b.capital,
    b.retained,
    100,
  ];
  const change = (end: number, start: number) => end - start;
  const balance: Row[] = [
    "Cash",
    "Trade receivables",
    "Inventory",
    "Net PP&E",
    "Total assets",
    "Trade payables",
    "Borrowings",
    "Share capital",
    "Retained earnings",
    "Liabilities + equity",
  ].map((name, i) => [
    name,
    [begin[i], end[i] - begin[i], end[i]],
    i === 4 || i === 9 ? "total" : undefined,
  ]);
  const wc = s.ar - b.ar + (s.stock - b.stock) - (s.ap - b.ap);
  return {
    metrics: [
      ["Net profit", s.profit],
      ["Operating cash", s.cfo],
      ["Closing cash", s.cash],
    ],
    chart: {
      title: "Cash bridge",
      labels: ["Opening", "Operations", "Investing", "Financing", "Closing"],
      series: [{ name: "Cash", data: [b.cash, s.cfo, s.cfi, s.cff, s.cash] }],
      waterfall: true,
    },
    check: "Balance sheet and cash flow reconcile",
    insight: `Working capital ${wc > 0 ? "absorbed" : wc < 0 ? "released" : "had no net effect on"} ${wc === 0 ? "cash" : number(Math.abs(wc)) + "m of cash"}. Depreciation reduced profit by its pre-tax charge of ${number(x.depreciation)}m and is added back in operating cash flow.`,
    explanation:
      "One trading year. Sales and stock purchases are on credit. Receipts and supplier payments can include opening balances. Operating expenses, interest and current taxes settle in cash. Interest is operating, based on opening debt. New debt, repayments and dividends occur at year-end. Capex is paid in cash. Depreciation includes any charge on additions. No deferred tax, loss refunds, VAT, disposals or equity issues.",
    warning:
      s.retained < 0
        ? "Retained earnings are negative. Check losses and whether dividends could legally be paid. This model does not certify distributable reserves."
        : s.cfo < 0
          ? "The business consumes operating cash. Check receivables and inventory before assuming additional debt is sustainable."
          : undefined,
    sheets: [
      {
        title: "Income statement",
        columns: ["Full year"],
        rows: [
          ["Revenue", [x.sales]],
          ["Cost of sales", [-x.cogs]],
          ["Gross profit", [s.gross], "total"],
          ["Cash operating costs", [-x.opex]],
          ["EBITDA", [s.ebitda], "total"],
          ["Depreciation", [-x.depreciation]],
          ["Operating profit (EBIT)", [s.ebit], "total"],
          ["Interest", [-s.interest]],
          ["Pre-tax profit", [s.pbt]],
          ["Current tax", [-s.tax]],
          ["Net profit", [s.profit], "total"],
        ],
        note: "Tax = positive pre-tax profit × tax rate. Net profit increases retained earnings before dividends.",
      },
      {
        title: "Cash flow statement",
        columns: ["Full year"],
        rows: [
          ["Net profit", [s.profit]],
          ["Add back depreciation", [x.depreciation]],
          ["− Increase in receivables", [b.ar - s.ar]],
          ["− Increase in inventory", [b.stock - s.stock]],
          ["+ Increase in payables", [s.ap - b.ap]],
          ["Operating cash flow", [s.cfo], "total"],
          ["Investing cash flow · capex", [s.cfi], "total"],
          ["New borrowing", [x.raised]],
          ["Principal repaid", [-x.repayment]],
          ["Dividends", [-x.dividend]],
          ["Financing cash flow", [s.cff], "total"],
          ["Change in cash", [change(s.cash, b.cash)], "total"],
          ["Opening cash", [b.cash]],
          ["Closing cash", [s.cash], "total"],
        ],
        note: `Direct check = receipts − supplier payments − operating costs − interest − tax = ${number(s.direct)}m.`,
      },
      {
        title: "Balance sheet",
        columns: ["Opening", "Movement", "Closing"],
        rows: [
          ...balance,
          ["Assets less claims", [0, 0, s.assets - s.claims], "total"],
        ],
        note: "Equipment closes at opening net book value plus capex less depreciation. Receivables, inventory and payables reflect unsettled balances.",
      },
    ],
    steps: [
      {
        title: "Recognise profit",
        question: `Sales are ${x.sales}, cost of sales ${x.cogs}, operating costs ${x.opex} and depreciation ${x.depreciation}. What is EBIT?`,
        hint: "Deduct the costs of trading and depreciation from sales. Exclude interest.",
        answer: s.ebit,
        why: `${x.sales} − ${x.cogs} − ${x.opex} − ${x.depreciation} = ${number(s.ebit)}. Customer receipts do not determine revenue.`,
      },
      {
        title: "Calculate net profit",
        question: `EBIT is ${exact(s.ebit)}. Opening debt is 30 at ${x.rate}%. Tax positive pre-tax profit at ${x.tax}%. Find net profit.`,
        hint: "Subtract interest first. If pre-tax income is negative, use zero current tax.",
        answer: s.profit,
        why: `Interest is ${number(s.interest)}. After deducting ${number(s.tax)} of tax from ${number(s.pbt)} of pre-tax profit, net profit is ${number(s.profit)}.`,
      },
      {
        title: "Reconcile operating cash",
        question: `Net profit is ${exact(s.profit)} and depreciation is ${x.depreciation}. Signed increases in receivables, inventory and payables are ${exact(s.ar - b.ar)}, ${exact(s.stock - b.stock)} and ${exact(s.ap - b.ap)} respectively. Find operating cash flow.`,
        answer: s.cfo,
        hint: "Add non-cash expenses, subtract increases in operating assets and add increases in operating liabilities.",
        why: `Net working capital changed by ${number(wc)}. Net profit + depreciation − change in working capital = ${number(s.cfo)}.`,
      },
      {
        title: "Close the balance sheet",
        question: `Opening cash is 20 and operating cash is ${exact(s.cfo)}. Capex is ${x.investment}, new loans ${x.raised}, principal repaid ${x.repayment} and dividends ${x.dividend}. Find closing cash.`,
        answer: s.cash,
        hint: "Add signed investing and financing flows to opening cash and operating cash.",
        why: `Investing cash flow is ${number(s.cfi)} and financing cash flow is ${number(s.cff)}. Cash closes at ${number(s.cash)}. Assets and total claims both equal ${number(s.assets)}.`,
      },
    ],
    judgement: {
      question:
        "A customer pays an outstanding invoice one month earlier, bringing the receipt into this reporting year. What changes this year if nothing else changes?",
      answer: 1,
      choices: [
        [
          "Profit and cash rise together",
          "Revenue was recognised when earned. Collecting the balance cannot create it a second time.",
        ],
        [
          "Operating cash rises and receivables fall",
          "Cash replaces receivables. The earlier settlement increases operating cash without increasing profit.",
        ],
        [
          "The receipt increases financing cash flow",
          "Customer receipts settle trade balances. They belong in operations.",
        ],
      ],
    },
  };
}
type Forecast =
  ReturnType<typeof valuation>["rows"] | ReturnType<typeof buyout>["rows"];
function operatingRows(rows: Forecast): Row[] {
  return [
    ["Revenue", rows.map((r) => r.sales)],
    ["EBITDA margin", rows.map((r) => r.margin), "%"],
    ["EBITDA", rows.map((r) => r.ebitda), "total"],
    ["D&A", rows.map((r) => -r.da)],
    ["EBIT", rows.map((r) => r.ebit), "total"],
  ];
}
const forecastNote =
  "Sales compound annually. EBITDA margin moves by the specified percentage points each year. D&A and capex are shares of sales. Operating working capital equals the NWC ratio times sales, including in the base year. Tax losses create no immediate refund or carryforward.";
function valuationReport(x: Inputs<"valuation">): Report {
  const v = valuation(x),
    r = v.rows[0],
    last = v.rows[4],
    w = v.discount * 100;
  const base = valuation(defaults("valuation"));
  return {
    metrics: [
      ["WACC", w, "%"],
      ["Enterprise value", v.ev],
      ["Equity value", v.sharesValue],
    ],
    chart: {
      title: "Free cash flow forecast",
      labels: years,
      series: [
        { name: "Original case", data: base.flows },
        { name: "Your FCFF", data: v.flows },
      ],
    },
    insight: `The discounted terminal value is ${number(v.pvTerminal)}m${v.ev > 0 ? ", or " + number((100 * v.pvTerminal) / v.ev, 1) + "% of enterprise value" : ""}. A smaller gap between WACC and long-run growth increases the valuation’s sensitivity to both rates.`,
    check: "Forecast and terminal value reconcile",
    warning:
      v.sharesValue < 0
        ? "The model implies a deficit after debt. The signed equity bridge is shown for analysis. It is not a negative market price for limited-liability shares."
        : w - x.perpetuity < 1
          ? "The WACC spread is below one percentage point. Small changes in growth or risk can dominate this valuation."
          : undefined,
    explanation:
      forecastNote +
      " Discount at the end of each year using constant market-value weights and deductible interest. Year 6 FCFF grows from year 5 at the perpetual rate. This assumes reinvestment supports stable growth. Only debt and excess cash enter the bridge.",
    grid: dcfGrid(x),
    sheets: [
      {
        title: "Operating forecast",
        columns: years,
        rows: [
          ...operatingRows(v.rows),
          ["Unlevered tax", v.rows.map((r) => -r.tax)],
          ["Add back D&A", v.rows.map((r) => r.da)],
          ["Capital expenditure", v.rows.map((r) => -r.capex)],
          ["− Change in operating NWC", v.rows.map((r) => -r.nwc)],
          ["FCFF", v.flows, "total"],
          ["Discounted FCFF", v.rows.map((r) => r.discounted), "total"],
        ],
        note: "FCFF = EBIT − cash tax on operating profit + D&A − capex − change in operating NWC. Divide by (1 + WACC) raised to the year number.",
      },
      {
        title: "Cost of capital",
        columns: ["Rate"],
        rows: [
          ["Cost of equity · CAPM", [100 * v.cost], "%"],
          ["After-tax debt cost", [x.rate * (1 - x.tax / 100)], "%"],
          ["WACC", [w], "%"],
        ],
        note: "CAPM = risk-free rate + beta × equity risk premium. WACC weights equity and after-tax debt costs using target capital weights.",
      },
      {
        title: "Enterprise to equity value",
        columns: ["Value"],
        rows: [
          ["Year 6 FCFF", [last.flow * (1 + x.perpetuity / 100)]],
          ["Terminal value at year 5", [v.continuation]],
          ["PV of terminal value", [v.pvTerminal]],
          ["PV of explicit cash flows", [v.explicit]],
          ["Enterprise value", [v.ev], "total"],
          ["Less debt", [-x.debt]],
          ["Add excess cash", [x.cash]],
          ["Equity value", [v.sharesValue], "total"],
          ["Diluted shares (millions)", [x.shares]],
          ["Implied value per share (units)", [v.price], "total"],
        ],
        note: "Continuing value = year 6 FCFF ÷ (WACC − perpetual growth). Discount back five years. Divide equity value by diluted shares for the per-share result.",
      },
    ],
    steps: [
      {
        title: "Estimate the cost of equity",
        question: `Using CAPM, what return do shareholders require if the risk-free rate is ${x.riskFree}%, beta is ${x.beta} and the equity premium is ${x.premium}%?`,
        unit: "%",
        answer: v.cost * 100,
        hint: "Scale only the market risk premium by beta.",
        why: `${x.riskFree}% + ${x.beta} × ${x.premium}% = ${number(v.cost * 100)}%. This compensates shareholders for systematic risk.`,
      },
      {
        title: "Build WACC",
        question: `Equity costs ${exact(v.cost * 100)}%, debt costs ${x.rate}% before tax and debt represents ${x.weight}% of capital. With deductible interest and tax of ${x.tax}%, calculate WACC.`,
        unit: "%",
        answer: w,
        hint: "Weight equity by the remaining capital share. Multiply debt cost by one minus tax before weighting.",
        why: `The after-tax cost of debt is ${number(x.rate * (1 - x.tax / 100))}%. Combining both required returns gives ${number(w)}%.`,
      },
      {
        title: "Forecast operating cash",
        question: `Year 1 EBIT is ${exact(r.ebit)}, D&A ${exact(r.da)}, capex ${exact(r.capex)} and the signed NWC increase ${exact(r.nwc)}. Apply ${x.tax}% tax to positive EBIT only. Find FCFF.`,
        answer: r.flow,
        hint: "Deduct unlevered tax, add D&A and subtract both reinvestment items.",
        why: `Tax on EBIT is ${number(r.tax)}. The remaining operating cash flow after reinvestment is ${number(r.flow)}. Do not deduct interest here.`,
      },
      {
        title: "Estimate continuing value",
        question: `Year 5 FCFF is ${exact(last.flow)}, long-run growth is ${x.perpetuity}% and WACC is ${exact(w)}%. Find terminal value at the end of year 5.`,
        answer: v.continuation,
        hint: "Grow the cash flow once and divide by the discount rate less growth. Enter rates as decimals in the calculation.",
        why: `The first continuing cash flow is ${number(last.flow * (1 + x.perpetuity / 100))}. Divide by the ${exact(w - x.perpetuity)} percentage point spread to get ${number(v.continuation)}.`,
      },
      {
        title: "Value operations today",
        question: `Discounted explicit flows total ${exact(v.explicit)}. Terminal value at year 5 is ${exact(v.continuation)}. With WACC of ${exact(w)}%, what is enterprise value today?`,
        answer: v.ev,
        hint: "Discount the terminal value five periods and add the explicit present value once.",
        why: `PV of terminal value is ${number(v.pvTerminal)}. Adding ${number(v.explicit)} gives ${number(v.ev)} for all capital providers.`,
      },
      {
        title: "Bridge to shareholders",
        question: `Enterprise value is ${exact(v.ev)}, debt ${x.debt} and excess cash ${x.cash}. Find the signed equity value before any limited-liability floor.`,
        answer: v.sharesValue,
        hint: "Remove the lender claim and add the non-operating asset.",
        why: `EV − debt + excess cash = ${number(v.sharesValue)}. The implied amount per diluted share is ${number(v.price)}.`,
      },
    ],
    judgement: {
      question:
        "A reviewer adds an interest deduction to forecast FCFF but keeps the same after-tax WACC. Which response fits this model?",
      answer: 2,
      choices: [
        [
          "Leave the deduction in place",
          "FCFF is cash available before financing. Deducting interest changes the cash flow being valued.",
        ],
        [
          "Discount that stream at the cost of debt",
          "The cost of debt prices lender risk alone. The stream still contains equity cash flows.",
        ],
        [
          "Remove the interest deduction",
          "WACC already incorporates financing and the tax shield. Unlevered cash flows match that discount rate.",
        ],
      ],
    },
  };
}
function buyoutReport(x: Inputs<"buyout">): Report {
  const b = buyout(x),
    r = b.rows[0],
    last = b.rows[4];
  const operating = (last.ebitda - b.initialEbitda) * x.entry;
  const multiple = last.ebitda * (x.exit - x.entry);
  const deleveraging = b.initialDebt - b.debt + b.cash;
  return {
    metrics: [
      ["Sponsor equity", b.sponsor],
      ["Exit MOIC", b.moic, "×"],
      ["Sponsor IRR", 100 * b.irr, "%"],
    ],
    chart: {
      title: "Debt and operating performance",
      labels: ["Entry", ...years],
      series: [
        { name: "Debt", data: [b.initialDebt, ...b.rows.map((r) => r.debt)] },
        {
          name: "EBITDA",
          data: [b.initialEbitda, ...b.rows.map((r) => r.ebitda)],
        },
      ],
    },
    check: "Sources match uses and debt rolls forward",
    warning:
      b.residual <= 0
        ? "The exit proceeds do not cover outstanding debt. Sponsor proceeds are floored at zero."
        : b.rows.some((r) => r.available < 0)
          ? "The company uses retained cash to fund a shortfall. Check the debt schedule for negative cash generation."
          : undefined,
    insight: `At the entry multiple, EBITDA changes contribute ${number(operating)}m to the change in value. Repricing at exit contributes ${number(multiple)}m. Net debt reduction adds ${number(deleveraging)}m before fees of ${number(b.fees)}m.`,
    explanation:
      forecastNote +
      " Cash-free, debt-free acquisition. Fees are paid at close with no tax relief. Interest accrues on opening principal and is deductible. A year-end sweep repays debt from positive cash after interest. Retained cash earns no interest and covers later deficits. No mandatory amortisation, refinancing, interim distributions, exit taxes or exit fees. Exit follows the year 5 sweep.",
    grid: lboGrid(x),
    sheets: [
      {
        title: "Sources and uses",
        columns: ["Uses", "Sources"],
        rows: [
          ["Enterprise purchase price", [b.entryEV, 0]],
          ["Transaction fees", [b.fees, 0]],
          ["New debt", [0, b.initialDebt]],
          ["Sponsor equity", [0, b.sponsor]],
          ["Total", [b.uses, b.sponsor + b.initialDebt], "total"],
        ],
        note: "Purchase price = entry multiple × base EBITDA. The sponsor funds the gap between total uses and initial debt.",
      },
      {
        title: "Operating forecast",
        columns: years,
        rows: [
          ...operatingRows(b.rows),
          ["Interest", b.rows.map((r) => -r.interest)],
          ["Cash tax", b.rows.map((r) => -r.tax)],
          ["Add back D&A", b.rows.map((r) => r.da)],
          ["Capital expenditure", b.rows.map((r) => -r.capex)],
          ["− Change in operating NWC", b.rows.map((r) => -r.nwc)],
          ["Cash before principal", b.rows.map((r) => r.available), "total"],
        ],
        note: "Interest lowers taxable earnings. Tax is charged only on positive earnings after interest.",
      },
      {
        title: "Debt schedule",
        columns: years,
        rows: [
          ["Opening debt", b.rows.map((r) => r.openingDebt)],
          ["Interest expense (memo)", b.rows.map((r) => r.interest)],
          ["Cash before principal", b.rows.map((r) => r.available)],
          ["Principal repayment", b.rows.map((r) => -r.repaid)],
          ["Closing debt", b.rows.map((r) => r.debt), "total"],
          ["Accumulated cash", b.rows.map((r) => r.cash)],
          ["Closing net debt", b.rows.map((r) => r.debt - r.cash), "total"],
        ],
        note: "Repayment = smaller of outstanding debt and the sweep share of positive cash generation. Interest is already deducted in the operating forecast.",
      },
      {
        title: "Exit and sponsor returns",
        columns: ["Year 5"],
        rows: [
          ["Exit EV", [b.exitEV]],
          ["Less debt", [-b.debt]],
          ["Add cash", [b.cash]],
          ["Sponsor proceeds", [b.proceeds], "total"],
          ["Invested equity", [b.sponsor]],
          ["MOIC", [b.moic], "×"],
          ["Annual IRR", [100 * b.irr], "%"],
        ],
        note: "Sponsor proceeds = max(0, exit EV − debt + cash). MOIC = proceeds ÷ investment. IRR = MOIC to the power 1/5, less one.",
      },
    ],
    steps: [
      {
        title: "Fund the acquisition",
        question: `Base EBITDA is ${exact(b.initialEbitda)}. Pay ${x.entry}× EBITDA, borrow ${x.leverage}× EBITDA and pay fees of ${x.fees}% of purchase EV. What sponsor equity is needed?`,
        hint: "Apply both multiples to the same EBITDA. Add fees to uses, then deduct debt funding.",
        answer: b.sponsor,
        why: `EV of ${number(b.entryEV)} plus fees of ${number(b.fees)} less debt of ${number(b.initialDebt)} leaves ${number(b.sponsor)} to fund.`,
      },
      {
        title: "Price the debt",
        question: `Opening debt is ${exact(b.initialDebt)} and the annual rate is ${x.rate}%. How much interest is paid in year 1 as a positive expense?`,
        answer: r.interest,
        hint: "The principal sweep happens at year-end.",
        why: `Opening principal × the loan rate = ${number(r.interest)}. Repayment affects interest next year.`,
      },
      {
        title: "Apply the cash sweep",
        question: `Opening debt is ${exact(b.initialDebt)}. Cash after interest is ${exact(r.available)}. Sweep ${x.sweep}% of positive cash. Find year 1 closing debt.`,
        answer: r.debt,
        hint: "Deduct the sweep but never repay more principal than is outstanding.",
        why: `Repay ${number(r.repaid)}. Remaining debt is ${number(r.debt)} and surplus cash is ${number(r.cash)}.`,
      },
      {
        title: "Calculate exit proceeds",
        question: `Year 5 EBITDA is ${exact(last.ebitda)}. Sell at ${x.exit}× EBITDA, repay ${exact(b.debt)} of debt and add ${exact(b.cash)} of cash. What goes to shareholders with limited liability?`,
        answer: b.proceeds,
        hint: "Calculate exit enterprise value, then deduct net debt. Proceeds cannot be negative.",
        why: `Exit EV of ${number(b.exitEV)} translates into sponsor proceeds of ${number(b.proceeds)} after net debt and the zero floor.`,
      },
      {
        title: "Measure invested capital returns",
        question: `The sponsor invested ${exact(b.sponsor)} and received ${exact(b.proceeds)}. No interim dividends. Find MOIC.`,
        answer: b.moic,
        unit: "×",
        hint: "Divide the entire distribution by the original equity cheque.",
        why: `The investment returned ${number(b.moic)} times the original capital, including the capital itself.`,
      },
      {
        title: "Annualise the return",
        question: `MOIC was ${exact(b.moic)}× over five years. No interim cash flows. Find annual IRR as a percentage.`,
        unit: "%",
        answer: 100 * b.irr,
        hint: "Take the fifth root, subtract one and multiply by 100.",
        why: `Compounding ${number(100 * b.irr)}% for five years approximately reproduces the exit multiple of invested capital.`,
      },
    ],
    judgement: {
      question:
        "The owner can sustainably reduce operating costs without changing revenue, investment, entry price or exit multiple. Why can this improve returns?",
      answer: 0,
      choices: [
        [
          "Higher EBITDA can increase both exit EV and cash for debt service",
          "A fixed exit multiple applies to a larger earnings base. Extra cash can also lower net debt. Verify that savings survive without harming sales.",
        ],
        [
          "It automatically raises the exit multiple",
          "The sale multiple is fixed in the scenario. Operating improvement changes earnings.",
        ],
        [
          "Only interest savings matter",
          "Higher operating earnings can raise the exit value even without any borrowings.",
        ],
      ],
    },
  };
}
export function report(model: Model, input: Record<string, number>): Report {
  switch (model) {
    case "statements":
      return statementReport(input as Inputs<"statements">);
    case "valuation":
      return valuationReport(input as Inputs<"valuation">);
    case "buyout":
      return buyoutReport(input as Inputs<"buyout">);
  }
}
