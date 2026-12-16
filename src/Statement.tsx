import { useState } from "react";
import { serviceSale } from "./finance/core";
import { fmt } from "./content/academy";

export function Statement({ currency }: { currency: string }) {
  const [percent, change] = useState(0);
  const r = serviceSale(10, percent / 10);
  const amount = (v: number) => currency + fmt(v) + "m";
  const rows: [string, number][] = [
    ["Net income", r.income],
    ["Operating cash flow", r.operating],
    ["Cash", r.cash],
    ["Trade receivables", r.receivables],
    ["Retained earnings", r.equity],
  ];
  return (
    <section className="statement stack">
      <h3>What if the customer pays sooner?</h3>
      <label>
        Invoice collected · {percent}%
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={percent}
          onChange={(e) => change(Number(e.target.value))}
        />
      </label>
      <div>
        {rows.map(([name, v], i) => (
          <div key={name}>
            {[0, 1, 2].includes(i) && (
              <small>
                {
                  ["Income statement", "Cash flow statement", "Balance sheet"][
                    i
                  ]
                }
              </small>
            )}
            <div className="line">
              <span>{name}</span>
              <div className="bar">
                <span style={{ width: v * 10 + "%" }} />
              </div>
              <strong>{amount(v)}</strong>
            </div>
          </div>
        ))}
      </div>
      <p aria-live="polite">
        Assets rise by {amount(r.cash)} in cash plus {amount(r.receivables)} in
        receivables. Equity rises by {amount(r.equity)}. Collection changes the
        asset mix while profit stays fixed.
      </p>
    </section>
  );
}
