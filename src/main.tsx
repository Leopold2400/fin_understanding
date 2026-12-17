import { offlineStatus } from "./offline";
import { analystXP, workDates } from "./simulator/state";
import { Bank, useBank } from "./Bank";
import { expansion } from "./content/expansion";
import { bank, reading } from "./content/bank";
import { ListChecks } from "lucide-react";
import type { Tool } from "./finance/calculators";
import { Cases } from "./cases/Cases";
import { caseXP } from "./cases/state";
import { FolderKanban } from "lucide-react";
import { Calculator } from "lucide-react";
import { Lab } from "./lab/Lab";
import { emptyLab } from "./lab/state";
import { Bar } from "./Bar";
import { Exercise, Review, Practice } from "./Exercises";
import { Statement } from "./Statement";
import { useMemo, useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import Dexie from "dexie";
import "./style.css";
import {
  adaptive,
  adaptiveSet,
  diagnostic,
  baseline,
  plan,
  adjust,
} from "./learning/plan";
import { milestones } from "./learning/metrics";
import { Performance, DailyPlan, Goal } from "./learning/Performance";
import { Assessment } from "./assessment/Assessment";
import { assessmentXP, assessmentDates } from "./assessment/state";
import { Simulator } from "./simulator/Simulator";
import {
  MessagesSquare,
  FileSearch,
  LayoutDashboard,
  BookOpen,
  Layers,
  CalendarDays,
  ChartNoAxesCombined,
  NotebookPen,
  Bookmark,
  Settings,
  Sun,
  Moon,
  PanelLeft,
  Search,
  ArrowRight,
  ChevronRight,
  Flame,
  Zap,
  Target,
  Check,
  Clock3,
  Landmark,
  ChartPie,
  BriefcaseBusiness,
  GitMerge,
  ShieldCheck,
  Globe2,
  Menu,
  X,
  GraduationCap,
  Timer,
  Star,
  ArrowLeft,
  Download,
  Trophy,
  ArrowUpRight,
  LibraryBig,
  Medal,
  type LucideIcon,
} from "lucide-react";
import {
  areas,
  levels,
  tracks,
  paths,
  topics,
  find,
  money,
  fmt,
  type Topic,
} from "./content/academy";
import {
  initial,
  localDay,
  mastery,
  accuracy,
  streak,
  daily,
  task,
  shuffle,
  correct,
  validate,
  due,
  type Profile,
  type Task,
  type Session,
  seconds,
  type Attempt,
} from "./progress";
import { Landscape, TrophyArt } from "./Art";
const db = new Dexie("FinanceConsultingAcademy");
db.version(1).stores({ profiles: "id" });
const store = db.table("profiles");
const pages = {
  Dashboard: LayoutDashboard,
  "Learning modules": BookOpen,
  Practice: Layers,
  "Question bank": ListChecks,
  "Analyst simulator": BriefcaseBusiness,
  "Interview mode": MessagesSquare,
  "Error detection": FileSearch,
  "Consulting cases": FolderKanban,
  "Modelling lab": Calculator,
  "Daily challenge": CalendarDays,
  Performance: ChartNoAxesCombined,
  "Formula library": LibraryBig,
  Bookmarks: Bookmark,
  Notebook: NotebookPen,
  Settings,
};
type Page = keyof typeof pages;
const icons = [
  Landmark,
  ChartNoAxesCombined,
  BriefcaseBusiness,
  GitMerge,
  ChartPie,
  ShieldCheck,
  Globe2,
];
const colours = ["blue", "green", "purple", "orange", "cyan", "red", "blue"];
const duration = (t: Topic) => 4 + t.level * 2;
const byArea = (a: number) =>
  topics.filter((t) => t.area === a).sort((a, b) => a.level - b.level);
function AreaIcon({ area }: { area: number }) {
  const Icon = icons[area];
  return (
    <span className={"tile " + colours[area]}>
      <Icon size={22} />
    </span>
  );
}
function App({ data, failed }: { data: Profile; failed: boolean }) {
  const [p, set] = useState(data),
    [error, setError] = useState(failed);
  const [page, setPage] = useState<Page>("Dashboard"),
    [area, setArea] = useState(-1),
    [lesson, setLesson] = useState(""),
    [session, start] = useState<Session>(),
    [finished, finish] = useState(false);
  const [mobile, toggle] = useState(false),
    [mini, collapse] = useState(false),
    [search, query] = useState(""),
    [modal, show] = useState(""),
    dialog = useRef<HTMLDialogElement>(null);
  const bankState = useBank();
  const [offline, setOffline] = useState("Preparing offline access…");
  useEffect(() => {
    if (import.meta.env.PROD) void offlineStatus().then(setOffline);
    else
      setOffline(
        "Development server. Use the production build for offline access.",
      );
  }, []);
  const menuButton = useRef<HTMLButtonElement>(null),
    side = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (mobile) {
      side.current?.querySelector<HTMLButtonElement>(".nav.active")?.focus();
      const query = window.matchMedia("(min-width: 901px)");
      const close = () => toggle(false);
      query.addEventListener("change", close);
      wasOpen.current = true;
      return () => query.removeEventListener("change", close);
    }
    if (wasOpen.current) menuButton.current?.focus();
    wasOpen.current = false;
  }, [mobile]);
  const [note, edit] = useState(""),
    [now, tick] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => tick(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show("Search");
      }
      if (e.key === "Escape") toggle(false);
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  useEffect(() => {
    if (modal) {
      dialog.current?.showModal();
      dialog.current?.querySelector("input")?.focus();
    } else dialog.current?.close();
  }, [modal]);
  const blocked = useRef(failed);
  const [backupStatus, reportBackup] = useState("");
  function save(changes: Partial<Profile>) {
    const next = { ...p, ...changes };
    set(next);
    if (!blocked.current)
      store
        .put({ id: 1, data: next })
        .then(() => setError(false))
        .catch(() => setError(true));
  }
  function clear() {
    window.scrollTo(0, 0);
    setLesson("");
    start(undefined);
    finish(false);
    toggle(false);
    show("");
    query("");
  }
  function go(to: Page, a = -1) {
    clear();
    setArea(a);
    setPage(to);
  }
  function open(t: Topic) {
    clear();
    setPage("Learning modules");
    setArea(t.area);
    setLesson(t.id);
    save({ last: t.id });
  }
  function bookmark(id: string) {
    save({
      bookmarks: p.bookmarks.includes(id)
        ? p.bookmarks.filter((i) => i !== id)
        : [...p.bookmarks, id],
    });
  }
  function noteFor(id: string) {
    edit(id);
    show("Notebook");
  }
  const date = new Date(now),
    day = localDay(date),
    today = p.daily?.day === day ? p.daily : undefined;
  const xp =
      assessmentXP(p.assessments) +
      analystXP(p.office) +
      caseXP(p.casebook) +
      p.history.reduce((s, a) => s + a.xp, 0),
    level = 1 + Math.floor(xp / 200);
  const ordered = paths[p.track].flatMap(byArea);
  const next = ordered.find((t) => !p.completed.includes(t.id));
  const reviews = due(p, now);
  const minute = Math.floor(now / 60000);
  const picks = useMemo(
    () => plan(p, now),
    [p.history, p.track, p.assessments, p.office, minute],
  );
  const achievements = useMemo(() => milestones(p, xp, now), [p, xp, minute]);
  const train = (id?: string) => launch(adaptive, adaptiveSet(p, now, id));
  const planCard = <DailyPlan suggestions={picks} train={train} open={open} />;

  const recommended =
    p.last && !p.completed.includes(p.last)
      ? find(p.last)
      : picks[0].rank >= 72
        ? picks[0].topic
        : next || ordered[0];
  const challenge = "Daily challenge";
  function launch(mode: string, items: Task[]) {
    clear();
    if (mode === "Question bank") setPage("Question bank");
    else if (mode === challenge) setPage(challenge);
    else if (mode !== "Knowledge check") setPage("Practice");
    const s =
      mode === challenge && today
        ? today
        : {
            mode,
            items,
            start: Date.now(),
            answers: [],
            day,
            currency: p.currency,
          };
    start(s);
    finish(s.answers.length === s.items.length);
  }
  function submit(value: string, hint: boolean, responseMs: number) {
    if (!session) return;
    const { items, answers, mode, currency } = session;
    const item = items[answers.length],
      ok = correct(item, value);
    const points = ok ? (hint ? 5 : 10 + 5 * find(item.id).level) : 0;
    const a: Attempt = {
      ...item,
      value,
      responseMs,
      hint,
      time: Date.now(),
      date: localDay(),
      correct: ok,
      xp: points,
      mode,
      currency,
    };
    const results = [...answers, a];
    if (results.length === items.length)
      a.round = {
        count: results.length,
        right: results.filter((x) => x.correct).length,
        solo: results.filter((x) => x.correct && !x.hint).length,
        elapsed: Math.max(0, a.time - session.start),
      };
    const history = [...p.history, a];
    const updated = adjust(
      { ...p, history },
      { ...session, answers: results },
      a.time,
    );
    start(updated);
    const changes: Partial<Profile> = { history };
    if (mode === challenge) changes.daily = updated;
    if (
      mode === "Knowledge check" &&
      updated.answers.length === items.length &&
      updated.answers.every((r) => r.correct) &&
      !p.completed.includes(item.id)
    )
      changes.completed = [...p.completed, item.id];
    save(changes);
  }
  const dailyDone = today?.answers.length === 10;
  const remaining = Math.ceil(
    (new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate() + 1,
    ).getTime() -
      now) /
      60000,
  );
  const stats: [LucideIcon, string, string, string, string][] = [
    [Zap, "Total XP", xp.toLocaleString("en-GB"), "XP", "blue"],
    [
      Flame,
      "Daily streak",
      String(streak(p)),
      streak(p) === 1 ? "day" : "days",
      "orange",
    ],
    [Target, "Accuracy", accuracy(p.history), "", "green"],
    [
      GraduationCap,
      "Lessons completed",
      String(p.completed.length),
      "/ " + topics.length,
      "purple",
    ],
  ];
  function nav(key: Page) {
    const Icon = pages[key];
    return (
      <button
        title={key}
        key={key}
        className={"nav " + (key === page ? "active" : "")}
        onClick={() => go(key)}
        aria-current={page === key ? "page" : undefined}
      >
        <Icon size={19} />
        <span>{key}</span>
        {key === challenge && !dailyDone && <i />}
      </button>
    );
  }
  const link = (text: string, fn: () => void) => (
    <button className="link" onClick={fn}>
      {text}
      <ArrowRight size={15} />
    </button>
  );
  const mark = (id: string) => (
    <button
      type="button"
      className="icon"
      title={p.bookmarks.includes(id) ? "Remove bookmark" : "Bookmark lesson"}
      onClick={() => bookmark(id)}
    >
      <Bookmark
        size={19}
        fill={p.bookmarks.includes(id) ? "currentColor" : "none"}
      />
    </button>
  );
  function moduleRow(a: number) {
    const list = byArea(a),
      n = list.filter((t) => p.completed.includes(t.id)).length;
    return (
      <button
        className="row module"
        key={a}
        onClick={() => go("Learning modules", a)}
      >
        <AreaIcon area={a} />
        <div className="grow">
          <strong>{areas[a]}</strong>
          <small>
            {list.length} lessons <b>·</b>{" "}
            {list.reduce((s, t) => s + duration(t), 0)} min
          </small>
        </div>
        <div className="progress">
          <span>{Math.round((n / list.length) * 100)}%</span>
          <Bar value={(n / list.length) * 100} />
        </div>
        <ChevronRight className="muted" size={17} />
      </button>
    );
  }
  function lessonRow(t: Topic) {
    return (
      <div className="row" key={t.id}>
        <button className="inline grow" onClick={() => open(t)}>
          <AreaIcon area={t.area} />
          <div className="grow">
            <strong>{t.title}</strong>
            <small>
              {levels[t.level]} <b>·</b> {duration(t)} min{" "}
              {p.completed.includes(t.id) && " · Completed"}
            </small>
          </div>
        </button>
        {mark(t.id)}
        <button className="icon" title="Open lesson" onClick={() => open(t)}>
          <ChevronRight size={18} />
        </button>
      </div>
    );
  }
  function activity() {
    const dates = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now);
      d.setDate(date.getDate() - ((date.getDay() + 6) % 7) + i);
      return d;
    });
    const active = dates.filter(
      (d) =>
        p.history.some((h) => h.date === localDay(d)) ||
        assessmentDates(p.assessments).includes(localDay(d)) ||
        workDates(p.office).includes(localDay(d)) ||
        Object.values(p.casebook ?? {}).some((e) => e.credit === localDay(d)),
    );
    return (
      <section className="card padded">
        <div className="line">
          <h2>Weekly activity</h2>
          <button
            className="icon"
            title="View performance"
            onClick={() => go("Performance")}
          >
            <ArrowUpRight size={19} />
          </button>
        </div>
        <div className="week">
          {dates.map((d) => (
            <div
              key={+d}
              className={
                (active.includes(d) ? "done " : "") +
                (localDay(d) === day ? "current" : "")
              }
            >
              <small>
                {d.toLocaleDateString("en-GB", { weekday: "short" })}
              </small>
              <span>
                {active.includes(d) ? <Check size={16} /> : d.getDate()}
              </span>
            </div>
          ))}
        </div>
        <div className="foot">
          <Flame size={17} className="amber" />
          {active.length} of 7 days active this week
        </div>
        <Goal p={p} count={active.length} save={save} />
      </section>
    );
  }
  const awards = achievements.badges.filter((a) => a[2]).slice(-3);
  function insights() {
    const scores = areas
      .map((name, i) => ({
        name,
        log: p.history.filter((a) => find(a.id).area === i),
      }))
      .filter((a) => a.log.length)
      .sort((a, b) => mastery(b.log) - mastery(a.log));
    return (
      <section className="card padded stack">
        <h2>Skill insights</h2>
        {scores.length >= 2 &&
        mastery(scores[0].log) !== mastery(scores.at(-1)!.log) ? (
          <>
            <div>
              <small>Strongest subject</small>
              <strong>{scores[0].name}</strong>
            </div>
            <div>
              <small>Needs practice</small>
              <strong>{scores.at(-1)?.name}</strong>
            </div>
          </>
        ) : (
          <p>
            Practise in two subjects with different scores to see a comparison.
          </p>
        )}
        <h3>Achievements</h3>
        {awards.length > 0 ? (
          awards.map(([a]) => (
            <strong className="inline" key={a}>
              <Medal size={18} className="amber" />
              {a}
            </strong>
          ))
        ) : (
          <small>Complete your first exercise to earn a badge.</small>
        )}
      </section>
    );
  }
  function dashboard() {
    return (
      <>
        <div className="line intro">
          <h1>{p.name ? "Welcome back, " + p.name : "Learning overview"}</h1>
          <span className="muted inline">
            <CalendarDays size={16} />
            {date.toLocaleDateString("en-GB", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </span>
        </div>
        <div className="stats">
          {stats.map(([Icon, label, value, unit, c]) => (
            <div className="card stat" key={label}>
              <span className={"tile " + c}>
                <Icon size={23} />
              </span>
              <div>
                <small>{label}</small>
                <div className="num">
                  {value} <span>{unit}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="grid">
          <div className="hero">
            <Landscape />
            <div className="heroinner">
              <div className="eyebrow">
                <BookOpen size={16} />
                {p.last === recommended.id
                  ? "Continue learning"
                  : picks[0].rank >= 72
                    ? "Recommended review"
                    : "Recommended lesson"}
              </div>
              <h2>{recommended.title}</h2>
              <div className="meta">
                <span>{areas[recommended.area].split(" &")[0]}</span>
                <b>·</b>
                {levels[recommended.level]}
                <b>·</b>
                <Clock3 size={14} />
                {duration(recommended)} min
              </div>
              <button className="btn white" onClick={() => open(recommended)}>
                {p.last === recommended.id &&
                !p.completed.includes(recommended.id)
                  ? "Continue lesson"
                  : "Start lesson"}
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
          <section className="card daily padded">
            <TrophyArt />
            <div className="eyebrow">
              <Timer size={15} />
              {Math.floor(remaining / 60)}h {remaining % 60}m left
            </div>
            <h2>Daily challenge</h2>
            <p>
              {dailyDone
                ? "You scored " +
                  today?.answers.filter((a) => a.correct).length +
                  " out of 10."
                : "10 questions across all modules"}
            </p>
            <div className="inline details">
              <Clock3 size={15} />
              ~10 min <b>·</b>
              <Zap size={16} className="amber" />
              {dailyDone
                ? today?.answers.reduce((s, a) => s + a.xp, 0) + " XP"
                : "Up to 170 XP"}
            </div>
            <button
              className="btn secondary"
              onClick={() => launch(challenge, daily(day))}
            >
              {dailyDone
                ? "View results"
                : today
                  ? "Resume challenge"
                  : "Start challenge"}
              <ArrowRight size={16} />
            </button>
          </section>
        </div>
        <div className="grid lower">
          <div className="stack">
            <section className="card">
              <div className="line head">
                <h2>Learning modules</h2>
                {link("View all", () => go("Learning modules"))}
              </div>
              {paths[p.track].slice(0, 4).map(moduleRow)}
            </section>
            {planCard}
            {insights()}
          </div>
          <div className="stack">
            {activity()}
            <section className="card padded stack">
              <h2>Quick practice</h2>
              {[
                [
                  Layers,
                  "Mixed practice",
                  "5 questions",
                  () =>
                    launch(
                      "Mixed practice",
                      shuffle(topics)
                        .slice(0, 5)
                        .map((t, i) => task(t.id, i % 2 === 0)),
                    ),
                ],
                [
                  Target,
                  reviews.length ? "Review due" : "Skills diagnostic",
                  reviews.length ? reviews.length + " topics" : "14 questions",
                  () =>
                    reviews.length
                      ? launch(
                          "Review",
                          reviews.map((a) => ({
                            ...task(a.id, a.choice),
                            drill: a.drill,
                            n: (a.n % 20) + 2,
                          })),
                        )
                      : diagnose(),
                ],
              ].map(([Icon, label, sub, fn]) => {
                const I = Icon as LucideIcon;
                return (
                  <button
                    className="quick inline"
                    key={String(label)}
                    onClick={fn as () => void}
                  >
                    <I size={19} />
                    <span className="grow">
                      {String(label)}
                      <small>{String(sub)}</small>
                    </span>
                    <ChevronRight size={17} />
                  </button>
                );
              })}
            </section>
          </div>
        </div>
      </>
    );
  }
  function diagnose() {
    launch(diagnostic, baseline(p));
  }
  function modules() {
    return (
      <>
        <div className="line">
          <h1>{area < 0 ? "All modules" : areas[area]}</h1>
          {area >= 0 && link("All modules", () => go("Learning modules"))}
        </div>
        {area < 0 && (
          <details className="card additions">
            <summary className="row">
              <span className="tile">
                <BookOpen size={20} />
              </span>
              <span className="grow">
                <strong>New lessons</strong>
                <small>
                  {expansion.length} lessons across {areas.length} subjects ·{" "}
                  {expansion.filter((t) => p.completed.includes(t.id)).length}{" "}
                  completed
                </small>
              </span>
              <ChevronRight className="muted" size={18} />
            </summary>
            {expansion.map(lessonRow)}
          </details>
        )}
        <section className="card">
          {area < 0
            ? paths[p.track].map(moduleRow)
            : byArea(area).map(lessonRow)}
        </section>
      </>
    );
  }
  function reader(t: Topic) {
    const links: Record<string, Tool> = {
      break: "breakeven",
      margin: "breakeven",
      pricing: "breakeven",
      capacity: "breakeven",
      variance: "portfolio",
      sharpe: "portfolio",
      stress: "portfolio",
      expected: "portfolio",
      bond: "bonds",
      duration: "bonds",
      curve: "bonds",
      tail: "monte",
      simulation: "monte",
      statistics: "monte",
    };
    const calculator = links[t.id];
    const ref = reading(t.id);
    const ex = t.generate(10),
      m = (s: string) => money(s, t, p.currency);
    return (
      <div className="reading stack">
        <div className="line">
          <button
            className="link"
            onClick={() => go("Learning modules", t.area)}
          >
            <ArrowLeft size={16} />
            {areas[t.area]}
          </button>
          <div className="inline">
            {mark(t.id)}
            <button
              title="Take notes"
              className="icon"
              onClick={() => noteFor(t.id)}
            >
              <NotebookPen size={19} />
            </button>
          </div>
        </div>
        <section className="card article stack">
          <small>
            {levels[t.level]} · {duration(t)} min
          </small>
          <h1>{t.title}</h1>
          <p>{t.concept}</p>
          <div className="formula">{t.formula}</div>
          <h2>Worked example</h2>
          <p>{m(ex.prompt)}</p>
          <div className="example">
            <strong>
              {fmt(ex.answer)} {m(ex.unit)}
            </strong>
            <p>{m(ex.steps)}</p>
          </div>
          {t.id === "links" && <Statement currency={p.currency} />}
          {(t.area <= 3 || calculator) && (
            <button
              className="link"
              onClick={() => {
                save({
                  lab: {
                    ...(p.lab ?? emptyLab),
                    calculator,
                    selected: calculator
                      ? (p.lab ?? emptyLab).selected
                      : t.area === 0
                        ? "statements"
                        : t.area === 2
                          ? "buyout"
                          : "valuation",
                  },
                });
                go("Modelling lab");
              }}
            >
              <Calculator size={17} />
              Explore in the modelling lab
            </button>
          )}
          <h3>In practice</h3>
          <p>{t.use}</p>
          <h3>Common mistake</h3>
          <p>{m(t.pitfall)}</p>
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
          {t.prerequisite && (
            <button
              className="link"
              onClick={() => open(find(t.prerequisite!))}
            >
              <BookOpen size={16} />
              Review first · {find(t.prerequisite).title}
            </button>
          )}
          <button
            className="btn"
            onClick={() =>
              launch("Knowledge check", [task(t.id, true), task(t.id)])
            }
          >
            Start knowledge check <ArrowRight size={17} />
          </button>
          <small>
            Answer both questions correctly to complete this lesson.
          </small>
          <button
            className="link"
            onClick={() => {
              bankState.forTopic(t.title);
              go("Question bank");
            }}
          >
            <ListChecks size={17} /> Browse{" "}
            {bank.filter((q) => q.id === t.id).length} questions on this topic
          </button>
        </section>
      </div>
    );
  }
  function results(s: Session) {
    const score = s.answers.filter((a) => a.correct).length;
    const misses = s.answers.filter((a) => !a.correct);
    return (
      <div className="reading stack">
        <section className="card article stack">
          <Trophy size={36} className="amber" />
          <h1>{s.mode} complete</h1>
          <h2>
            {score} / {s.items.length} correct
          </h2>
          <p>
            {seconds(s.answers.at(-1)!.time - s.start)} elapsed · +
            {s.answers.reduce((n, a) => n + a.xp, 0)} XP
          </p>
          {s.mode === "Knowledge check" && (
            <p>
              {score === 2
                ? "Lesson completed. Your progress has been saved."
                : "Revisit the explanation and try both questions again."}
            </p>
          )}
          {s.mode === "Skills diagnostic" && (
            <p>
              {misses.length || s.answers.some((a) => a.hint)
                ? "Suggested starting point — " + picks[0].topic.title
                : "Try advanced practice next. A short diagnostic gives an initial indication only."}
            </p>
          )}
          {s.mode === diagnostic && (
            <div className="stack">
              {areas.map((name, i) => {
                const answers = s.answers.filter((a) => find(a.id).area === i);
                const focus = answers.find((a) => !a.correct || a.hint);
                return (
                  <div key={i} className="line">
                    <div className="grow">
                      <strong>{name}</strong>
                      <small>
                        {answers
                          .map((a) => levels[find(a.id).level])
                          .join(" / ")}{" "}
                        · {accuracy(answers)}
                      </small>
                      {focus && (
                        <button
                          className="link"
                          onClick={() => open(find(focus.id))}
                        >
                          Review {find(focus.id).title}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {[adaptive, diagnostic].includes(s.mode) && (
            <button className="btn" onClick={() => train()}>
              Start adaptive practice
            </button>
          )}
          {misses.length > 0 && (
            <button className="btn" onClick={() => open(find(misses[0].id))}>
              Review lesson <BookOpen size={16} />
            </button>
          )}
          {s.mode === "Knowledge check" && score === 2 && next && (
            <button className="btn" onClick={() => open(next)}>
              Next lesson <ArrowRight size={17} />
            </button>
          )}
          {s.mode === "Question bank" && (
            <button className="btn" onClick={() => go("Question bank")}>
              Back to question bank
            </button>
          )}
          <button className="btn secondary" onClick={() => go("Dashboard")}>
            Back to dashboard
          </button>
        </section>
        <section className="card">
          <div className="head">
            <h2>Answer review</h2>
          </div>
          {s.answers.map((a, i) => (
            <Review key={i} a={a} retry={() => retry(a)} />
          ))}
        </section>
      </div>
    );
  }
  function retry(a: Attempt) {
    launch("Follow-up", [
      { id: a.id, drill: a.drill, n: (a.n % 20) + 2, choice: false },
    ]);
  }
  const [filter, filterBy] = useState("");
  function library() {
    return (
      <>
        <h1>{page}</h1>
        {page === "Formula library" && (
          <input
            placeholder="Filter by topic or formula"
            value={filter}
            onChange={(e) => filterBy(e.target.value)}
          />
        )}
        <section className="card">
          {page === "Formula library"
            ? topics
                .filter((t) =>
                  (t.title + t.formula + areas[t.area])
                    .toLowerCase()
                    .includes(filter.toLowerCase()),
                )
                .map((t) => (
                  <button key={t.id} className="row" onClick={() => open(t)}>
                    <AreaIcon area={t.area} />
                    <div className="grow">
                      <strong>{t.title}</strong>
                      <p className="mono">{t.formula}</p>
                    </div>
                    <ChevronRight size={17} />
                  </button>
                ))
            : page === "Bookmarks"
              ? p.bookmarks.map((i) => lessonRow(find(i)))
              : Object.entries(p.notes).map(([id, v]) => (
                  <button key={id} onClick={() => noteFor(id)} className="row">
                    <div>
                      <strong>{find(id).title}</strong>
                      <p style={{ whiteSpace: "pre-wrap" }}>{v}</p>
                    </div>
                  </button>
                ))}
        </section>
        {page === "Notebook" && (
          <button className="btn fit" onClick={() => noteFor(recommended.id)}>
            Add lesson note <NotebookPen size={17} />
          </button>
        )}
        {page === "Bookmarks" && !p.bookmarks.length && (
          <div className="card article stack">
            <Bookmark />
            <h2>Keep useful lessons close</h2>
            <p>Select the bookmark icon beside any lesson to save it here.</p>
            {link("Explore lessons", () => go("Learning modules"))}
          </div>
        )}
      </>
    );
  }
  function performance() {
    return (
      <Performance
        p={p}
        save={save}
        open={open}
        train={train}
        retry={retry}
        now={now}
        achievements={achievements}
        planCard={planCard}
        go={go}
      />
    );
  }
  function settings() {
    return (
      <div className="reading stack">
        <h1>Settings</h1>
        <section className="card article stack">
          <label>
            First name
            <input
              maxLength={24}
              placeholder="Optional"
              value={p.name}
              onChange={(e) => save({ name: e.target.value })}
            />
          </label>
          <label>
            Career focus
            <select
              value={p.track}
              onChange={(e) =>
                save({ track: +e.target.value, last: undefined })
              }
            >
              {tracks.map((t, i) => (
                <option value={i} key={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <small>
            Updates your suggested topics and career plan in Performance. Every
            lesson remains open.
          </small>
          <label>
            Example currency
            <select
              value={p.currency}
              onChange={(e) => save({ currency: e.target.value })}
            >
              <option value="£">GBP — Pound sterling</option>
              <option value="€">EUR — Euro</option>
              <option value="$">USD — US dollar</option>
            </select>
          </label>
          <small>
            Illustrative amounts keep the same magnitude. Currency trading cases
            keep their original quotes.
          </small>
          <label className="inline">
            <input
              type="checkbox"
              checked={p.dark}
              onChange={() => save({ dark: !p.dark })}
            />
            Dark theme
          </label>
        </section>
        <section className="card article stack">
          <h2>Offline access</h2>
          <p role="status">{offline}</p>
          <h2>Local progress</h2>
          <p>
            Data stays in this browser. Download a backup before moving the
            file, switching browsers or clearing site data.
          </p>
          <button
            className="btn"
            onClick={() => {
              const a = document.createElement("a");
              a.href = URL.createObjectURL(
                new Blob([JSON.stringify(p)], { type: "application/json" }),
              );
              a.download = "academy-" + day + ".json";
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 1000);
            }}
          >
            <Download size={17} />
            Export progress
          </button>
          <label>
            Restore from a backup
            <input
              type="file"
              accept=".json"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                e.target.value = "";
                reportBackup("");
                try {
                  const next = JSON.parse(await f.text());
                  if (!validate(next)) throw Error();
                  if (
                    confirm(
                      "Replace your current progress and notes with this backup?",
                    )
                  ) {
                    try {
                      await store.put({ id: 1, data: next });
                    } catch {
                      reportBackup(
                        "Restore failed. Check browser storage permissions and free space. Your current progress is unchanged.",
                      );
                      return;
                    }
                    blocked.current = false;
                    setError(false);
                    set(next);
                    reportBackup("Backup restored and saved on this device.");
                  }
                } catch {
                  alert(
                    "This is not a valid Academy backup. Your progress has not changed.",
                  );
                }
              }}
            />
          </label>
          {backupStatus && <p role="status">{backupStatus}</p>}
        </section>
      </div>
    );
  }
  const matched = ordered.filter((t) =>
    (t.title + " " + areas[t.area] + " " + t.formula + " " + t.concept)
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const content =
    session?.mode === challenge && session.day !== day ? (
      <div className="card article stack">
        <h2>A new challenge is available</h2>
        <p>Your previous attempts are saved in Performance.</p>
        <button className="btn" onClick={() => launch(challenge, daily(day))}>
          Start today’s challenge
        </button>
      </div>
    ) : session ? (
      finished ? (
        <>{results(session)}</>
      ) : (
        <Exercise
          s={session}
          onSubmit={submit}
          leave={() =>
            go(
              session.mode === "Knowledge check"
                ? "Learning modules"
                : session.mode === "Question bank"
                  ? "Question bank"
                  : "Dashboard",
              session.mode === "Knowledge check"
                ? find(session.items[0].id).area
                : -1,
            )
          }
          finish={() => finish(true)}
          mark={mark}
          noteFor={noteFor}
          now={now}
        />
      )
    ) : lesson ? (
      reader(find(lesson))
    ) : page === "Dashboard" ? (
      dashboard()
    ) : page === "Learning modules" ? (
      modules()
    ) : page === "Modelling lab" ? (
      <Lab
        state={p.lab ?? emptyLab}
        save={(lab) => save({ lab })}
        currency={p.currency}
      />
    ) : page === "Interview mode" || page === "Error detection" ? (
      <Assessment
        key={page}
        audit={page === "Error detection"}
        data={p.assessments ?? {}}
        save={(assessments) => save({ assessments })}
        lesson={(id) => open(find(id))}
        now={now}
      />
    ) : page === "Analyst simulator" ? (
      <Simulator
        office={p.office ?? {}}
        save={(office) => save({ office })}
        lesson={(id) => open(find(id))}
      />
    ) : page === "Consulting cases" ? (
      <Cases data={p.casebook ?? {}} save={(casebook) => save({ casebook })} />
    ) : page === "Question bank" ? (
      <Bank state={bankState} p={p} launch={launch} save={save} />
    ) : page === "Practice" ? (
      <Practice
        planCard={planCard}
        p={p}
        launch={launch}
        diagnose={diagnose}
        openCases={() => go("Consulting cases")}
      />
    ) : page === challenge ? (
      <div className="reading card article stack">
        <Trophy className="amber" size={40} />
        <h1>Daily challenge</h1>
        <p>
          Ten questions from seven subjects, from beginner to expert. Today’s
          set resets at local midnight. Time includes breaks.
        </p>
        <strong>{today?.answers.length || 0} / 10 answered</strong>
        <Bar value={(today?.answers.length || 0) * 10} />
        <button className="btn" onClick={() => launch(challenge, daily(day))}>
          {dailyDone
            ? "View results"
            : today
              ? "Resume challenge"
              : "Start challenge"}
          <ArrowRight size={17} />
        </button>
      </div>
    ) : page === "Settings" ? (
      settings()
    ) : page === "Performance" ? (
      performance()
    ) : (
      library()
    );
  return (
    <div
      className={
        "app " +
        (p.dark ? "dark " : "") +
        (mini ? "mini " : "") +
        (mobile ? "mobile" : "")
      }
    >
      {mobile && (
        <button
          className="overlay"
          aria-label="Close navigation"
          onClick={() => toggle(false)}
        />
      )}
      <a className="skip" href="#content" inert={mobile}>
        Skip to content
      </a>
      <aside id="sidebar" ref={side}>
        <button className="brand inline" onClick={() => go("Dashboard")}>
          <svg width="37" height="37" viewBox="0 0 40 40" aria-hidden="true">
            <path fill="#559cff" d="M1 34L17 5h8L9 34z" />
            <path fill="#fff" d="M13 34L26 10l5 8-9 16zm13 0 7-12 6 12z" />
          </svg>
          <div>
            Finance &amp; Consulting<span>Academy</span>
          </div>
        </button>
        <nav>
          <h4>Workspace</h4>
          {(
            [
              "Dashboard",
              "Learning modules",
              "Practice",
              "Question bank",
              "Analyst simulator",
              "Interview mode",
              "Error detection",
              "Consulting cases",
              "Modelling lab",
              challenge,
              "Performance",
            ] as Page[]
          ).map(nav)}
          <h4>Resources</h4>
          {(["Formula library", "Bookmarks", "Notebook"] as Page[]).map(nav)}
        </nav>
        <div className="bottom">
          <button className="level" onClick={() => go("Performance")}>
            <div className="inline">
              <span className="hex">
                <Star size={16} fill="currentColor" />
              </span>
              <strong>Level {level}</strong>
            </div>
            <Bar value={(xp % 200) / 2} />
            <small>{xp % 200} / 200 XP to next level</small>
          </button>
          {nav("Settings")}
        </div>
      </aside>
      <div className="workspace" inert={mobile}>
        <header>
          <div className="inline">
            <button
              className="icon desktop"
              title="Toggle sidebar"
              onClick={() => collapse(!mini)}
            >
              <PanelLeft size={19} />
            </button>
            <button
              className="icon hamburger"
              aria-label="Menu"
              ref={menuButton}
              aria-expanded={mobile}
              aria-controls="sidebar"
              onClick={() => toggle(true)}
            >
              <Menu size={21} />
            </button>
            <span className="sep" />
            <strong>{page}</strong>
          </div>
          <div className="inline tools">
            <button
              className="search inline"
              aria-keyshortcuts="Control+k Meta+k"
              onClick={() => show("Search")}
            >
              <Search size={16} />
              <span>Search academy</span>
              <kbd>{/Mac/.test(navigator.platform) ? "⌘ K" : "Ctrl K"}</kbd>
            </button>
            <button
              className="icon"
              title={p.dark ? "Light theme" : "Dark theme"}
              onClick={() => save({ dark: !p.dark })}
            >
              {p.dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <span className="sep" />
            <button
              className="avatar"
              aria-label="Profile settings"
              title="Profile settings"
              onClick={() => go("Settings")}
            >
              {p.name.trim().slice(0, 1).toUpperCase() || "A"}
            </button>
          </div>
        </header>
        <main id="content" tabIndex={-1}>
          {error && (
            <div role="alert" className="example">
              Browser storage unavailable. Export your progress from Settings
              before closing. If your stored profile is damaged, restoring a
              valid backup can recover saving.
            </div>
          )}
          {content}
        </main>
      </div>
      <dialog ref={dialog} onClose={() => show("")}>
        <div className="stack">
          <div className="line">
            <h2>{modal}</h2>
            <button className="icon" title="Close" onClick={() => show("")}>
              <X size={20} />
            </button>
          </div>
          {modal === "Search" && (
            <>
              <input
                autoFocus
                placeholder="Search lessons, modules or formulas"
                value={search}
                onChange={(e) => query(e.target.value)}
              />
              <div>
                {matched.length ? matched.map(lessonRow) : "No lessons found."}
              </div>
            </>
          )}
          {modal === "Notebook" && note && (
            <form
              key={note}
              className="stack"
              onSubmit={(e) => {
                e.preventDefault();
                const notes = { ...p.notes },
                  text = String(
                    new FormData(e.currentTarget).get("body"),
                  ).trim();
                if (text) notes[note] = text;
                else delete notes[note];
                save({ notes });
                show("");
              }}
            >
              <select
                aria-label="Lesson"
                value={note}
                onChange={(e) => edit(e.target.value)}
              >
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
              <textarea
                name="body"
                aria-label="Note"
                placeholder="Write a note..."
                rows={7}
                defaultValue={p.notes[note]}
              />
              <small>Save a blank note to remove it.</small>
              <button className="btn">Save note</button>
            </form>
          )}
        </div>
      </dialog>
    </div>
  );
}

async function boot() {
  let data = initial,
    failed = false;
  try {
    const row = await store.get(1);
    if (row) {
      if (!validate(row.data)) throw Error();
      data = row.data;
    }
  } catch {
    failed = true;
  }
  createRoot(document.getElementById("root")!).render(
    <App data={data} failed={failed} />,
  );
}
boot();
