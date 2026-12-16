import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  ChevronRight,
  ChartNoAxesCombined,
  Target,
  Medal,
  BriefcaseBusiness,
  CheckCircle2,
  Compass,
} from "lucide-react";
import {
  areas,
  levels,
  tracks,
  topics,
  find,
  type Topic,
} from "../content/academy";
import {
  accuracy,
  mastery,
  seconds,
  type Attempt,
  type Profile,
} from "../progress";
import { Bar } from "../Bar";
import { Review } from "../Exercises";
import { roles } from "../simulator/briefs";
import { summary } from "../simulator/state";
import { tracks as interviews } from "../assessment/interviews";
import { files } from "../assessment/reviews";
import { score } from "../assessment/state";
import { group, evidence, reviewAt } from "./mastery";
import { career, meanTime, patterns, type milestones } from "./metrics";
import { type Suggestion } from "./plan";
import { Trend, Calendar, Radar, Tiles } from "./Charts";
import "./learning.css";

type Props = {
  p: Profile;
  now: number;
  open: (t: Topic) => void;
  train: (id?: string) => void;
  save: (v: Partial<Profile>) => void;
  go: (
    name: "Interview mode" | "Analyst simulator" | "Error detection",
  ) => void;
  achievements: ReturnType<typeof milestones>;
  retry: (a: Attempt) => void;
  planCard: ReactNode;
};
export function DailyPlan({
  suggestions,
  train,
  open,
}: Pick<Props, "train" | "open"> & { suggestions: Suggestion[] }) {
  const { topic, why } = suggestions[0];
  return (
    <section className="card padded stack learnPlan">
      <div className="inline">
        <Compass size={18} />
        <h2>Today’s practice</h2>
      </div>
      <div>
        <button className="link" onClick={() => open(topic)}>
          <BookOpen size={16} />
          {topic.title}
        </button>
        <p>{why}</p>
      </div>
      <small>
        Five questions. Difficulty and topics adapt after each answer.
      </small>
      <button className="btn" onClick={() => train(topic.id)}>
        Start adaptive practice
        <ArrowRight size={16} />
      </button>
    </section>
  );
}
export function Goal({
  p,
  count,
  save,
}: Pick<Props, "p" | "save"> & { count: number }) {
  const target = p.weeklyGoal ?? 3;
  return (
    <div className="studyGoal">
      <label className="line">
        <span>Weekly goal</span>
        <select
          value={target}
          onChange={(e) => save({ weeklyGoal: +e.target.value })}
        >
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "day" : "days"}
            </option>
          ))}
        </select>
      </label>
      <Bar value={Math.min(100, (count / target) * 100)} />
      <small>
        {count >= target
          ? "Goal reached"
          : target -
            count +
            " more study " +
            (target - count === 1 ? "day" : "days") +
            " to reach your goal"}{" "}
        this week
      </small>
    </div>
  );
}
function Skills({
  p,
  now,
  train,
  open,
  subject,
  setSubject,
}: Props & { subject: number; setSubject: (n: number) => void }) {
  const logs = group(p.history);
  const assessed = topics
    .flatMap((t) => {
      const log = logs.get(t.id);
      return log ? [{ t, n: mastery(log, now) }] : [];
    })
    .sort((a, b) => a.n - b.n);
  const selected = topics
    .filter((t) => t.area === subject)
    .sort((a, b) => a.level - b.level);
  const log = p.history.filter((a) => find(a.id).area === subject);
  const misses = patterns(log);
  return (
    <div className="learnColumns">
      <div className="stack">
        <section className="card padded stack">
          <h2>Skill mastery</h2>
          <select
            aria-label="Skill subject"
            value={subject}
            onChange={(e) => setSubject(+e.target.value)}
          >
            {areas.map((a, i) => (
              <option key={a} value={i}>
                {a}
              </option>
            ))}
          </select>
          <small>
            {log.length} answers · {accuracy(log)} accuracy ·{" "}
            {log.length ? mastery(log, now) + "%" : "—"} mastery across{" "}
            {selected.filter((t) => logs.has(t.id)).length} of {selected.length}{" "}
            topics
          </small>
          {levels.map((level, i) => {
            const set = log.filter((a) => find(a.id).level === i),
              ms = meanTime(set);
            return (
              <div className="skillLevel" key={level}>
                <strong>{level}</strong>
                <Bar value={mastery(set, now)} />
                <small>
                  {set.length} attempts · {accuracy(set)} accuracy ·{" "}
                  {set.length ? mastery(set, now) + "%" : "—"} mastery ·{" "}
                  {ms === undefined ? "—" : seconds(ms)} mean time
                </small>
              </div>
            );
          })}
          <h3>Topics and review dates</h3>
          {selected.map((t) => {
            const log = logs.get(t.id) ?? [],
              ev = evidence(log, now);
            return (
              <details className="learnTopic" key={t.id}>
                <summary className="line">
                  <div className="grow">
                    <strong>{t.title}</strong>
                    <small>
                      {levels[t.level]} · {log.length} answers{" "}
                      {ev ? "· " + accuracy(log) + " correct" : ""}
                    </small>
                  </div>
                  <span>{ev ? ev.score + "% · " + ev.band : "Unassessed"}</span>
                  <ChevronRight size={16} />
                </summary>
                <div className="stack">
                  {ev && (
                    <>
                      <small>
                        {reviewAt(log) <= now
                          ? "Ready for review"
                          : "Next review · " +
                            new Date(reviewAt(log)).toLocaleString("en-GB", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                      </small>
                      <p>
                        Last {ev.count} attempts · {ev.breadth} distinct
                        questions answered independently and correctly across{" "}
                        {ev.dates} days.{" "}
                        {ev.retained
                          ? "Delayed recall recorded."
                          : "Return after three days to check retention."}
                      </p>
                      <small>Current evidence cap · {ev.cap}%</small>
                    </>
                  )}
                  <div className="line">
                    <button className="link" onClick={() => open(t)}>
                      <BookOpen size={15} />
                      Open lesson
                    </button>
                    <button className="link" onClick={() => train(t.id)}>
                      Practise topic
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </details>
            );
          })}
          <details>
            <summary>How mastery works</summary>
            <p>
              We use the last 12 answers per topic. Accuracy counts for 35%,
              difficulty 20%, consistency 20%, delayed recall 15% and
              independence from hints 10%. Small samples and older evidence
              reduce the estimate. Subject scores average assessed topics
              equally.
            </p>
            <p>
              Beginner 0–24% · Developing 25–49% · Competent 50–69% · Proficient
              70–84% · Mastered 85–100%.
            </p>
            <p>
              Mastered requires six attempts and independent successes on three
              distinct questions over three study days, including one at least
              three days after the first attempt in the window.
            </p>
          </details>
        </section>
      </div>
      <div className="stack">
        <section className="card padded stack">
          <h2>Across all subjects</h2>
          {assessed.length >= 2 && assessed[0].n !== assessed.at(-1)!.n ? (
            [assessed.at(-1)!, assessed[0]].map(({ t, n }, i) => (
              <div key={i}>
                <small>
                  {i ? "Needs practice" : "Strongest topic"} · {n}%
                </small>
                <button className="link" onClick={() => open(t)}>
                  {t.title}
                </button>
              </div>
            ))
          ) : (
            <p>
              Practise different topics to compare their scores. Tied topics are
              left unranked.
            </p>
          )}
        </section>
        <section className="card padded stack">
          <h2>Mistake patterns</h2>
          <small>{areas[subject]} · All attempts</small>
          {!misses.length && <p>No errors recorded in this subject.</p>}
          {misses.map(({ tag, rows }) => (
            <div key={tag}>
              <strong>
                {tag} · {rows.length}
              </strong>
              <small>Latest · {find(rows.at(-1)!.id).title}</small>
              <button className="link" onClick={() => train(rows.at(-1)!.id)}>
                Practise again <ArrowRight size={14} />
              </button>
            </div>
          ))}
          <small>
            Sign and scale matches are clues. Other misses are grouped by
            question format.
          </small>
        </section>
      </div>
    </div>
  );
}
function Career({ p, now, save, open, train, go }: Props) {
  const data = p.track ? career(p, p.track, now) : undefined;
  const interview = interviews.find((t) => t.id === data?.path.interview),
    role = roles.find((r) => r.id === data?.path.role);
  const focus = data?.skills[0];
  return (
    <>
      <section className="card padded stack">
        <div className="line">
          <h2>Career readiness</h2>
          <select
            aria-label="Career focus"
            value={p.track}
            onChange={(e) => save({ track: +e.target.value, last: undefined })}
          >
            {tracks.map((name, i) => (
              <option value={i} key={i}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <p>
          Your selection also updates the dashboard and Settings.{" "}
          {data
            ? "Each competency needs all three topics, six answers in total and two study days. The overall estimate averages five rated competencies."
            : "Choose a target career to see its 15 core topics and build a study plan."}
        </p>
        {data && (
          <>
            <div className="line">
              <strong>{data.rated} / 5 competencies assessed</strong>
              <strong>
                {data.score === undefined
                  ? "More evidence needed"
                  : data.score + "% estimated readiness"}
              </strong>
            </div>
            <Bar value={data.rated * 20} />
            <small>
              These estimates describe Academy practice. Interview and simulator
              results are shown separately. No hiring outcome is implied.
            </small>
          </>
        )}
      </section>
      {data && focus && interview && (
        <div className="learnColumns">
          <section className="card padded stack">
            <h2>Competencies</h2>
            {data.skills.map((s) => (
              <details key={s.name} className="learnTopic">
                <summary className="line">
                  <div className="grow">
                    <strong>{s.name}</strong>
                    <small>
                      {s.count}/3 topics · {s.attempts} answers · {s.dates}{" "}
                      study days
                    </small>
                  </div>
                  <strong>
                    {s.score === undefined ? "Unassessed" : s.score + "%"}
                  </strong>
                  <ChevronRight size={16} />
                </summary>
                <div className="stack">
                  {s.parts.map(({ t, score }) => (
                    <button
                      key={t.id}
                      className="link line"
                      onClick={() => open(t)}
                    >
                      {t.title}
                      <span>
                        {score === undefined ? "Open lesson" : score + "%"}
                      </span>
                    </button>
                  ))}
                </div>
              </details>
            ))}
          </section>
          <div className="stack">
            <section className="card padded stack learnPlan">
              <h2>Preparation plan</h2>
              <small>
                {focus.score === undefined
                  ? "Fill evidence gaps first, then work on the lowest scores."
                  : "Start with the lowest-scoring competency."}
              </small>
              {data.skills.slice(0, 3).map((s, i) => (
                <div key={s.name}>
                  <small>
                    {i + 1} · {s.name}
                  </small>
                  <button className="link" onClick={() => open(s.target)}>
                    {s.target.title}
                    <ChevronRight size={14} />
                  </button>
                </div>
              ))}
              <button className="btn" onClick={() => train(focus.target.id)}>
                Practise first topic <ArrowRight size={15} />
              </button>
            </section>
            <section className="card padded stack">
              <h2>Applied preparation</h2>
              <button className="link" onClick={() => go("Interview mode")}>
                Interview · {interview.title}
              </button>
              <small>
                Best calculation score ·{" "}
                {p.assessments?.[interview.id]?.best ?? "—"} / 4
              </small>
              {role && (
                <>
                  <button
                    className="link"
                    onClick={() => go("Analyst simulator")}
                  >
                    Simulator · {role.title}
                  </button>
                  <small>
                    Best technical score · {p.office?.[role.id]?.best ?? "—"} /
                    9
                  </small>
                </>
              )}
            </section>
          </div>
        </div>
      )}
    </>
  );
}
function Records({ p, save, achievements: a, go, open }: Props) {
  return (
    <>
      <Tiles
        items={[
          ["Longest streak", a.r.maxStreak, "Consecutive days"],
          ["Personal best", a.r.best, "Correct in a row without hints"],
          ["Perfect sessions", a.r.perfect, "5+ questions without hints"],
          [
            "Daily challenge",
            a.r.highestDaily === undefined ? "—" : a.r.highestDaily + " / 10",
            "Best completed score",
          ],
        ]}
      />
      <div className="learnColumns">
        <div className="stack">
          <section className="card padded stack">
            <h2>Achievements</h2>
            <small>
              Perfect sessions count from version 0.7. Earlier answers still
              count towards mastery and streaks.
            </small>
            {[...a.badges, ...a.careers].map(([title, desc, done]) => (
              <div className="inline" key={title}>
                {done ? (
                  <Medal className="positive" size={21} />
                ) : (
                  <Target className="muted" size={21} />
                )}
                <div className="grow">
                  <strong>{title}</strong>
                  <small>{desc}</small>
                </div>
                <small>{done ? "Earned" : "Open"}</small>
              </div>
            ))}
          </section>
          <section className="card padded stack">
            <h2>Topic milestones</h2>
            <small>
              {a.topicsMet.length} / {topics.length} have reached Mastered at
              least once. This record survives later score changes.
            </small>
            {a.topicsMet.map((t) => (
              <button key={t.id} className="link" onClick={() => open(t)}>
                <CheckCircle2 size={16} />
                {t.title}
              </button>
            ))}
          </section>
        </div>
        <div className="stack">
          <section className="card padded stack">
            <h2>Study routine</h2>
            <strong>{a.r.active} active days overall</strong>
            <Goal count={a.week} p={p} save={save} />
          </section>
          {(
            ["Interview mode", "Analyst simulator", "Error detection"] as const
          ).map((name, i) => (
            <section key={name} className="card padded stack">
              <button className="link" onClick={() => go(name)}>
                {name}
                <ChevronRight size={16} />
              </button>
              <small>
                {
                  [
                    "Calculation points",
                    "Technical checks",
                    "File review points",
                  ][i]
                }{" "}
                · Current / Best
              </small>
              {i === 1
                ? roles.map((role) => {
                    const day = p.office?.[role.id],
                      stats = day && summary(role, day);
                    return (
                      <div key={role.id}>
                        <strong>{role.title}</strong>
                        <small>
                          {stats && stats.done
                            ? stats.points +
                              " / " +
                              stats.done * 3 +
                              " · " +
                              stats.onTime +
                              " on time"
                            : "No current submissions"}{" "}
                          · Best {day?.best ?? "—"} / 9
                        </small>
                      </div>
                    );
                  })
                : (i === 0 ? interviews : files).map((e) => {
                    const run = p.assessments?.[e.id],
                      submitted =
                        run?.replies.filter((r) => r.elapsed !== undefined) ??
                        [];
                    const max = i === 0 ? 4 : 2;
                    return (
                      <div key={e.id}>
                        <strong>{e.title}</strong>
                        <small>
                          {run && submitted.length
                            ? score(e, run) +
                              " / " +
                              (i === 0 ? submitted.length : 2)
                            : "No current submissions"}{" "}
                          · Best {run?.best ?? "—"} / {max}
                        </small>
                      </div>
                    );
                  })}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
const tabs = ["Overview", "Skills", "Career", "Records"];
const glyphs = [ChartNoAxesCombined, Target, BriefcaseBusiness, CalendarCheck];
export function Performance(props: Props) {
  const { p, retry, now, planCard } = props;
  const [tab, set] = useState(0),
    [subject, select] = useState(0),
    [wrong, onlyWrong] = useState(false),
    [size, limit] = useState(20);
  const log = p.history.filter((a) => !wrong || !a.correct).reverse();
  return (
    <div className="analytics stack">
      <h1>Your performance</h1>
      <div className="learnTabs">
        {tabs.map((name, i) => {
          const Icon = glyphs[i];
          return (
            <button key={name} aria-pressed={tab === i} onClick={() => set(i)}>
              <Icon size={17} />
              {name}
            </button>
          );
        })}
      </div>
      {tab === 0 ? (
        <>
          <Trend p={p} now={now} />
          <div className="learnColumns">
            <div className="stack">
              <Calendar p={p} now={now} />
              {planCard}
            </div>
            <Radar
              p={p}
              now={now}
              onSelect={(i) => {
                select(i);
                set(1);
                window.scrollTo(0, 0);
              }}
            />
          </div>
          <section className="card">
            <div className="head stack">
              <div className="line">
                <h2>Question history</h2>
                <label className="inline">
                  <input
                    type="checkbox"
                    checked={wrong}
                    onChange={(e) => {
                      onlyWrong(e.target.checked);
                      limit(20);
                    }}
                  />
                  Incorrect answers only
                </label>
              </div>
              {!log.length && <p>No matching attempts yet.</p>}
            </div>
            {log.slice(0, size).map((a, i) => (
              <Review key={a.time + "-" + i} a={a} retry={() => retry(a)} />
            ))}
            {log.length > size && (
              <button className="link padded" onClick={() => limit(size + 20)}>
                Show more answers
              </button>
            )}
          </section>
        </>
      ) : tab === 1 ? (
        <Skills {...props} subject={subject} setSubject={select} />
      ) : tab === 2 ? (
        <Career {...props} />
      ) : (
        <Records {...props} />
      )}
    </div>
  );
}
