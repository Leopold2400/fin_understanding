import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
} from "lucide-react";
import { Bar } from "../Bar";
import { titles, type Model } from "../finance/models";
import { number, type Report } from "./reports";
export function Guide({
  model,
  data,
  currency,
  close,
  record,
}: {
  model: Model;
  data: Report;
  currency: string;
  close: () => void;
  record: (score: number) => void;
}) {
  const [index, step] = useState(0),
    [answer, enter] = useState(""),
    [hint, reveal] = useState(false),
    [submitted, submit] = useState(false),
    [score, setScore] = useState(0);
  const total = data.steps.length + 1;
  const current = data.steps[index],
    final = index === total - 1,
    judge = data.judgement;
  const right = final
    ? +answer === judge.answer
    : current && Math.abs(Number(answer) - current.answer) <= 0.0050001;
  const allowed = final
    ? answer !== ""
    : /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(answer.trim()) &&
      Number.isFinite(Number(answer));
  const unit = current?.unit || currency + "m";
  function next() {
    if (!submitted) {
      if (!allowed) return;
      const points = score + Number(right && !hint);
      setScore(points);
      if (final) record(Math.round((100 * points) / total));
      submit(true);
    } else {
      enter("");
      submit(false);
      reveal(false);
      step(index + 1);
      window.scrollTo(0, 0);
    }
  }
  return (
    <div className="reading stack">
      <button className="link" onClick={close}>
        <ArrowLeft size={16} />
        Back to {titles[model]}
      </button>
      {index === total ? (
        <div className="card article stack">
          <CheckCircle2 className="positive" size={32} />
          <h1>Model walkthrough complete</h1>
          <h2>
            {score} of {total} correct without hints
          </h2>
          <p>{data.insight}</p>
          <div className="example stack">
            {data.metrics.map(([name, v, s]) => (
              <div className="line" key={name}>
                <span>{name}</span>
                <strong>
                  {number(v)}
                  {s || " " + currency + "m"}
                </strong>
              </div>
            ))}
          </div>
          <button className="btn" onClick={close}>
            Explore the workbook <ArrowRight size={16} />
          </button>
          <button
            className="link"
            onClick={() => {
              step(0);
              setScore(0);
            }}
          >
            <RotateCcw size={15} />
            Repeat exercise
          </button>
        </div>
      ) : (
        <form
          className="card article stack"
          key={index}
          onSubmit={(e) => {
            e.preventDefault();
            next();
          }}
        >
          <div className="line">
            <strong>{titles[model]}</strong>
            <small>
              Step {index + 1} of {total}
            </small>
          </div>
          <Bar value={(100 * (index + Number(submitted))) / total} />
          <small>Alder Components · {currency} millions unless stated</small>
          <h1>{final ? "Interpret the model" : current.title}</h1>
          <p>{final ? judge.question : current.question}</p>
          {final ? (
            judge.choices.map(([text], i) => (
              <button
                type="button"
                className={
                  "option " +
                  (answer === String(i) ? "picked " : "") +
                  (submitted && judge.answer === i ? "right" : "")
                }
                aria-pressed={String(i) === answer}
                key={i}
                disabled={submitted}
                onClick={() => enter(String(i))}
              >
                {text}
              </button>
            ))
          ) : (
            <label>
              Your answer ({unit})
              <input
                autoFocus
                disabled={submitted}
                value={answer}
                onChange={(e) => enter(e.target.value)}
                placeholder="Enter a number"
              />
              <small>
                Use two decimal places. Omit symbols and grouping commas.
              </small>
            </label>
          )}
          {submitted ? (
            <div
              role="status"
              className={"example stack " + (right ? "right" : "miss")}
            >
              <strong>
                {right
                  ? "Correct"
                  : final
                    ? "Review the reasoning"
                    : "Review the calculation"}
                {final ? "" : " · " + number(current.answer) + " " + unit}
              </strong>
              <p>{final ? judge.choices[+answer][1] : current.why}</p>
              {final && !right && (
                <p>
                  <strong>{judge.choices[judge.answer][0]}</strong> —{" "}
                  {judge.choices[judge.answer][1]}
                </p>
              )}
            </div>
          ) : (
            !final &&
            (hint ? (
              <p className="formula">{current.hint}</p>
            ) : (
              <button
                type="button"
                className="link"
                onClick={() => reveal(true)}
              >
                <Lightbulb size={16} />
                Show hint
              </button>
            ))
          )}
          <button className="btn" disabled={!allowed}>
            {!submitted ? "Check answer" : final ? "View results" : "Next step"}
            <ArrowRight size={16} />
          </button>
          <small>
            Only correct answers without hints count towards your lab record.
            Lab scores are separate from practice XP.
          </small>
        </form>
      )}
    </div>
  );
}
