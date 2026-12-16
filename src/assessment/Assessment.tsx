import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Landmark,
  BriefcaseBusiness,
  Network,
  ShieldCheck,
  ChartNoAxesCombined,
  Globe2,
  Calculator,
  Puzzle,
  BookOpen,
  Lightbulb,
  Timer,
  RotateCcw,
  FileSearch,
  CheckCircle2,
  XCircle,
  MessagesSquare,
} from "lucide-react";
import { reading } from "../content/bank";
import { find, fmt } from "../content/academy";
import { seconds, localDay } from "../progress";
import { numberInput } from "../simulator/state";
import { tracks, type Track } from "./interviews";
import { files, type ReviewFile } from "./reviews";
import {
  begin,
  complete,
  edit,
  marks,
  next,
  questions,
  ready,
  score,
  submit,
  total,
  type Assessments,
  type Entry,
  type Reply,
  type Run,
} from "./state";
import "./assessment.css";

type Props = {
  audit: boolean;
  data: Assessments;
  save: (a: Assessments) => void;
  lesson: (topic: string) => void;
  now: number;
};
const icons = [
  Landmark,
  BriefcaseBusiness,
  Network,
  ShieldCheck,
  ChartNoAxesCombined,
  Globe2,
  Calculator,
  Puzzle,
];
const top = () => window.scrollTo(0, 0);
const answered = (r: Reply) => r.elapsed !== undefined;
function Catalog({
  audit,
  data,
  timed,
  setTimed,
  open,
}: {
  audit: boolean;
  data: Assessments;
  timed: boolean;
  setTimed: (v: boolean) => void;
  open: (e: Entry) => void;
}) {
  const entries = audit ? files : tracks;
  const done = entries.filter((e) => data[e.id]?.best !== undefined).length;
  return (
    <>
      <div className="line">
        <h1>{audit ? "Error detection" : "Interview mode"}</h1>
        <small>
          {done} of {entries.length} {audit ? "files" : "tracks"} completed
        </small>
      </div>
      <section className="card assessIntro">
        <div className="stack">
          <div className="inline">
            {audit ? <FileSearch /> : <MessagesSquare />}
            {audit ? "REVIEW DESK" : "MOCK INTERVIEWS"}
          </div>
          <h2>
            {audit
              ? "Would you sign off on these figures?"
              : "Practise explaining your decisions"}
          </h2>
          <p>
            {audit
              ? "Check a colleague’s draft. Flag every faulty line and rebuild the requested figure from the original brief."
              : "Answer four questions from a fictional interviewer. Check your figures, compare your reasoning with a model answer and review your performance."}
          </p>
        </div>
        {audit ? (
          <div className="auditKey">
            <strong>Two checks per file</strong>
            <span>Find the exact set of errors</span>
            <span>Calculate the corrected figure</span>
          </div>
        ) : (
          <div className="timing">
            <label className="inline">
              <input
                type="checkbox"
                checked={timed}
                onChange={(ev) => setTimed(ev.target.checked)}
              />
              Use a countdown
            </label>
            <p>
              {timed
                ? "New rounds use the targets below. The clock runs while away. You can finish after time runs out."
                : "New rounds are untimed. You can take breaks between questions in either mode."}
            </p>
          </div>
        )}
      </section>
      <div className={"assessGrid" + (audit ? " auditGrid" : "")}>
        {entries.map((e, i) => {
          const run = data[e.id],
            finished = run && complete(run),
            started = run && !finished;
          const Icon = audit ? FileSearch : icons[i];
          return (
            <button
              className="card assessCard"
              key={e.id}
              onClick={() => open(e)}
            >
              <div className="line">
                <div
                  className={
                    "tile " + ["blue", "purple", "green", "orange"][i % 4]
                  }
                >
                  <Icon size={20} />
                </div>
                <small>
                  {"lines" in e
                    ? e.area
                    : (started ? run.timed : timed)
                      ? seconds(e.seconds * 1000) + " per question"
                      : "4 questions"}
                </small>
              </div>
              <h2>{e.title}</h2>
              {"build" in e && <p>{e.brief}</p>}
              <div className="line">
                <small>
                  {started
                    ? "lines" in e
                      ? "Draft saved"
                      : run.replies.filter(answered).length + " / 4 answered"
                    : finished
                      ? "Best score · " +
                        run.best +
                        " / " +
                        ("lines" in e ? 2 : 4)
                      : "lines" in e
                        ? e.lines.length + " lines"
                        : "Not attempted"}
                </small>
                <span className="inline">
                  {finished
                    ? "Review"
                    : started
                      ? "Resume"
                      : audit
                        ? "Open file"
                        : "Start interview"}
                  <ArrowRight size={15} />
                </span>
              </div>
            </button>
          );
        })}
      </div>
      <small>
        Answers stay in this browser.{" "}
        {audit
          ? "Each draft uses fictional figures."
          : "Only calculations are scored automatically. Your written self-review is recorded separately."}
      </small>
    </>
  );
}
function Lines({
  file,
  r,
  update,
}: {
  file: ReviewFile;
  r: Reply;
  update: (flags: number[]) => void;
}) {
  return (
    <fieldset className="auditSheet">
      <legend>
        {answered(r) ? "Line-by-line review" : "Flag each incorrect line"}
      </legend>
      {file.lines.map(([text, wrong, why], i) => {
        const flagged = r.flags.includes(i),
          ok = flagged === wrong;
        return answered(r) ? (
          <div key={i} className="auditResult">
            <strong>
              {i + 1}. {text}
            </strong>
            <div className={ok ? "positive" : "negative"}>
              {flagged
                ? wrong
                  ? "Error found"
                  : "False alarm"
                : wrong
                  ? "Missed error"
                  : "Correctly left unflagged"}
            </div>
            <p>{why}</p>
          </div>
        ) : (
          <label key={i} className={flagged ? "flagged" : ""}>
            <input
              type="checkbox"
              checked={flagged}
              onChange={() =>
                update(
                  flagged ? r.flags.filter((x) => x !== i) : [...r.flags, i],
                )
              }
            />
            <small>{i + 1}</small>
            {text}
          </label>
        );
      })}
    </fieldset>
  );
}
function Report({
  entry,
  run,
  go,
  replay,
  lesson,
}: {
  entry: Track;
  run: Run;
  go: (i: number) => void;
  replay: () => void;
  lesson: Props["lesson"];
}) {
  const qs = entry.build(run.variant),
    points = score(entry, run);
  const met = run.replies.filter(
    (r) => r.elapsed! <= entry.seconds * 1000,
  ).length;
  return (
    <section className="card padded stack assessReport">
      <h2>Interview review</h2>
      <div className="reportFigures">
        {[
          [points + " / 4", "Calculations"],
          [run.replies.filter((r) => r.hint).length, "Hints used"],
          [
            total(run.replies.map((r) => r.rubric.filter(Boolean).length)) +
              " / 8",
            "Self-review ticks",
          ],
          [run.timed ? met + " / 4" : "Untimed", "Within target"],
        ].map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <p>
        {points === 4
          ? "All four calculations were correct. Try justifying each decision without a hint."
          : "Revisit the missed calculations below, then try the next set of figures."}{" "}
        {run.timed && met < 4
          ? "For questions over time, state the key relationship first, then do the arithmetic."
          : ""}{" "}
        Select a question to compare your answer with the criteria.
      </p>
      {qs.map((q, i) => {
        const r = run.replies[i],
          ok = marks(q, r).numeric;
        return (
          <div key={q.title} className="reportRow">
            <button className="line" onClick={() => go(i)}>
              {ok ? (
                <CheckCircle2 className="positive" size={19} />
              ) : (
                <XCircle className="negative" size={19} />
              )}
              <div className="grow">
                <strong>{q.title}</strong>
                <small>
                  {ok ? "Correct" : "Incorrect"} ·{" "}
                  {r.hint ? "Hint used" : "No hint"}
                  {run.timed
                    ? " · " +
                      seconds(r.elapsed!) +
                      (r.elapsed! > entry.seconds * 1000 ? " over target" : "")
                    : ""}
                </small>
              </div>
              <ArrowRight size={17} />
            </button>
            {!ok && (
              <button className="link" onClick={() => lesson(q.topic)}>
                <BookOpen size={16} />
                Study {find(q.topic).title}
              </button>
            )}
          </div>
        );
      })}
      <div className="line">
        <small>
          Best score · {run.best} / 4 · {total(run.credits)} XP earned in this
          track
        </small>
        <button className="btn secondary" onClick={replay}>
          <RotateCcw size={16} />
          Replay interview
        </button>
      </div>
    </section>
  );
}
export function Assessment({ audit, data, save, lesson, now }: Props) {
  const [entry, choose] = useState<Entry>(),
    [at, index] = useState(0),
    [timed, setTimed] = useState(false);
  function go(i: number) {
    index(i);
    top();
  }
  function open(e: Entry) {
    const run = data[e.id] ?? begin(e, timed, Date.now());
    if (!data[e.id]) save({ ...data, [e.id]: run });
    choose(e);
    go(
      "build" in e && complete(run)
        ? run.replies.length
        : run.replies.length - 1,
    );
  }
  if (!entry)
    return (
      <div className="stack assess">
        <Catalog {...{ audit, data, timed, setTimed, open }} />
      </div>
    );
  const run = data[entry.id],
    qs = questions(entry, run.variant),
    q = qs[at],
    r = run.replies[at];
  const put = (next: Run) => save({ ...data, [entry.id]: next });
  const change = (v: Parameters<typeof edit>[2]) => put(edit(run, at, v));
  const replay = () => {
    if (
      confirm(
        "Replace these answers and self-review? Your best score and XP will be kept.",
      )
    ) {
      put(begin(entry, timed, Date.now(), run));
      go(0);
    }
  };
  const names = audit ? "All files" : "All interviews";
  const back = (
    <button
      className="link"
      onClick={() => {
        choose(undefined);
        top();
      }}
    >
      <ArrowLeft size={16} />
      {names}
    </button>
  );
  const toggle = (
    <label className="inline">
      <input
        type="checkbox"
        checked={timed}
        onChange={(ev) => setTimed(ev.target.checked)}
      />
      Use countdown on replay
    </label>
  );
  if ("build" in entry && !q)
    return (
      <div className="stack assess">
        <div className="line">
          {back}
          {toggle}
        </div>
        <h1>{entry.title}</h1>
        <Report {...{ entry, run, go, replay, lesson }} />
      </div>
    );
  const sent = answered(r),
    result = marks(q, r),
    ref = reading(q.topic, q.source);
  const limit = "build" in entry ? entry.seconds * 1000 : 0;
  const elapsed = r.elapsed ?? Math.max(0, now - r.start);
  const remaining = limit - elapsed;
  const signError =
    !result.numeric && Math.abs(Number(r.value) + q.answer) <= 0.005000001;
  return (
    <div className="stack assess">
      <div className="line">
        {back}
        <small>
          {audit
            ? "Error detection"
            : "Question " + (at + 1) + " of " + qs.length}{" "}
          · {total(run.credits)} XP earned
        </small>
      </div>
      <h1>{entry.title}</h1>
      <div className="assessWork">
        <section className="card padded stack qaCard" key={at}>
          <div className="line">
            <div className="inline">
              <span className="tile blue">
                {audit ? (
                  <FileSearch size={20} />
                ) : (
                  <MessagesSquare size={20} />
                )}
              </span>
              <strong>
                {"build" in entry
                  ? entry.interviewer
                  : entry.area + " · Draft for review"}
              </strong>
            </div>
            {run.timed && (
              <strong className={"inline " + (remaining < 0 ? "negative" : "")}>
                <Timer size={17} />
                {sent
                  ? seconds(elapsed) +
                    (remaining < 0 ? " · Over target" : " · Within target")
                  : remaining < 0
                    ? "Over by " + seconds(-remaining)
                    : seconds(Math.ceil(remaining / 1000) * 1000) + " left"}
              </strong>
            )}
          </div>
          {"ask" in q ? (
            <>
              <h2>{q.title}</h2>
              <p className="promptText">{q.ask}</p>
            </>
          ) : (
            <>
              <p className="promptText">{q.brief}</p>
              {!sent && (
                <small>
                  Evaluate each line independently against the brief. Leave
                  sound lines unchecked.
                </small>
              )}
              <Lines file={q} r={r} update={(flags) => change({ flags })} />
            </>
          )}
          {sent ? (
            <>
              <div
                className={
                  "assessFeedback " + (result.numeric ? "pass" : "miss")
                }
                role="status"
              >
                <h3 className={result.numeric ? "positive" : "negative"}>
                  {result.numeric
                    ? "Correct calculation"
                    : signError
                      ? "Check the sign"
                      : "Review the calculation"}
                </h3>
                <p>
                  {q.label} · Your answer <strong>{r.value}</strong> · Correct
                  answer <strong>{fmt(q.answer)}</strong>
                </p>
                {signError && (
                  <p>
                    Your amount is right but the direction is reversed. Check
                    which change the question asks you to measure.
                  </p>
                )}
                {"lines" in q && (
                  <strong>
                    File score · {result.points} / 2 ·{" "}
                    {result.flags
                      ? "All flags correct"
                      : "Review the flagged and missed lines above"}
                  </strong>
                )}
              </div>
              {"model" in q && (
                <>
                  <h3>Your response</h3>
                  <p className="written">{r.note}</p>
                </>
              )}
              <h3>{audit ? "Corrected calculation" : "Model answer"}</h3>
              <p>{"model" in q ? q.model : q.working}</p>
              {"criteria" in q && (
                <div className="stack criteria">
                  <h3>Self-review · {r.rubric.filter(Boolean).length} / 2</h3>
                  <small>
                    Tick what your response covered. Other well-supported
                    answers can meet these criteria. This does not affect the
                    calculation score.
                  </small>
                  {q.criteria.map((c, i) => (
                    <label className="inline" key={c}>
                      <input
                        type="checkbox"
                        checked={r.rubric[i]}
                        onChange={() =>
                          change({
                            rubric: r.rubric.map((v, k) => (i === k ? !v : v)),
                          })
                        }
                      />
                      {c}
                    </label>
                  ))}
                </div>
              )}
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
              </small>
              <div className="line">
                <button className="link" onClick={() => lesson(q.topic)}>
                  <BookOpen size={16} />
                  {find(q.topic).title}
                </button>
                {audit ? (
                  <button className="btn secondary" onClick={replay}>
                    <RotateCcw size={16} />
                    Retry file
                  </button>
                ) : (
                  <button
                    className="btn"
                    onClick={() => {
                      if (complete(run)) go(qs.length);
                      else {
                        put(next(run, Date.now()));
                        go(at + 1);
                      }
                    }}
                  >
                    {complete(run) ? "View interview review" : "Next question"}
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </>
          ) : (
            <form
              className="stack"
              onSubmit={(ev) => {
                ev.preventDefault();
                if (ready(q, r)) {
                  put(submit(entry, run, Date.now(), localDay()));
                  top();
                }
              }}
            >
              <label>
                {q.label}
                <input
                  placeholder="Enter a number"
                  autoComplete="off"
                  maxLength={30}
                  value={r.value}
                  aria-invalid={!!r.value && !numberInput(r.value)}
                  onChange={(ev) => change({ value: ev.target.value })}
                />
              </label>
              <small
                className={r.value && !numberInput(r.value) ? "negative" : ""}
              >
                Round once to two decimals. Include the sign for decreases, for
                example -3.25. Omit units and commas.
              </small>
              {!audit && (
                <label>
                  Explain your reasoning
                  <textarea
                    placeholder="Talk through the calculation and any assumptions or trade-offs."
                    value={r.note}
                    rows={4}
                    maxLength={3000}
                    onChange={(ev) => change({ note: ev.target.value })}
                  />
                </label>
              )}
              {r.hint ? (
                <div className="assessHint">
                  <strong>Hint</strong>
                  <p>{q.hint}</p>
                </div>
              ) : (
                <button
                  type="button"
                  className="link"
                  onClick={() => change({ hint: true })}
                >
                  <Lightbulb size={17} />
                  Show hint · half XP
                </button>
              )}
              <div className="line">
                <small>
                  {audit
                    ? r.flags.length + " lines flagged"
                    : "Draft saved locally"}
                </small>
                <button type="submit" className="btn" disabled={!ready(q, r)}>
                  {audit ? "Submit review" : "Submit answer"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}
        </section>
        <section className="card padded stack assessSide">
          <h2>{audit ? "Review checklist" : "Interview progress"}</h2>
          {audit ? (
            <p>
              Check assumptions, signs and timing. Recalculate from the brief
              even if a draft subtotal is wrong. One point for the exact set of
              errors and one for the figure.
            </p>
          ) : (
            qs.map((item, i) => (
              <div className={"inline " + (at === i ? "currentQ" : "")} key={i}>
                <span>{i + 1}</span>
                <div className="grow">{"ask" in item && item.title}</div>
                {run.replies[i] &&
                  answered(run.replies[i]) &&
                  (marks(item, run.replies[i]).numeric ? (
                    <CheckCircle2 size={17} className="positive" />
                  ) : (
                    <XCircle size={17} className="negative" />
                  ))}
              </div>
            ))
          )}
          {run.timed && (
            <small>
              Target · {seconds(limit)} per question. Time continues while away
              and stops on submission. You can finish late without losing marks.
            </small>
          )}
          <small>
            {sent
              ? r.hint
                ? "Hint used · Half XP"
                : "No hint used"
              : "Submitting locks your answer."}{" "}
            Each check earns up to 10 XP. Replays keep your highest XP for each{" "}
            {audit ? "file" : "question"}.
          </small>
          {sent && audit && <strong>Best score · {run.best} / 2</strong>}
        </section>
      </div>
    </div>
  );
}
