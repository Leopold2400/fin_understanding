import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { number, type Report, type Sheet } from "./reports";
import type { Grid } from "../finance/models";

export function Chart({
  chart,
  currency,
}: {
  chart: Report["chart"];
  currency: string;
}) {
  const { labels, series, waterfall } = chart;
  const [focus, select] = useState(labels.length - 1);
  const values = series[0].data;
  const cumulative = values.map((v, i) =>
    i === values.length - 1
      ? v
      : values.slice(0, i + 1).reduce((a, b) => a + b, 0),
  );
  const data = waterfall ? cumulative : series.flatMap((s) => s.data);
  const max = Math.max(0, ...data),
    min = Math.min(0, ...data);
  const unit = 10 ** Math.floor(Math.log10((max - min || 1) / 4));
  const gap = Math.ceil((max - min || 1) / 4 / unit) * unit;
  const top = Math.max(1, Math.ceil(max / gap)) * gap,
    bottom = Math.floor(min / gap) * gap;
  const y = (value: number) => (100 * (top - value)) / (top - bottom);
  const colour = (i: number, j: number) =>
    waterfall && i !== 0 && i !== labels.length - 1
      ? values[i] >= 0
        ? "gain"
        : "loss"
      : j === 1 || waterfall
        ? "primary"
        : "compare";
  const legend = waterfall
    ? ["Balance", "Inflow", "Outflow"]
    : series.map((s) => s.name);
  return (
    <section className="card plot padded">
      <div className="line">
        <h2>{chart.title}</h2>
        <small>{currency}m</small>
      </div>
      <div className="plotLegend">
        {legend.map((name, j) => (
          <span key={name}>
            <i
              className={
                waterfall ? ["primary", "gain", "loss"][j] : colour(0, j)
              }
            />
            {name}
          </span>
        ))}
      </div>
      <div className="plotArea">
        {Array.from(
          { length: Math.round((top - bottom) / gap) + 1 },
          (_, i) => {
            const n = top - i * gap;
            return (
              <div
                className={"tick " + (Math.abs(n) < 1e-8 ? "zero" : "")}
                key={i}
                style={{ top: y(n) + "%" }}
              >
                <span>
                  {new Intl.NumberFormat("en-GB", {
                    notation: "compact",
                    maximumFractionDigits: 2,
                  }).format(Math.abs(n) < 1e-8 ? 0 : n)}
                </span>
              </div>
            );
          },
        )}
        {labels.map((label, i) => {
          const start =
            waterfall && i > 0 && i < labels.length - 1 ? cumulative[i - 1] : 0;
          return (
            <button
              key={i}
              className={"period " + (i === focus ? "selected" : "")}
              onMouseEnter={() => select(i)}
              onClick={() => select(i)}
              onFocus={() => select(i)}
              aria-pressed={i === focus}
              aria-label={
                label +
                " " +
                series
                  .map((s) => s.name + " " + number(s.data[i]) + " million")
                  .join(", ")
              }
            >
              {series.map((s, j) => {
                const end = start + s.data[i];
                return (
                  <span
                    key={j}
                    className={"column " + colour(i, j)}
                    style={{
                      top: y(Math.max(end, start)) + "%",
                      height: Math.abs(y(end) - y(start)) + "%",
                    }}
                  />
                );
              })}
              {waterfall && i < labels.length - 1 && (
                <i
                  className="connector"
                  style={{ top: y(cumulative[i]) + "%" }}
                />
              )}
              <span className="periodName">{label}</span>
            </button>
          );
        })}
      </div>
      <div className="tooltipLab" aria-live="polite">
        <strong>{labels[focus]}</strong>
        {series.map((s) => (
          <span key={s.name}>
            {!waterfall ? s.name + " " : ""}
            <strong>
              {currency}
              {number(s.data[focus])}m
            </strong>
          </span>
        ))}
      </div>
    </section>
  );
}

export function Matrix({ grid, currency }: { grid: Grid; currency: string }) {
  const [point, set] = useState([2, 2]);
  const [i, j] = point;
  const dcf = grid.axis.startsWith("WACC");
  const base = grid.values[2][2]!;
  const cell = grid.values[i][j];
  const diff = (cell ?? base) - base;
  const read = (n: number) => number(n) + (dcf ? "%" : "×");
  const label = dcf ? "Enterprise value" : "Sponsor IRR";
  const value = (n: number) =>
    dcf ? currency + number(n) + "m" : number(n) + "%";
  return (
    <section className="card matrix">
      <div className="head">
        <h2>{label} sensitivity</h2>
        <p>
          {dcf
            ? "Rows vary WACC. Columns vary perpetual growth. Forecast cash flows stay fixed."
            : "Rows vary initial debt / EBITDA. Columns vary the exit multiple. Each cell rebuilds the financing and debt schedule."}
        </p>
      </div>
      <div className="scroller">
        <table>
          <thead>
            <tr>
              <th scope="col">{grid.axis}</th>
              {grid.cols.map((n) => (
                <th key={n} scope="col">
                  {read(n)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.rows.map((n, r) => (
              <tr key={r}>
                <th scope="row">{read(n)}</th>
                {grid.values[r].map((v, c) => (
                  <td key={c}>
                    <button
                      onClick={() => set([r, c])}
                      onFocus={() => set([r, c])}
                      onMouseEnter={() => set([r, c])}
                      aria-pressed={i === r && j === c}
                      aria-label={
                        read(n) +
                        " by " +
                        read(grid.cols[c]) +
                        ", " +
                        (v === null ? "Not viable" : value(v))
                      }
                      className={
                        (r === 2 && c === 2 ? "centre " : "") +
                        (v === null
                          ? ""
                          : v > base + 0.000001
                            ? "higher"
                            : v < base - 0.000001
                              ? "lower"
                              : "")
                      }
                    >
                      {v === null ? "—" : number(v) + (dcf ? "" : "%")}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="matrixRead" aria-live="polite">
        <strong>
          {read(grid.rows[i])} / {read(grid.cols[j])}
        </strong>
        {cell === null ? (
          "Outside allowed assumptions or financing capacity"
        ) : (
          <>
            <strong>{value(cell)}</strong>
            {Math.abs(diff) < 1e-6 ? (
              "Matches current model"
            ) : (
              <span className={diff > 0 ? "positive" : "negative"}>
                {diff > 0 ? (
                  <ArrowUpRight size={16} />
                ) : (
                  <ArrowDownRight size={16} />
                )}
                {number(Math.abs(diff))}
                {dcf ? "m" : " pp"} {diff > 0 ? "above" : "below"} current model
              </span>
            )}
          </>
        )}
      </div>
      <small className="gridNote">
        The centre cell is your current model. Select another cell to compare.
        Dashes indicate invalid scenarios.
      </small>
    </section>
  );
}

export function Schedule({
  sheet,
  currency,
}: {
  sheet: Sheet;
  currency: string;
}) {
  return (
    <section className="card schedule">
      <div className="head">
        <h2>{sheet.title}</h2>
      </div>
      <div
        className="scroller"
        role="region"
        aria-label={sheet.title}
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th scope="col">
                {sheet.title === "Cost of capital"
                  ? "Component"
                  : currency + "m unless stated"}
              </th>
              {sheet.columns.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sheet.rows.map(([title, values, kind]) => (
              <tr key={title} className={kind === "total" ? "subtotal" : ""}>
                <th scope="row">{title}</th>
                {values.map((v, i) => (
                  <td key={i} className={v < -0.004999 ? "negative" : ""}>
                    {v < -0.004999 ? "(" + number(-v) + ")" : number(v)}
                    {kind === "%" || kind === "×" ? kind : ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="sheetNote">{sheet.note}</p>
    </section>
  );
}
