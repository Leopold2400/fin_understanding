import { mistake } from "./learning/metrics";
import { reading } from "./content/bank";
import { drills, formats, drillFor, isReady } from "./content/drills";
import { DrillView, drillText } from "./DrillView";
import React, { useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  X,
  Compass,
  Lightbulb,
  NotebookPen,
  CircleCheck,
} from "lucide-react";
import { areas, levels, topics, find, money, fmt } from "./content/academy";
import {
  shuffle,
  task,
  due,
  options,
  seconds,
  type Profile,
  type Task,
  type Session,
  type Attempt,
} from "./progress";
import { Bar } from "./Bar";
export function Practice({
  planCard,
  p,
  launch,
  diagnose,
  openCases,
}: {
  planCard: React.ReactNode;
  p: Profile;
  launch: (mode: string, items: Task[]) => void;
  diagnose: () => void;
  openCases: () => void;
}) {
  const [a, area] = useState(-1),
    [l, level] = useState(-1),
    [type, format] = useState(0),
    [size, count] = useState(5);
  const list = topics.filter(
    (t) => (a < 0 || t.area === a) && (l < 0 || t.level === l),
  );
  const review = due(p);
  const eligible = drills.filter((d) => list.some((t) => t.id === d.id));
  const selected = eligible.filter((d) => d.format === formats[type - 3]);
  function begin() {
    if (type >= 3) {
      if (!selected.length) return;
      launch(
        "Practice",
        shuffle(selected)
          .slice(0, size)
          .map((d) => ({ ...task(d.id), drill: d.key })),
      );
      return;
    }
    const variants = shuffle(
      list.flatMap((t) =>
        type === 1
          ? [task(t.id)]
          : type === 2
            ? [task(t.id, true)]
            : [task(t.id, true), task(t.id)],
      ),
    );
    const items = (
      type === 0
        ? shuffle([
            ...variants,
            ...eligible.map((d) => ({ ...task(d.id), drill: d.key })),
          ])
        : variants
    ).slice(0, size);
    while (type !== 2 && items.length < size) {
      const id = shuffle(list)[0].id;
      let n = task(id).n;
      while (items.some((i) => i.n === n && i.id === id && !i.choice))
        n = (n % 20) + 2;
      items.push({ id, n, choice: false });
    }
    launch("Practice", items);
  }
  return (
    <>
      <h1>Build a practice session</h1>
      <div className="grid lower">
        <section className="card article stack">
          <label>
            Module
            <select
              value={a}
              onChange={(e) => {
                area(+e.target.value);
                if (type >= 3) format(0);
              }}
            >
              <option value="-1">All modules</option>
              {areas.map((v, i) => (
                <option value={i} key={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label>
            Difficulty
            <select
              value={l}
              onChange={(e) => {
                level(+e.target.value);
                if (type >= 3) format(0);
              }}
            >
              <option value="-1">All levels</option>
              {levels.map((v, i) => (
                <option value={i} key={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label>
            Format
            <select value={type} onChange={(e) => format(+e.target.value)}>
              {[
                "Mixed questions",
                "Calculations",
                "Financial intuition",
                ...formats,
              ].map((v, i) => (
                <option
                  value={i}
                  key={v}
                  disabled={i >= 3 && !eligible.some((d) => d.format === v)}
                >
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label>
            Session length
            <select value={size} onChange={(e) => count(+e.target.value)}>
              {[1, 5, 10].map((v) => (
                <option key={v} value={v}>
                  {v} {v === 1 ? "question" : "questions"}
                </option>
              ))}
            </select>
          </label>
          {type >= 3 && (
            <small>
              {selected.length} matching exercises. A session uses each once.
              Clear module and difficulty filters for more formats.
            </small>
          )}
          <button
            className="btn"
            disabled={type >= 3 && !selected.length}
            onClick={begin}
          >
            Start practice ·{" "}
            {type >= 3
              ? Math.min(selected.length, size)
              : type === 2
                ? Math.min(list.length, size)
                : size}
            <ArrowRight size={17} />
          </button>
        </section>
        <div className="stack">
          {planCard}
          <section className="card padded stack">
            <Compass />
            <h2>Skills diagnostic</h2>
            <p>
              Try 14 questions across all seven subjects. The second pass adapts
              to your first answers.
            </p>
            <button className="btn secondary" onClick={diagnose}>
              Take diagnostic
            </button>
          </section>
          <section className="card padded stack">
            <h2>Spaced review</h2>
            <p>
              {review.length
                ? review.length + " topics ready for another attempt."
                : "Nothing due yet. Missed questions appear here first."}
            </p>
            {review.length > 0 && (
              <button
                className="btn secondary"
                onClick={() =>
                  launch(
                    "Review",
                    review.map((a) => ({
                      id: a.id,
                      n: (a.n % 20) + 2,
                      choice: a.choice,
                      drill: a.drill,
                    })),
                  )
                }
              >
                Review now
              </button>
            )}
          </section>
          <section className="card padded stack">
            <h2>Consulting cases</h2>
            <p>
              Work through a client decision in seven stages, from the first
              hypothesis to a written recommendation.
            </p>
            <button className="btn secondary" onClick={openCases}>
              Explore cases
            </button>
          </section>
        </div>
      </div>
    </>
  );
}
const checks: Record<string, string> = {
  "Enterprise versus equity value":
    "Your number matches the value of the operations. To find the shareholders’ proceeds, deduct debt and add excess cash.",
  "Excess cash omitted":
    "Your figure matches enterprise value less debt. Excess cash also belongs to the shareholders in this example.",
  "Discount period":
    "Your figure matches one year of discounting. The payment is two years away, so divide by the annual growth factor twice.",
  "Terminal cash flow timing":
    "This matches a perpetuity starting with year 5 cash flow. At the end of year 5 the next payment is year 6 FCFF. Grow the final forecast once.",
  "Headline versus surprise":
    "This matches the announced increase. Subtract the move that markets had already priced in.",
  "Basis points":
    "Your answer matches the change in percentage points. Multiply it by 100 for basis points. A move from 3% to 3.25% is 25 bp.",
  "Interest tax shield":
    "Your number matches a weighted average using pre-tax debt. Adjust only the cost of debt for the deductible interest.",
  "Exchange rate direction":
    "This matches multiplication by euros per pound. Divide euros by euros per pound to leave pounds.",
  "Possible early rounding":
    "This matches the result rounded to one decimal place. Carry full precision through each step and round the final answer to two decimal places.",
};
export function solution(
  a: Task & Pick<Attempt, "currency" | "value" | "correct">,
) {
  const d = a.drill ? drillFor(a.drill).build(a.n) : undefined;
  const ref = reading(a.id, d?.source);
  const flag = a.value ? mistake(a) : undefined;
  const t = find(a.id),
    ex = t.generate(a.n),
    m = (s: string) => money(s, t, a.currency);
  return (
    <>
      <strong>
        {a.correct ? "Correct" : "Correct answer"} ·{" "}
        {d
          ? m(drillText(a, a.value, true))
          : a.choice
            ? t.choices[0]
            : fmt(ex.answer) + " " + m(ex.unit)}
      </strong>
      {flag && checks[flag] && (
        <p>
          <strong>{flag}.</strong> {checks[flag]}
        </p>
      )}
      {flag === "Reversed sign" && (
        <p>
          <strong>Check the sign.</strong> The amount matches in size but runs
          in the opposite direction.{" "}
          {a.id === "working" && !d
            ? "An increase in operating working capital ties up cash."
            : "Check which movement the question asks you to measure."}
        </p>
      )}
      {flag === "Possible unit or percentage error" && (
        <p>
          <strong>Check the scale.</strong> Compare the requested units with
          your input. For example, 5% is 0.05 as a decimal.
        </p>
      )}
      <p>{d ? m(d.explain) : a.choice ? m(t.reason) : m(ex.steps)}</p>
      <div className="formula" style={{ whiteSpace: "pre-line" }}>
        {m(d?.formula ?? t.formula)}
      </div>
      <p>
        <strong>Watch for</strong> {m(d?.pitfall ?? t.pitfall)}
      </p>
      <p>
        <strong>Analyst application</strong> {t.use}
      </p>
      <small>
        Background reading ·{" "}
        <a
          className="sourceLink"
          href={ref.url}
          target="_blank"
          rel="noreferrer"
        >
          {ref.label}
        </a>
        {ref.further && <span> · Further reading · {ref.further}</span>}
      </small>
    </>
  );
}
export function Review({ a, retry }: { a: Attempt; retry: () => void }) {
  const t = find(a.id);
  return (
    <details>
      <summary className="row">
        {a.correct ? (
          <CircleCheck size={18} className="positive" />
        ) : (
          <X className="negative" size={18} />
        )}
        <div className="grow">
          <strong>{t.title}</strong>
          <small>
            {a.date} · {a.mode} · +{a.xp} XP
            {a.responseMs !== undefined ? " · " + seconds(a.responseMs) : ""}
          </small>
        </div>
        <ChevronDown size={16} />
      </summary>
      <div className="padded stack">
        {a.drill ? (
          <DrillView item={a} currency={a.currency} value={a.value} />
        ) : (
          <p>
            {a.choice
              ? t.challenge
              : money(t.generate(a.n).prompt, t, a.currency)}
          </p>
        )}
        <p>Your answer — {a.drill ? drillText(a, a.value) : a.value}</p>
        {solution(a)}
        <button className="btn secondary" onClick={retry}>
          {a.drill ? "Practise this format again" : "Try a similar calculation"}
        </button>
      </div>
    </details>
  );
}
type ExerciseProps = {
  s: Session;
  onSubmit: (v: string, h: boolean, responseMs: number) => void;
  leave: () => void;
  finish: () => void;
  mark: (id: string) => React.ReactNode;
  noteFor: (id: string) => void;
  now: number;
};
export function Exercise({
  s,
  onSubmit,
  leave,
  finish,
  mark,
  noteFor,
  now,
}: ExerciseProps) {
  const opened = useRef(Date.now());
  const [index, step] = useState(s.answers.length),
    [value, enter] = useState(""),
    [hint, reveal] = useState(false);
  const item = s.items[index],
    topic = find(item.id),
    ex = topic.generate(item.n),
    a = s.answers[index],
    m = (v: string) => money(v, topic, s.currency);
  const estimate = (item.drill ? 90 : item.choice ? 30 : 60) + topic.level * 15;
  const valid = item.drill
    ? isReady(item.drill, item.n, value)
    : item.choice
      ? !!value
      : /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value.trim()) &&
        Number.isFinite(Number(value));
  function next() {
    if (index + 1 === s.items.length) finish();
    else {
      opened.current = Date.now();
      step(index + 1);
      enter("");
      reveal(false);
      window.scrollTo(0, 0);
    }
  }
  return (
    <div className="reading stack">
      <div className="line">
        <button className="link" onClick={leave}>
          <X size={16} />
          End session
        </button>
        <small>
          {s.mode} · {seconds((a?.time || now) - s.start)}
        </small>
      </div>
      <form
        key={index}
        className="card article stack"
        onSubmit={(e) => {
          e.preventDefault();
          if (!a && valid)
            onSubmit(value, hint, Math.max(0, Date.now() - opened.current));
        }}
      >
        <div className="line">
          <strong>
            Question {index + 1} of {s.items.length}
          </strong>
          <small>~{estimate}s</small>
          <div className="inline">
            {mark(topic.id)}
            <button
              type="button"
              className="icon"
              title="Take notes"
              onClick={() => noteFor(topic.id)}
            >
              <NotebookPen size={19} />
            </button>
          </div>
        </div>
        <Bar value={(s.answers.length / s.items.length) * 100} />
        <small>
          {topic.title} · {levels[topic.level]}
        </small>
        {item.drill ? (
          <DrillView
            item={item}
            currency={s.currency}
            value={value}
            set={enter}
            disabled={!!a}
          />
        ) : (
          <>
            <h2>{item.choice ? topic.challenge : m(ex.prompt)}</h2>
            {item.choice ? (
              options(item).map((v, i) => (
                <button
                  type="button"
                  aria-pressed={value === v}
                  disabled={!!a}
                  key={v}
                  className={
                    "option " +
                    (value === v ? "picked " : "") +
                    (a && v === topic.choices[0] ? "right" : "")
                  }
                  onClick={() => enter(v)}
                >
                  {"ABC"[i]}. {v}
                </button>
              ))
            ) : (
              <label>
                Your answer ({m(ex.unit)})
                <input
                  autoFocus
                  disabled={!!a}
                  value={value}
                  inputMode="text"
                  placeholder="Enter a number"
                  onChange={(e) => enter(e.target.value)}
                />
                <small>
                  {ex.unit === "jobs"
                    ? "Enter whole jobs."
                    : "Round to two decimal places. Use a decimal point, include any minus sign and omit unit symbols."}
                </small>
              </label>
            )}
          </>
        )}
        {a ? (
          <>
            <div
              className={"example stack " + (a.correct ? "right" : "miss")}
              role="status"
            >
              <h3>
                {a.correct
                  ? "Well done · +" + a.xp + " XP"
                  : "Incorrect · let’s review"}
              </h3>
              {solution(a)}
            </div>
            <button autoFocus type="button" className="btn" onClick={next}>
              {index === s.items.length - 1 ? "View results" : "Next question"}{" "}
              <ArrowRight size={17} />
            </button>
          </>
        ) : (
          <>
            {hint ? (
              <div className="formula">
                {item.drill
                  ? drillFor(item.drill).build(item.n).hint
                  : item.choice
                    ? topic.concept
                    : topic.formula}
              </div>
            ) : (
              <button
                className="link"
                type="button"
                onClick={() => reveal(true)}
              >
                <Lightbulb size={17} />
                Show hint · reduces XP
              </button>
            )}
            <button disabled={!valid} className="btn">
              Check answer
            </button>
          </>
        )}
      </form>
    </div>
  );
}
