import { Calculators } from "./Calculators";
import { useState, useMemo } from "react";
import {
  BookOpenCheck,
  Calculator,
  ChartColumnIncreasing,
  CircleCheck,
  CircleAlert,
  Landmark,
  Layers3,
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
  Info,
  FileSpreadsheet,
  ArrowRight,
} from "lucide-react";
import {
  models,
  fields,
  defaults,
  titles,
  type Model,
} from "../finance/models";
import { report, number, type Report } from "./reports";
import { Chart, Matrix, Schedule } from "./Charts";
import { Guide } from "./Guide";
import type { LabState } from "./state";
import "./lab.css";
const groups: Record<Model, [string, number][]> = {
  statements: [
    ["Trading transactions", 6],
    ["Assets and financing", 5],
    ["Interest and tax", 2],
  ],
  valuation: [
    ["Operating forecast", 4],
    ["Reinvestment and tax", 4],
    ["Cost of capital and growth", 6],
    ["Equity bridge", 3],
  ],
  buyout: [
    ["Deal terms", 6],
    ["Operating forecast", 4],
    ["Reinvestment and tax", 4],
  ],
};
const scenarios: Record<Model, Record<string, Record<string, string>>> = {
  statements: {
    "Late receipts": { collected: "85" },
    "Capital upgrade": { investment: "24", raised: "12", depreciation: "6" },
  },
  valuation: {
    Downside: { growth: "-2", expansion: "-0.5", premium: "6" },
    Upside: { growth: "9", expansion: "0.5" },
  },
  buyout: {
    Conservative: { leverage: "2.5", sweep: "80" },
    "High leverage": { leverage: "5.5", rate: "9" },
  },
};
const prompts = {
  statements:
    "Trace a year of trading through profit, cash and the balance sheet.",
  valuation: "Forecast five years of cash flows and value the business today.",
  buyout: "Structure a five-year acquisition and test the sponsor’s return.",
};
const icons = [FileSpreadsheet, ChartColumnIncreasing, Landmark];
function Assumptions({
  model,
  draft,
  update,
  currency,
}: {
  model: Model;
  draft: Record<string, string>;
  update: (d: Record<string, string>) => void;
  currency: string;
}) {
  const all = Object.entries(fields[model]);
  const choices = { "Base case": {}, ...scenarios[model] };
  const match = Object.entries(choices).find(([, v]) =>
    all.every(
      ([k, f]) =>
        (draft[k] ?? String(f.base)) ===
        ((v as Record<string, string>)[k] ?? String(f.base)),
    ),
  );
  let offset = 0;
  return (
    <section className="card assumptions">
      <div className="line">
        <h2>
          <SlidersHorizontal size={17} /> Inputs
        </h2>
        <button className="link" onClick={() => update({})}>
          <RotateCcw size={14} />
          Reset
        </button>
      </div>
      <select
        aria-label="Scenario"
        value={match?.[0] ?? ""}
        onChange={(e) =>
          update(choices[e.target.value as keyof typeof choices])
        }
      >
        {!match && (
          <option value="" disabled>
            Custom case
          </option>
        )}
        {Object.keys(choices).map((k) => (
          <option key={k}>{k}</option>
        ))}
      </select>
      {groups[model].map(([label, n], i) => {
        const entries = all.slice(offset, offset + n);
        offset += n;
        return (
          <details
            key={label}
            open={i === 0 || (model === "valuation" && i === 2)}
          >
            <summary>
              <span>{label}</span>
              <ChevronDown size={16} />
            </summary>
            {entries.map(([key, f]) => {
              const text = draft[key] ?? String(f.base);
              const error =
                text.trim() === "" ||
                !Number.isFinite(+text) ||
                +text < f.min ||
                +text > f.max;
              return (
                <label key={key}>
                  <span>{f.label}</span>
                  <span className="labInput">
                    <input
                      type="number"
                      step="any"
                      min={f.min}
                      max={f.max}
                      aria-label={f.label}
                      aria-invalid={error}
                      value={text}
                      onChange={(e) => {
                        if (e.target.value.length <= 32)
                          update({ ...draft, [key]: e.target.value });
                      }}
                    />
                    <span>{f.unit === "m" ? currency + "m" : f.unit}</span>
                  </span>
                </label>
              );
            })}
          </details>
        );
      })}
      <small>
        Changes save on this device. Choosing a preset replaces this model’s
        inputs.
      </small>
    </section>
  );
}
type Props = { state: LabState; save: (s: LabState) => void; currency: string };
export function Lab({ state, save, currency }: Props) {
  const model = state.selected;
  const [guided, guide] = useState(false);
  const [chartKey, refresh] = useState(0);
  const draft = state.drafts[model];
  const result = useMemo<{ data?: Report; error?: string }>(() => {
    const values: Record<string, number> = { ...defaults(model) };
    for (const [k, v] of Object.entries(draft ?? {}))
      values[k] = v.trim() === "" ? NaN : Number(v);
    try {
      return { data: report(model, values) };
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [model, draft]);
  const { data, error } = result;
  function update(d: Record<string, string>) {
    save({ ...state, drafts: { ...state.drafts, [model]: d } });
    refresh((k) => k + 1);
  }
  function mode(isGuide: boolean) {
    guide(isGuide);
    window.scrollTo(0, 0);
  }
  const best = state.best[model];
  if (guided && data)
    return (
      <Guide
        data={data}
        model={model}
        currency={currency}
        close={() => mode(false)}
        record={(score) =>
          save({
            ...state,
            best: { ...state.best, [model]: Math.max(best ?? 0, score) },
          })
        }
      />
    );
  return (
    <div className="lab stack">
      <div className="labTabs" role="group" aria-label="Select workbook">
        {models.map((m, i) => {
          const Icon = icons[i];
          return (
            <button
              key={m}
              aria-pressed={!state.calculator && model === m}
              onClick={() =>
                save({ ...state, selected: m, calculator: undefined })
              }
            >
              <Icon size={18} />
              {titles[m]}
            </button>
          );
        })}
        <button
          aria-pressed={!!state.calculator}
          onClick={() =>
            save({ ...state, calculator: state.calculator ?? "portfolio" })
          }
        >
          <Calculator size={18} />
          Calculators
        </button>
      </div>
      {state.calculator ? (
        <Calculators state={state} save={save} currency={currency} />
      ) : (
        <>
          <div className="labHeading line">
            <div>
              <h1>Alder Components</h1>
              <p>{prompts[model]}</p>
            </div>
            <div className="labActions">
              <button
                disabled={!data}
                className="btn"
                onClick={() => mode(true)}
              >
                <BookOpenCheck size={18} />
                Guided exercise
                <ArrowRight size={17} />
              </button>
              {best !== undefined && (
                <small>Personal best · {best}% unaided</small>
              )}
            </div>
          </div>
          <div className="labGrid" key={model}>
            <Assumptions
              model={model}
              draft={draft ?? {}}
              update={update}
              currency={currency}
            />
            <div className="labResults stack">
              {error && (
                <div className="card padded stack" role="alert">
                  <CircleAlert className="negative" />
                  <h2>Check your inputs</h2>
                  <p>{error}</p>
                  <button className="link" onClick={() => update({})}>
                    Restore base case
                  </button>
                </div>
              )}
              {data && (
                <>
                  <div className="metrics card">
                    {data.metrics.map(([label, value, unit]) => (
                      <div key={label}>
                        <small>{label}</small>
                        <strong className={value < 0 ? "negative" : ""}>
                          {unit ? "" : currency}
                          {number(value)}
                          {unit || "m"}
                        </strong>
                      </div>
                    ))}
                  </div>
                  <Chart chart={data.chart} currency={currency} />
                  <div className="card readout">
                    <strong className="positive">
                      <CircleCheck size={17} />
                      {data.check}
                    </strong>
                    <p>{data.insight}</p>
                    {data.warning && <p className="warning">{data.warning}</p>}
                  </div>
                </>
              )}
            </div>
          </div>
          {data && (
            <>
              <details className="card labNotes">
                <summary>
                  <Info size={17} />
                  Assumptions and conventions
                  <ChevronDown size={16} />
                </summary>
                <p>
                  {data.explanation} Figures are in {currency} millions unless
                  labelled. Parentheses indicate negative amounts. Inputs use
                  positive magnitudes for expenses. Calculations retain full
                  precision and display two decimals. The manufacturer and
                  figures are fictional. Each workbook is an independent case.
                </p>
              </details>
              {data.grid && (
                <Matrix
                  key={model + chartKey}
                  grid={data.grid}
                  currency={currency}
                />
              )}
              <h2 className="sheetTitle">
                <Layers3 size={20} />
                Financial schedules
              </h2>
              <div className={"sheets " + model}>
                {data.sheets.map((sheet) => (
                  <Schedule
                    key={sheet.title}
                    sheet={sheet}
                    currency={currency}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
