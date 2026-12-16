import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  ChartPie,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Factory,
  FileSpreadsheet,
  Inbox,
  Landmark,
  Mail,
  MailCheck,
  MessageSquareText,
  RotateCcw,
  Send,
  ShieldCheck,
  XCircle,
  BookOpen,
} from "lucide-react";
import { roles, type Request, type Role } from "./briefs";
import { localDay, random, shuffle } from "../progress";
import { reading } from "../content/bank";
import { find } from "../content/academy";
import {
  clock,
  clockNow,
  count,
  dayXP,
  edit,
  enquiry,
  grade,
  newDay,
  numberInput,
  ready,
  schedule,
  send,
  summary,
  type Office,
  type Draft,
  type Day,
} from "./state";
import { Bar } from "../Bar";
import "./simulator.css";
const icons = [
  Landmark,
  BriefcaseBusiness,
  Building2,
  ShieldCheck,
  Factory,
  ChartPie,
];
const palette = ["blue", "purple", "cyan", "red", "orange", "green"];
const fmt = (n: number) =>
  n.toLocaleString("en-GB", { maximumFractionDigits: 2 });
type Props = {
  office: Office;
  save: (next: Office) => void;
  lesson: (id: string) => void;
};
function rolesDone(office: Office) {
  return Object.values(office).filter((d) => d.completed > 0).length;
}

function RoleGrid({
  office,
  choose,
}: {
  office: Office;
  choose: (index: number) => void;
}) {
  return (
    <div className="sim stack">
      <div className="line">
        <h1>Analyst simulator</h1>
        <small>
          {rolesDone(office)} of {roles.length} roles completed
        </small>
      </div>
      <section className="simIntro card">
        <div>
          <span className="simKicker">THE WORKDAY</span>
          <h2>Three requests. One working day.</h2>
          <p>
            Choose your role, prioritise your inbox and brief your manager. Each
            day starts at 08:30. Reading and writing take no simulated time.
          </p>
        </div>
        <div className="simInfo">
          <span>
            <Clock3 size={17} />
            20–30 min per role
          </span>
          <span>
            <Mail size={17} />3 assignments
          </span>
          <span>
            <FileSpreadsheet size={17} />9 scored checks
          </span>
        </div>
      </section>
      <div className="roleGrid">
        {roles.map((role, i) => {
          const day = office[role.id];
          const done = day ? summary(role, day).done : 0;
          const Icon = icons[i];
          return (
            <button
              className="card roleCard"
              key={role.id}
              onClick={() => choose(i)}
            >
              <div className="line">
                <span className={"tile " + palette[i]}>
                  <Icon size={22} />
                </span>
                <small>
                  {day?.best !== undefined
                    ? "Best · " + day.best + "/9"
                    : role.team}
                </small>
              </div>
              <h2>{role.title}</h2>
              <p>{role.brief}</p>
              <div className="roleProgress">
                <Bar value={(done * 100) / 3} />
                <div className="line">
                  <small>{done} / 3 submitted</small>
                  <span className="link">
                    {done === 3
                      ? "Review day"
                      : day
                        ? "Resume day"
                        : "Start day"}{" "}
                    <ArrowRight size={15} />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <small>
        All clients, emails and decisions are fictional. Replies and draft notes
        stay in this browser.
      </small>
    </div>
  );
}

function Attachment({ job }: { job: Request }) {
  return (
    <div className="attachment">
      <div className="inline">
        <FileSpreadsheet size={19} />
        <strong>{job.file}</strong>
      </div>
      <div className="scroller">
        <table>
          <thead>
            <tr>
              {job.rows[0].map((t, i) => (
                <th key={i} scope="col">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {job.rows.slice(1).map(([label, ...row], i) => (
              <tr key={i}>
                <th scope="row">{label}</th>
                {row.map((v, k) => (
                  <td key={k}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
function composeChoice(index: number) {
  return shuffle([0, 1, 2], random((index + 1) * 9973));
}
type Edit = (patch: Partial<Draft>) => void;
function WorkForm({
  job,
  draft,
  index,
  change,
  submit,
  finish,
  due,
}: {
  job: Request;
  draft: Draft;
  index: number;
  change: Edit;
  submit: () => void;
  finish: number;
  due: number;
}) {
  return (
    <form
      className="stack replyForm"
      onSubmit={(e) => {
        e.preventDefault();
        if (ready(draft)) submit();
      }}
    >
      <div>
        <h3>Your analysis</h3>
        <small>
          Use full precision in your working. Enter signed numbers to two
          decimals without units or commas.
        </small>
      </div>
      <div className="answerGrid">
        {job.checks.map(([label], i) => (
          <label key={label}>
            {label}
            <input
              type="text"
              placeholder="Enter a number"
              autoComplete="off"
              maxLength={30}
              aria-invalid={!!draft.values[i] && !numberInput(draft.values[i])}
              value={draft.values[i]}
              onChange={(e) =>
                change({
                  values: draft.values.map((v, k) =>
                    i === k ? e.target.value : v,
                  ),
                })
              }
            />
            {draft.values[i] && !numberInput(draft.values[i]) && (
              <small className="negative">
                Use a decimal point and omit units, for example -3.25.
              </small>
            )}
          </label>
        ))}
      </div>
      <fieldset className="simChoice">
        <legend>{job.diagnostic[0]}</legend>
        {composeChoice(index).map((i) => (
          <label key={i} className="option">
            <input
              type="radio"
              name="check"
              checked={draft.choice === i}
              onChange={() => change({ choice: i })}
            />
            {job.diagnostic[i + 1]}
          </label>
        ))}
      </fieldset>
      <label>
        Reply to {job.sender.split(" · ")[0]}
        <textarea
          rows={5}
          value={draft.note}
          maxLength={3000}
          placeholder="Summarise the result, state your recommendation and flag one risk or next step."
          onChange={(e) => change({ note: e.target.value })}
        />
      </label>
      <details>
        <summary>Written assessment criteria</summary>
        <ul>
          {job.rubric.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </details>
      <div className="line">
        <small>Draft saved locally · {draft.note.length} / 3,000</small>
        <small className={finish > due ? "negative" : "positive"}>
          Finish at {clock(finish)} · {finish > due ? "Late" : "On time"}
        </small>
      </div>
      <button className="btn" type="submit" disabled={!ready(draft)}>
        <Send size={16} />
        Submit simulated reply
      </button>
      <small>
        Submissions lock the figures and reply. Each new correct check earns 10
        XP once. Assess your written recommendation separately.
      </small>
    </form>
  );
}

function ReviewReply({
  job,
  draft,
  due,
  change,
}: {
  job: Request;
  draft: Draft;
  due: number;
  change: Edit;
}) {
  const checks = grade(job, draft);
  const ref = reading(job.topic);
  return (
    <section className="stack">
      <div className="line">
        <h2>{count(checks)} / 3 checks correct</h2>
        <small className={draft.sent! <= due ? "positive" : "negative"}>
          Sent {clock(draft.sent!)} · {draft.sent! <= due ? "On time" : "Late"}
        </small>
      </div>
      {checks.map((ok, i) => (
        <div className="simCheck" key={i}>
          <div className="inline">
            {ok ? (
              <CheckCircle2 size={18} className="positive" />
            ) : (
              <XCircle size={18} className="negative" />
            )}
            <strong>{i < 2 ? job.checks[i][0] : job.diagnostic[0]}</strong>
          </div>
          <small>
            Your answer ·{" "}
            {i < 2 ? draft.values[i] : job.diagnostic[draft.choice + 1]}
          </small>
          <p>
            <strong>{i < 2 ? fmt(job.checks[i][1]) : job.diagnostic[1]}</strong>{" "}
            · {i < 2 ? job.checks[i][2] : job.diagnostic[4]}
          </p>
        </div>
      ))}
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
      <div>
        <h3>Your reply</h3>
        <p className="simNote">{draft.note}</p>
      </div>
      <section className="sampleReply">
        <h3>One possible reply</h3>
        <p>{job.reply}</p>
      </section>
      <div className="stack simRubric">
        <h3>Self-review · {count(draft.criteria)} / 3</h3>
        <p>
          Mark the criteria your reply meets. A different recommendation can be
          well supported. These checks do not change your technical score.
        </p>
        {job.rubric.map((c, i) => (
          <label className="inline" key={c}>
            <input
              type="checkbox"
              checked={draft.criteria[i]}
              onChange={() =>
                change({
                  criteria: draft.criteria.map((v, j) => (j === i ? !v : v)),
                })
              }
            />
            {c}
          </label>
        ))}
      </div>
    </section>
  );
}

function DayReport({
  day,
  role,
  view,
  restart,
  lesson,
}: {
  day: Day;
  role: Role;
  view: (index: number) => void;
  restart: () => void;
  lesson: Props["lesson"];
}) {
  const result = summary(role, day);
  return (
    <section className="card padded stack dayReport">
      <small>End of day · {role.team}</small>
      <h2>{role.title} review</h2>
      <div className="simScores">
        {[
          [result.points, "Technical checks", 9],
          [result.onTime, "On time", 3],
          [result.met, "Self-review ticks", 9],
        ].map(([v, k, max]) => (
          <div key={k}>
            <strong>
              {v} / {max}
            </strong>
            <small>{k}</small>
          </div>
        ))}
      </div>
      <p>
        {result.points === 9
          ? "All technical checks passed."
          : result.points >= 6
            ? "Review the flagged skills before taking on a similar brief."
            : "Revisit the underlying lessons and repeat the calculations."}{" "}
        {result.onTime < 3
          ? "Prioritise the earliest deadline and budget time for evidence requests."
          : "All three replies reached their simulated deadlines."}
      </p>
      <div className="simSkills">
        {role.skills.map((skill, i) => (
          <button key={skill} className="line" onClick={() => view(i)}>
            <span>
              <strong>{skill}</strong>
              <small>{role.tasks[i].subject}</small>
            </span>
            <span className="inline">
              {result.scores[i]} / 3<ChevronRight size={15} />
            </span>
          </button>
        ))}
      </div>
      {result.review.length > 0 && (
        <div className="simStudy">
          <h3>Recommended review</h3>
          {result.review.map((item) => (
            <button
              className="link"
              key={item.topic}
              onClick={() => lesson(item.topic)}
            >
              <BookOpen size={16} />
              {find(item.topic).title}
            </button>
          ))}
        </div>
      )}
      <small>
        Best technical score · {day.best} / 9 · {dayXP(day)} XP earned in this
        role. This is a practice assessment for these assignments only. Select
        an assignment to finish self-review.
      </small>
      <button className="btn secondary" onClick={restart}>
        <RotateCcw size={16} />
        Replay workday
      </button>
    </section>
  );
}

export function Simulator({ office, save, lesson }: Props) {
  const [active, setActive] = useState(-1),
    [index, setIndex] = useState(-1);
  function view(i: number) {
    setIndex(i);
    window.scrollTo(0, 0);
  }
  function choose(i: number) {
    const role = roles[i],
      day = office[role.id] ?? newDay();
    if (!office[role.id]) save({ ...office, [role.id]: day });
    setActive(i);
    view(day.messages.every((m) => m.sent) ? 3 : -1);
  }
  if (active < 0) return <RoleGrid office={office} choose={choose} />;
  const role = roles[active],
    day = office[role.id] ?? newDay(),
    now = clockNow(day);
  const put = (d: Day) => save({ ...office, [role.id]: d });
  const change: Edit = (patch) => put(edit(day, index, patch));
  const { done } = summary(role, day);
  const current = day.messages[index],
    job = role.tasks[index],
    plan = schedule[index];
  const next = day.messages.findIndex((m) => !m.sent);
  const finish = now + (plan?.cost ?? 0);
  return (
    <div className="sim stack">
      <div className="line">
        <button
          className="link"
          onClick={() => {
            setActive(-1);
            view(-1);
          }}
        >
          <ArrowLeft size={16} />
          All roles
        </button>
        <small>
          {done} of 3 submitted · {dayXP(day)} XP
        </small>
      </div>
      <div className="line simTitle">
        <div>
          <h1>{role.title}</h1>
          <p>{role.team}</p>
        </div>
        <div className="simClock">
          <Clock3 size={20} />
          <div>
            <small>Simulated time</small>
            <strong>{clock(now)}</strong>
          </div>
        </div>
      </div>
      <div className={"officeGrid " + (index === -1 ? "overview" : "openMail")}>
        <div className="stack mailList">
          <section className="card">
            <div className="head line">
              <h3 className="inline">
                <Inbox size={18} />
                Inbox
              </h3>
              <small>{3 - done} open</small>
            </div>
            {[2, 0, 1].map((i) => {
              const m = day.messages[i],
                task = role.tasks[i],
                slot = schedule[i],
                late = (m.sent ?? now + slot.cost) > slot.due;
              return (
                <button
                  className={"mailRow " + (index === i ? "currentMail" : "")}
                  aria-pressed={index === i}
                  key={i}
                  onClick={() => view(i)}
                >
                  <span className="line">
                    <small className="inline">
                      {m.sent ? <MailCheck size={15} /> : <Mail size={15} />}
                      {task.sender.split(" · ")[0]}
                    </small>
                    <small>{slot.received}</small>
                  </span>
                  <strong>{task.subject}</strong>
                  <span className="line">
                    <small
                      className={late ? "negative" : m.sent ? "positive" : ""}
                    >
                      {m.sent
                        ? (late ? "Late · " : "Sent · ") + clock(m.sent)
                        : "Due " + clock(slot.due)}
                    </small>
                    <small>
                      {m.sent
                        ? count(grade(task, m)) + " / 3"
                        : (m.note || m.values.some(Boolean) || m.choice !== -1
                            ? "Draft · "
                            : "") +
                          slot.cost +
                          " min"}
                    </small>
                  </span>
                </button>
              );
            })}
          </section>
          {done === 3 && (
            <button className="btn" onClick={() => view(3)}>
              Day review <ArrowRight size={16} />
            </button>
          )}
        </div>
        <div className="stack mailPane">
          {index >= 0 && (
            <button className="link backInbox" onClick={() => view(-1)}>
              <ArrowLeft size={15} />
              Back to inbox
            </button>
          )}
          {index === -1 ? (
            <div className="card article stack">
              <span className="tile blue">
                <Inbox />
              </span>
              <h2>Plan your day</h2>
              <p>{role.brief}</p>
              <h3>How the clock works</h3>
              <p>
                Choose any message. Each reply advances the simulated clock by
                its listed work time. Requesting more information adds 30
                minutes immediately. You can read, write and take breaks at your
                own pace.
              </p>
              <p>
                Late submissions remain open for feedback. Your technical
                results, punctuality and written self-review are tracked
                separately.
              </p>
              {next >= 0 ? (
                <button className="btn" onClick={() => view(next)}>
                  Open earliest deadline <ArrowRight size={16} />
                </button>
              ) : (
                <button className="btn secondary" onClick={() => view(3)}>
                  View results
                </button>
              )}
            </div>
          ) : index === 3 ? (
            <DayReport
              day={day}
              role={role}
              view={view}
              lesson={lesson}
              restart={() => {
                if (
                  confirm(
                    "Replace this workday’s replies and self-review? Your best score and XP will be kept.",
                  )
                ) {
                  put(newDay(day));
                  view(-1);
                }
              }}
            />
          ) : (
            <section className="card article stack mailView" key={index}>
              <div className="line">
                <small>
                  {job.company} · {plan.cost} min
                </small>
                <span className="simDeadline">Due {clock(plan.due)}</span>
              </div>
              <h2>{job.subject}</h2>
              <div className="inline">
                <span className="initials">
                  {job.sender
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </span>
                <div>
                  <strong>{job.sender}</strong>
                  <small>To you · {plan.received}</small>
                </div>
              </div>
              <p>{job.body}</p>
              <Attachment job={job} />
              {current.extra ? (
                <div className="sampleReply">
                  <h3>Update from {job.followUp[0]}</h3>
                  <p>{job.followUp[1]}</p>
                </div>
              ) : (
                !current.sent && (
                  <div>
                    <button
                      className="link"
                      onClick={() => change({ extra: true })}
                    >
                      <MessageSquareText size={16} />
                      Ask {job.followUp[0]} · +{enquiry} min
                    </button>
                    <small>
                      Optional context for your reply. Keep the original
                      figures. With this request the earliest finish is{" "}
                      {clock(finish + enquiry)}
                      {finish + enquiry > plan.due ? " (late)" : ""}.
                    </small>
                  </div>
                )
              )}
              {current.sent ? (
                <>
                  <ReviewReply
                    job={job}
                    draft={current}
                    due={plan.due}
                    change={change}
                  />
                  <button
                    className="btn"
                    onClick={() => view(done === 3 ? 3 : -1)}
                  >
                    {done === 3 ? "View day review" : "Return to inbox"}
                    <ArrowRight size={16} />
                  </button>
                </>
              ) : (
                <WorkForm
                  job={job}
                  draft={current}
                  index={active * 3 + index}
                  change={change}
                  submit={() => {
                    put(send(role, day, index, localDay()));
                    window.scrollTo(0, 0);
                  }}
                  finish={finish}
                  due={plan.due}
                />
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
