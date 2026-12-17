import { drillFor } from "./content/drills";
import { useState, useMemo } from "react";
import { Bookmark, Search } from "lucide-react";
import { bank, keyOf, prompt, formatOf } from "./content/bank";
import { areas, levels, find, topics } from "./content/academy";
import { type Profile, type Task, task, shuffle } from "./progress";
import { Review, solution } from "./Exercises";
import { DrillView } from "./DrillView";
import "./bank.css";

const filters = {
  search: "",
  module: "",
  topic: "",
  difficulty: "",
  format: "",
  progress: "",
  page: 0,
};
export function useBank() {
  const [query, set] = useState(filters);
  const [picks, select] = useState<string[]>([]);
  return {
    query,
    set,
    picks,
    select,
    forTopic: (topic: string) => set({ ...filters, topic }),
  };
}
export function Bank({
  state,
  p,
  launch,
  save,
}: {
  state: ReturnType<typeof useBank>;
  p: Profile;
  launch: (mode: string, items: Task[]) => void;
  save: (changes: Partial<Profile>) => void;
}) {
  const { query, set, picks, select } = state,
    starred = p.savedQuestions ?? [];
  const history = useMemo(() => {
    const byQuestion = new Map<string, Profile["history"]>();
    for (const a of p.history) {
      const key = keyOf(a);
      if (!byQuestion.has(key)) byQuestion.set(key, []);
      byQuestion.get(key)!.push(a);
    }
    return byQuestion;
  }, [p.history]);
  const getLog = (q: Task) => history.get(keyOf(q)) ?? [];
  const match = bank.filter((q) => {
    const t = find(q.id);
    if (
      (query.module && query.module !== areas[t.area]) ||
      (query.topic && query.topic !== t.title) ||
      (query.difficulty && query.difficulty !== levels[t.level]) ||
      (query.format && query.format !== formatOf(q))
    )
      return false;
    if (
      query.search &&
      ![prompt(q, p.currency), t.title, t.formula, areas[t.area]]
        .join(" ")
        .toLowerCase()
        .includes(query.search.trim().toLowerCase())
    )
      return false;
    switch (query.progress) {
      case "Bookmarked":
        return starred.includes(keyOf(q));
      case "Selected":
        return picks.includes(keyOf(q));
      case "Attempted":
        return getLog(q).length > 0;
      case "Unanswered":
        return !getLog(q).length;
      case "Last answer incorrect":
        return getLog(q).at(-1)?.correct === false;
      default:
        return true;
    }
  });
  const page = Math.min(
    query.page,
    Math.max(0, Math.ceil(match.length / 12) - 1),
  );
  function dropdown(
    label: string,
    key: Exclude<keyof typeof filters, "page" | "search">,
    list: string[],
  ) {
    return (
      <label>
        {label}
        <select
          value={query[key]}
          onChange={(e) =>
            set({
              ...query,
              ...(key === "module" ? { topic: "" } : {}),
              [key]: e.target.value,
              page: 0,
            })
          }
        >
          <option value="">All</option>
          {list.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
    );
  }
  function start(items: Task[]) {
    const inputs = new Map<string, number>();
    launch(
      "Question bank",
      items.map((q) => {
        const key = (q.drill && drillFor(q.drill).group) || keyOf(q);
        if (!inputs.has(key)) inputs.set(key, task(q.id).n);
        return { ...q, n: inputs.get(key)! };
      }),
    );
  }
  const toggle = (keys: string[], id: string) =>
    keys.includes(id) ? keys.filter((k) => k !== id) : [...keys, id];
  return (
    <div className="bank stack">
      <div className="line">
        <h1>Question bank</h1>
        <small>{bank.length.toLocaleString("en-GB")} questions</small>
      </div>
      <section className="card padded stack">
        <label className="bankSearch">
          <Search size={17} />
          <input
            aria-label="Search questions"
            type="search"
            placeholder="Search questions, topics or formulas"
            value={query.search}
            onChange={(e) => set({ ...query, search: e.target.value, page: 0 })}
          />
        </label>
        <div className="bankFilters">
          {dropdown("Module", "module", areas)}
          {dropdown(
            "Topic",
            "topic",
            topics
              .filter((t) => !query.module || areas[t.area] === query.module)
              .map((t) => t.title)
              .sort(),
          )}
          {dropdown("Difficulty", "difficulty", levels)}
          {dropdown("Format", "format", [...new Set(bank.map(formatOf))])}
          {dropdown("Status", "progress", [
            "Unanswered",
            "Attempted",
            "Last answer incorrect",
            "Bookmarked",
            "Selected",
          ])}
        </div>
        <div className="line">
          <button className="link" onClick={() => set(filters)}>
            Clear filters
          </button>
          <small>Numerical examples can change when you practise.</small>
        </div>
      </section>
      <div className="line bankActions">
        <strong>
          {match.length.toLocaleString("en-GB")}{" "}
          {match.length === 1 ? "result" : "results"}
        </strong>
        {picks.length > 0 ? (
          <>
            <button className="link" onClick={() => select([])}>
              Clear selection
            </button>
            <button
              className="btn"
              onClick={() =>
                start(bank.filter((q) => picks.includes(keyOf(q))))
              }
            >
              Practise selected · {picks.length}
            </button>
          </>
        ) : (
          <button
            className="btn"
            disabled={!match.length}
            onClick={() => start(shuffle(match).slice(0, 10))}
          >
            Practise mix · {Math.min(10, match.length)}
          </button>
        )}
      </div>
      <section className="card">
        {!match.length && (
          <p className="padded">
            No questions match these filters. Try clearing one or more.
          </p>
        )}
        {match.slice(page * 12, page * 12 + 12).map((q) => {
          const group = q.drill && drillFor(q.drill).group;
          const key = keyOf(q),
            t = find(q.id),
            log = getLog(q),
            last = log.at(-1),
            star = starred.includes(key);
          return (
            <article className="bankItem" key={key}>
              <div className="inline">
                <input
                  aria-label={"Select " + key}
                  type="checkbox"
                  checked={picks.includes(key)}
                  onChange={() => select(toggle(picks, key))}
                />
                <small className="grow">
                  {t.title} · {levels[t.level]} · {formatOf(q)}
                </small>
                <button
                  className="icon"
                  aria-label="Bookmark question"
                  aria-pressed={star}
                  onClick={() => save({ savedQuestions: toggle(starred, key) })}
                >
                  <Bookmark size={18} fill={star ? "currentColor" : "none"} />
                </button>
              </div>
              <p>{prompt(q, p.currency)}</p>
              <div className="line">
                <small>
                  {last ? (
                    <>
                      <span className={last.correct ? "positive" : "negative"}>
                        {last.correct ? "Correct" : "Incorrect"}
                      </span>{" "}
                      · {log.filter((a) => a.correct).length}/{log.length}{" "}
                      correct
                    </>
                  ) : (
                    "Unanswered"
                  )}
                </small>
                {group && (
                  <button
                    className="link"
                    onClick={() =>
                      start(
                        bank.filter(
                          (t) => t.drill && drillFor(t.drill).group === group,
                        ),
                      )
                    }
                  >
                    Practise full exhibit
                  </button>
                )}
                <button className="link" onClick={() => start([q])}>
                  Practise
                </button>
              </div>
              <details>
                <summary>Solution and references</summary>
                <div className="stack">
                  {q.drill && (
                    <DrillView item={q} currency={p.currency} value="" />
                  )}
                  {solution({
                    ...q,
                    currency: p.currency,
                    correct: false,
                    value: "",
                  })}
                  {log.length > 0 && (
                    <>
                      <h3>Attempt history</h3>
                      {log
                        .slice()
                        .reverse()
                        .map((a, i) => (
                          <Review key={i} a={a} retry={() => start([q])} />
                        ))}
                    </>
                  )}
                </div>
              </details>
            </article>
          );
        })}
      </section>
      {match.length > 12 && (
        <div className="line">
          <button
            className="link"
            disabled={!page}
            onClick={() => {
              set({ ...query, page: page - 1 });
              window.scrollTo(0, 0);
            }}
          >
            Previous
          </button>
          <small>
            Page {page + 1} of {Math.ceil(match.length / 12)}
          </small>
          <button
            className="link"
            disabled={(page + 1) * 12 >= match.length}
            onClick={() => {
              set({ ...query, page: page + 1 });
              window.scrollTo(0, 0);
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
