import { ArrowDown, ArrowUp } from "lucide-react";
import { drillFor, unpack, type Challenge } from "./content/drills";
import { random, shuffle, type Task } from "./progress";
import { find, money } from "./content/academy";

export function drillText(item: Task, value: string, showSolution = false) {
  const d = drillFor(item.drill!),
    question = d.build(item.n);
  const result = showSolution
    ? d.format === "Exhibit calculation"
      ? question.answers.map((v) => String(Number(Number(v).toFixed(2))))
      : question.answers
    : unpack(value);
  return result
    .map((a, i) =>
      question.labels && question.labels.length > 1
        ? question.labels[i] + " = " + a
        : a,
    )
    .join(d.format === "Sequence" ? " → " : " · ");
}
function Exhibit({ q, m }: { q: Challenge; m: (s: string) => string }) {
  if (q.table)
    return (
      <div className="scroller">
        <table className="drillTable">
          <thead>
            <tr>
              {q.table[0].map((v) => (
                <th key={v}>{m(v)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {q.table.slice(1).map(([v, ...r]) => (
              <tr key={v}>
                <th scope="row">{m(v)}</th>
                {r.map((text, i) => (
                  <td key={i}>{m(text)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  if (q.chart) {
    const { values, names, label } = q.chart;
    return (
      <div className="drillChart">
        <strong>{label}</strong>
        {names.map((name, i) => (
          <div key={name}>
            <span>{name}</span>
            <div>
              <i
                style={{ width: (100 * values[i]) / Math.max(...values) + "%" }}
              />
            </div>
            <span>{values[i].toFixed(2)}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
}
type Props = {
  item: Task;
  currency: string;
  value: string;
  set?: (value: string) => void;
  disabled?: boolean;
};
export function DrillView({ item, currency, value, set, disabled }: Props) {
  const drill = drillFor(item.drill!),
    q = drill.build(item.n),
    chosen = unpack(value);
  const m = (s: string) => money(s, find(item.id), currency);
  const ordered = shuffle(q.options ?? q.answers, random(item.n * 58789));
  if (!q.options && ordered.every((v, i) => v === q.answers[i]))
    ordered.push(ordered.shift()!);
  const list = chosen.length ? chosen : ordered;
  function send(a: string[]) {
    set?.(JSON.stringify(a));
  }
  function field(i: number, v: string) {
    const arr = q.answers.map((_, j) => chosen[j] ?? "");
    arr[i] = v;
    send(arr);
  }
  function move(i: number, j: number) {
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    send(next);
  }
  return (
    <>
      <small>{drill.format}</small>
      {set ? <h2>{m(q.question)}</h2> : <p>{m(q.question)}</p>}
      {q.context && <p>{m(q.context)}</p>}
      <Exhibit q={q} m={m} />
      {set &&
        (drill.format === "Sequence" ? (
          <div className="stack sequence">
            <small>
              Use the arrows to arrange the steps from first to last.
            </small>
            {list.map((text, i) => (
              <div key={text} className="inline">
                <span>{i + 1}.</span>
                <span className="grow">{text}</span>
                <button
                  type="button"
                  className="icon"
                  aria-label={"Move up " + text}
                  disabled={disabled || i === 0}
                  onClick={() => move(i, i - 1)}
                >
                  <ArrowUp size={17} />
                </button>
                <button
                  type="button"
                  className="icon"
                  aria-label={"Move down " + text}
                  disabled={disabled || i === list.length - 1}
                  onClick={() => move(i, i + 1)}
                >
                  <ArrowDown size={17} />
                </button>
              </div>
            ))}
          </div>
        ) : q.labels ? (
          <>
            {q.labels.map((label, i) => (
              <label key={label}>
                {m(label)}
                {drill.format === "Matching" ? (
                  <select
                    disabled={disabled}
                    value={chosen[i] ?? ""}
                    onChange={(e) => field(i, e.target.value)}
                  >
                    <option value="">Select a match</option>
                    {ordered.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    disabled={disabled}
                    value={chosen[i] ?? ""}
                    onChange={(e) => field(i, e.target.value)}
                    placeholder="Enter a number"
                  />
                )}
              </label>
            ))}
          </>
        ) : drill.format === "Multiple select" ? (
          <div className="picks">
            {ordered.map((v) => (
              <label key={v} className="option">
                <input
                  disabled={disabled}
                  type="checkbox"
                  checked={chosen.includes(v)}
                  onChange={() =>
                    send(
                      chosen.includes(v)
                        ? chosen.filter((a) => a !== v)
                        : [...chosen, v],
                    )
                  }
                />
                {m(v)}
              </label>
            ))}
          </div>
        ) : (
          (drill.format === "True or false" ? q.options! : ordered).map((v) => (
            <button
              key={v}
              type="button"
              className={"option " + (chosen.includes(v) ? "picked" : "")}
              aria-pressed={chosen.includes(v)}
              disabled={disabled}
              onClick={() => send([v])}
            >
              {m(v)}
            </button>
          ))
        ))}
    </>
  );
}
