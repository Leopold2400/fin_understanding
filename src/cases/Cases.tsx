import { useState } from "react";
import {
  CarFront,
  Factory,
  Landmark,
  Store,
  Cloud,
  Wind,
  ArrowRight,
  ArrowLeft,
  Check,
  ChartNoAxesCombined,
  CheckCircle2,
  Clock3,
  RotateCcw,
} from "lucide-react";
import { cases, type Case } from "./content";
import { blankCase, calculated, type Casebook, type Entry } from "./state";
import { localDay, random, shuffle } from "../progress";
import { Bar } from "../Bar";
import "./cases.css";

const steps = [
  "Structure the problem",
  "Select hypotheses",
  "Request evidence",
  "Analyse the exhibit",
  "Calculate the impact",
  "Interpret the result",
  "Make a recommendation",
];
const icons = [CarFront, Factory, Landmark, Store, Cloud, Wind];
const tones = ["blue", "purple", "cyan", "orange", "green", "blue"];
function Exhibit({ c }: { c: Case }) {
  return (
    <section className="card exhibit">
      <div className="head inline">
        <ChartNoAxesCombined size={18} />
        <h3>Client exhibit</h3>
      </div>
      <div className="scroller">
        <table>
          <thead>
            <tr>
              {c.columns.map((col) => (
                <th key={col} scope="col">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map(([name, ...r]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {r.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>{c.note}</p>
    </section>
  );
}
function Debrief({ c, s, index }: { c: Case; s: Entry; index: number }) {
  const pick = s.picks[index - 1];
  return (
    <div className="caseFeedback stack">
      <strong>
        {index === 4
          ? calculated(c, s)
            ? "Correct calculation"
            : "Check the calculation"
          : index === 6
            ? "One defensible recommendation"
            : "Compare your reasoning"}
      </strong>
      {index === 1 ? (
        <>
          <p>
            Prioritise hypotheses that can change the decision. For each, name
            the observation that would make you reject it.
          </p>
          <p>{c.structure}</p>
          {pick.includes(3) && (
            <p>
              “{c.hypotheses[3]}” has a weak link to this decision. Reconsider
              which driver it would change.
            </p>
          )}
        </>
      ) : index === 2 ? (
        c.requests.map(([name, why], i) => (
          <p key={name}>
            <strong>
              {pick.includes(i) ? "Requested · " : ""}
              {name}
            </strong>{" "}
            — {why}
          </p>
        ))
      ) : (
        <p>
          {
            [
              c.structure,
              "",
              "",
              c.observation,
              c.math,
              c.meaning,
              c.recommendation,
            ][index]
          }
        </p>
      )}
    </div>
  );
}
type Props = { data: Casebook; save: (cases: Casebook) => void };
export function Cases({ data, save }: Props) {
  const [active, set] = useState(-1);
  function view(i: number) {
    set(i);
    window.scrollTo(0, 0);
  }
  const complete = Object.values(data).filter((e) => e.done || e.replay).length;
  if (active < 0)
    return (
      <>
        <div className="line">
          <h1>Consulting cases</h1>
          <span className="inline muted">
            <CheckCircle2 size={17} />
            {complete} of {cases.length} completed
          </span>
        </div>
        <p>
          Work through a client brief in seven stages. Test your assumptions,
          examine the evidence and write a recommendation. Your work saves after
          each edit.
        </p>
        <div className="caseList">
          {cases.map((c, i) => {
            const entry = data[c.id],
              Icon = icons[i] ?? ChartNoAxesCombined;
            return (
              <button
                key={c.id}
                className="card caseCard"
                onClick={() => view(i)}
              >
                <div className="line">
                  <div className="inline">
                    <span className={"tile " + tones[i]}>
                      <Icon size={22} />
                    </span>
                    <div>
                      <strong>{c.sector}</strong>
                      <small>{c.company}</small>
                    </div>
                  </div>
                  <small>{c.difficulty}</small>
                </div>
                <h2>{c.title}</h2>
                <p>{c.brief}</p>
                <div className="line">
                  <small className="inline">
                    {entry?.done ? (
                      <>
                        <CheckCircle2 size={16} />
                        Completed
                      </>
                    ) : entry ? (
                      "Stage " + (entry.step + 1) + " of 7"
                    ) : (
                      <>
                        <Clock3 size={15} />
                        15–20 min
                      </>
                    )}
                  </small>
                  <span className="link">
                    {entry?.done
                      ? "Review case"
                      : entry
                        ? "Resume case"
                        : "Start case"}
                    <ArrowRight size={16} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </>
    );
  const c = cases[active],
    s = data[c.id] ?? blankCase(),
    i = s.step,
    Icon = icons[active] ?? ChartNoAxesCombined;
  function update(patch: Partial<Entry>) {
    save({ ...data, [c.id]: { ...s, ...patch } });
  }
  const questions = [
    "How would you break the decision into measurable drivers? State the objective and what you would compare.",
    "Choose two hypotheses to test first and explain why they matter.",
    "You can make two initial data requests. Choose them and explain what each would establish.",
    c.analyse,
    c.calculate,
    c.interpret,
    "Write a decision for the client. Include the financial evidence, one material uncertainty and the next action.",
  ];
  const selected = s.picks[i - 1];
  const choices =
    i === 1 ? c.hypotheses : i === 2 ? c.requests.map((r) => r[0]) : [];
  const value = s.answers[i];
  const ready =
    i === 4
      ? /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value.trim()) &&
        Number.isFinite(+value)
      : value.trim().length > 0 && (!choices.length || selected.length === 2);
  function proceed() {
    if (!s.checked) {
      update({
        checked: true,
        ...(i === 4 && calculated(c, s) && !s.credit
          ? { credit: localDay() }
          : {}),
      });
      return;
    }
    if (i === 6) update({ done: true });
    else update({ step: i + 1, checked: false });
    window.scrollTo(0, 0);
  }
  function write(v: string) {
    update({ answers: s.answers.map((a, j) => (j === i ? v : a)) });
  }
  return (
    <>
      <div className="line">
        <button className="link" onClick={() => view(-1)}>
          <ArrowLeft size={16} />
          All cases
        </button>
        <small>Saved locally · {c.difficulty}</small>
      </div>
      <div className="inline">
        <span className={"tile " + tones[active]}>
          <Icon />
        </span>
        <div>
          <small>
            {c.company} · {c.sector}
          </small>
          <h1>{c.title}</h1>
        </div>
      </div>
      <div className="caseLayout">
        <div className="stack">
          <section className="card padded stack">
            <h3>Client brief</h3>
            <p>{c.brief}</p>
            <Bar value={(100 * (s.done ? 7 : i + Number(s.checked))) / 7} />
            <div className="roadmap">
              {steps.map((text, j) => (
                <div
                  key={j}
                  className={j === i && !s.done ? "currentStep" : ""}
                >
                  <span>
                    {j < i || s.done || (j === i && s.checked) ? (
                      <Check size={14} />
                    ) : (
                      j + 1
                    )}
                  </span>
                  {text}
                </div>
              ))}
            </div>
          </section>
          {i >= 3 && <Exhibit c={c} />}
        </div>
        <div className="stack">
          {s.done ? (
            <section className="card article stack">
              <CheckCircle2 className="positive" size={28} />
              <h2>Case complete</h2>
              <p>
                {calculated(c, s)
                  ? "Correct calculation"
                  : "Calculation reviewed"}{" "}
                · {s.rubric.filter(Boolean).length} of 3 self-assessment
                criteria met
              </p>
              <p>{c.recommendation}</p>
              <button className="btn" onClick={() => view(-1)}>
                Explore cases <ArrowRight size={16} />
              </button>
              <button
                className="link"
                onClick={() => {
                  if (
                    confirm(
                      "Replace your saved responses for this case? Previously earned XP is retained.",
                    )
                  ) {
                    update({ ...blankCase(), replay: true, credit: s.credit });
                    window.scrollTo(0, 0);
                  }
                }}
              >
                <RotateCcw size={15} />
                Restart case
              </button>
            </section>
          ) : (
            <section className="card article stack" key={i}>
              <small>Stage {i + 1} of 7</small>
              <h2>{steps[i]}</h2>
              <p>{questions[i]}</p>
              {choices.length > 0 && (
                <div className="picks">
                  {shuffle(
                    choices.map((text, j) => ({ text, j })),
                    random(179 * active + 257 * i),
                  ).map(({ text, j }) => (
                    <label className="option" key={text}>
                      <input
                        type="checkbox"
                        checked={selected.includes(j)}
                        disabled={
                          s.checked ||
                          (!selected.includes(j) && selected.length === 2)
                        }
                        onChange={() =>
                          update({
                            picks: s.picks.map((p, k) =>
                              k === i - 1
                                ? p.includes(j)
                                  ? p.filter((v) => v !== j)
                                  : [...p, j]
                                : p,
                            ),
                          })
                        }
                      />
                      {text}
                    </label>
                  ))}
                </div>
              )}
              {i === 4 ? (
                <label>
                  Your answer ({c.unit})
                  <input
                    disabled={s.checked}
                    value={value}
                    onChange={(e) => write(e.target.value)}
                    placeholder="Enter a number"
                    maxLength={24}
                  />
                  <small>
                    Use up to two decimals without commas or currency symbols. A
                    correct answer earns 20 XP once per case.
                  </small>
                </label>
              ) : (
                <label>
                  {choices.length ? "Your rationale" : "Your response"}
                  <textarea
                    rows={i === 6 ? 7 : 4}
                    maxLength={4000}
                    placeholder="Write your reasoning…"
                    value={value}
                    disabled={s.checked}
                    onChange={(e) => write(e.target.value)}
                  />
                </label>
              )}
              {s.checked && <Debrief c={c} s={s} index={i} />}
              {i === 6 && (
                <>
                  <h3>Self-assessment criteria</h3>
                  <small>
                    {s.checked
                      ? "Tick only the points your response covers. A different recommendation can meet every criterion."
                      : "After submitting, compare your answer against these criteria."}
                  </small>
                  {c.criteria.map((criterion, k) => (
                    <label className="inline" key={k}>
                      {s.checked && (
                        <input
                          type="checkbox"
                          checked={s.rubric[k]}
                          onChange={() =>
                            update({
                              rubric: s.rubric.map((v, j) =>
                                k === j ? !v : v,
                              ),
                            })
                          }
                        />
                      )}
                      {criterion}
                    </label>
                  ))}
                </>
              )}
              <button className="btn" disabled={!ready} onClick={proceed}>
                {s.checked
                  ? i === 6
                    ? "Finish case"
                    : "Next stage"
                  : i === 4
                    ? "Check calculation"
                    : i === 6
                      ? "Submit recommendation"
                      : "Compare reasoning"}
                <ArrowRight size={17} />
              </button>
              {i !== 4 && !s.checked && (
                <small>
                  Written answers are for self-review. Only the calculation is
                  automatically scored.
                </small>
              )}
            </section>
          )}
          {steps.slice(0, s.done ? 7 : i).map((text, j) => (
            <details className="card caseLog" key={j} open={s.done && j === 6}>
              <summary>
                {j + 1}. {text}
              </summary>
              <p>{questions[j]}</p>
              {j === 1 || j === 2 ? (
                <p>
                  {s.picks[j - 1]
                    .map((n) => (j === 1 ? c.hypotheses[n] : c.requests[n][0]))
                    .join(" · ")}
                </p>
              ) : null}
              <p className="written">
                {s.answers[j]} {j === 4 ? c.unit : ""}
              </p>
              <Debrief c={c} s={s} index={j} />
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
