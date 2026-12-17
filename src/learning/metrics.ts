import { find, topics, tracks } from "../content/academy";
import { drillFor, numeric, unpack } from "../content/drills";
import { formatOf } from "../content/bank";
import { assessmentDates } from "../assessment/state";
import { workDates } from "../simulator/state";
import { localDay, type Profile, type Attempt } from "../progress";
import { group, mastery, evidence, DAY } from "./mastery";

export const average = (values: number[]) =>
  values.length ? values.reduce((s, n) => s + n, 0) / values.length : undefined;
export const meanTime = (log: Attempt[]) =>
  average(
    log.flatMap((a) => (a.responseMs === undefined ? [] : [a.responseMs])),
  );
export function shift(date: Date, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}
export const monday = (d: Date) => shift(d, -((d.getDay() + 6) % 7));
export function activityMap(p: Profile) {
  const counts = new Map<string, number>();
  for (const a of p.history) counts.set(a.date, (counts.get(a.date) ?? 0) + 1);
  for (const d of [
    ...assessmentDates(p.assessments),
    ...workDates(p.office),
    ...Object.values(p.casebook ?? {}).map((c) => c.credit),
  ])
    if (d && !counts.has(d)) counts.set(d, 0);
  return counts;
}
export function longest(dates: string[]) {
  let current = 0,
    best = 0,
    previous = 0;
  for (const d of [...new Set(dates)].sort()) {
    const stamp = Date.parse(d);
    current = stamp - previous === DAY ? current + 1 : 1;
    previous = stamp;
    best = Math.max(best, current);
  }
  return best;
}
export function weekCount(counts: Map<string, number>, now: number) {
  const start = monday(new Date(now));
  return Array.from({ length: 7 }, (_, i) =>
    counts.has(localDay(shift(start, i))),
  ).filter(Boolean).length;
}
export function trend(log: Attempt[], now: number, length: number) {
  const end = new Date(now);
  return Array.from({ length }, (_, i) => {
    const d = shift(end, i - length + 1),
      day = localDay(d);
    d.setHours(23, 59, 59, 999);
    const prior = log.filter((a) => a.date <= day);
    const today = prior.filter((a) => a.date === day);
    return {
      day,
      count: today.length,
      accuracy: today.length
        ? Math.round(
            (today.filter((a) => a.correct).length * 100) / today.length,
          )
        : undefined,
      mastery: prior.length ? mastery(prior, Math.min(+d, now)) : undefined,
    };
  });
}
export function period(log: Attempt[], now: number, length: number) {
  const date = new Date(now);
  const start = localDay(shift(date, 1 - length)),
    end = localDay(date),
    before = localDay(shift(date, 1 - length * 2));
  const current = log.filter((a) => a.date >= start && a.date <= end);
  const previous = log.filter((a) => a.date >= before && a.date < start);
  const pct = (rows: Attempt[]) =>
    (rows.filter((a) => a.correct).length * 100) / rows.length;
  const delta =
    current.length && previous.length
      ? Math.round(pct(current) - pct(previous))
      : undefined;
  return { current, previous, delta };
}
export function mistake(
  a: Pick<Attempt, "id" | "n" | "choice" | "drill" | "correct" | "value">,
) {
  if (a.correct) return undefined;
  const drill = a.drill ? drillFor(a.drill) : undefined;
  if (a.choice || (drill && !numeric(drill))) return formatOf(a);
  const values = drill ? unpack(a.value) : [a.value];
  const expected = drill
    ? drill.build(a.n).answers.map(Number)
    : [find(a.id).generate(a.n).answer];
  for (const [i, n] of expected.entries()) {
    const v = Number(values[i]);
    if (!Number.isFinite(v) || Math.abs(n - v) <= 0.005000001) continue;
    const matches = (x: number) => Math.abs(v - x) <= 0.005000001;
    if (!drill) {
      if (a.id === "bridge" && matches(120))
        return "Enterprise versus equity value";
      if (a.id === "bridge" && matches(n - 8)) return "Excess cash omitted";
      if (a.id === "time" && matches((10 * a.n) / 1.08))
        return "Discount period";
      if (a.id === "terminal" && matches(n / 1.02))
        return "Terminal cash flow timing";
      if (a.id === "policy" && matches(25 + a.n))
        return "Headline versus surprise";
      if (a.id === "policy" && v !== 0 && matches(n / 100))
        return "Basis points";
      if (a.id === "wacc" && matches(11 - (5 * (20 + 2 * a.n)) / 100))
        return "Interest tax shield";
      if (a.id === "fx" && matches(5 * a.n * 1.25))
        return "Exchange rate direction";
    }
    if (!v || !n) continue;
    if (Math.abs(v + n) <= 0.005000001) return "Reversed sign";
    if (
      [100, 0.01, 1000, 0.001, 1e6, 1e-6].some(
        (f) => Math.abs(v - n * f) <= Math.min(0.005, Math.abs(v) * 0.005),
      )
    )
      return "Possible unit or percentage error";
    if (Math.abs(v - n) < 0.05 && Math.abs(v - Number(n.toFixed(1))) < 1e-9)
      return "Possible early rounding";
  }
  return "Other calculation";
}
export function patterns(log: Attempt[]) {
  const map = new Map<string, Attempt[]>();
  for (const a of log) {
    const tag = mistake(a);
    if (tag) {
      if (!map.has(tag)) map.set(tag, []);
      map.get(tag)!.push(a);
    }
  }
  return Array.from(map, ([tag, rows]) => ({ tag, rows })).sort(
    (a, b) => b.rows.length - a.rows.length,
  );
}

type Path = { interview: string; role?: string; skills: [string, string][] };
const reporting: [string, string] = [
  "Financial statements",
  "links working deferred",
];
const valuation: [string, string] = ["DCF valuation", "fcff wacc terminal"];
const deal: [string, string] = ["Deal economics", "bridge synergy eps"];
const credit: [string, string] = [
  "Credit and liquidity",
  "credit liquid quick",
];
const portfolio: [string, string] = [
  "Portfolio analysis",
  "expected variance sharpe",
];
const economic: [string, string] = ["Market drivers", "policy fx cycle"];
const buyout: [string, string] = ["Buyout mechanics", "sources sweep irr"];
export const pathsByCareer: Record<number, Path> = {
  1: {
    interview: "bank",
    role: "banking",
    skills: [
      reporting,
      valuation,
      deal,
      buyout,
      ["Comparable companies", "comps precedents pitch"],
    ],
  },
  2: {
    interview: "buyout",
    role: "private",
    skills: [
      buyout,
      ["Return drivers", "leverage exitbridge downside"],
      valuation,
      reporting,
      ["Deal screening", "entry diligence hurdle"],
    ],
  },
  3: {
    interview: "strategy",
    role: "strategy",
    skills: [
      ["Profitability", "margin break pricing"],
      ["Market opportunity", "sizing entrymarket retention"],
      ["Operations", "buy capacity transformation"],
      ["Investment decisions", "time npv synergy"],
      economic,
    ],
  },
  4: {
    interview: "bank",
    role: "corporate",
    skills: [
      reporting,
      valuation,
      ["Capital allocation", "npv time capex"],
      ["Funding", "issuance leverage fcfe"],
      ["Operating decisions", "margin buy break"],
    ],
  },
  5: {
    interview: "riskdesk",
    role: "risk",
    skills: [
      credit,
      portfolio,
      ["Tail exposure", "tail stress simulation"],
      ["Rates and hedging", "duration options fxforward"],
      economic,
    ],
  },
  6: {
    interview: "news",
    role: "asset",
    skills: [
      portfolio,
      valuation,
      economic,
      ["Fixed income", "duration curve bond"],
      ["Equity selection", "equities comps bridge"],
    ],
  },
  7: {
    interview: "quant",
    skills: [
      portfolio,
      ["Statistical risk", "statistics tail simulation"],
      ["Derivatives", "options fxforward commodity"],
      ["Rates", "bond curve duration"],
      ["Stress testing", "stress credit downside"],
    ],
  },
};
export function career(p: Profile, track: number, now: number) {
  const path = pathsByCareer[track];
  const logs = group(p.history);
  const skills = path.skills
    .map(([name, ids]) => {
      const parts = ids.split(" ").map((id) => ({
        t: find(id),
        score: evidence(logs.get(id) ?? [], now)?.score,
        log: logs.get(id) ?? [],
      }));
      const count = parts.filter((s) => s.log.length).length,
        log = parts.flatMap((s) => s.log);
      const dates = new Set(log.map((a) => a.date)).size;
      const score =
        count === parts.length && dates >= 2 && log.length >= 6
          ? mastery(log, now)
          : undefined;
      const target = parts
        .slice()
        .sort((a, b) => (a.score ?? -1) - (b.score ?? -1))[0].t;
      return { name, parts, score, target, count, dates, attempts: log.length };
    })
    .sort((a, b) => (a.score ?? -1) - (b.score ?? -1) || b.count - a.count);
  const rated = skills.flatMap((s) => (s.score === undefined ? [] : [s.score]));
  return {
    path,
    skills,
    rated: rated.length,
    score:
      rated.length === skills.length ? Math.round(average(rated)!) : undefined,
  };
}
export function records(p: Profile) {
  const counts = activityMap(p);
  const maxStreak = longest([...counts.keys()]);
  let run = 0,
    best = 0,
    perfect = 0,
    highestDaily: number | undefined;
  const daily = new Map<string, number[]>();
  for (const a of p.history) {
    run = a.correct && !a.hint ? run + 1 : 0;
    best = Math.max(best, run);
    if (a.round && a.round.count >= 5 && a.round.solo === a.round.count)
      perfect++;
    if (a.mode === "Daily challenge") {
      const arr = daily.get(a.date) ?? [];
      arr.push(Number(a.correct));
      daily.set(a.date, arr);
      if (arr.length === 10)
        highestDaily = Math.max(
          highestDaily ?? 0,
          arr.reduce((s, n) => s + n, 0),
        );
    }
  }
  return { maxStreak, best, perfect, highestDaily, active: counts.size };
}
export function milestones(p: Profile, xp: number, now: number) {
  const r = records(p);
  const badges: [string, string, boolean][] = [
    ["First steps", "Submit a practice or lesson answer", !!p.history.length],
    ["Lesson complete", "Pass both checks in a lesson", !!p.completed.length],
    [
      "Client adviser",
      "Complete a consulting case",
      Object.values(p.casebook ?? {}).some((e) => e.done || e.replay),
    ],
    [
      "First workday",
      "Finish a simulated workday",
      Object.values(p.office ?? {}).some((d) => d.completed > 0),
    ],
    ["On a roll", "Study for three consecutive days", r.maxStreak >= 3],
    ["Century club", "Earn 100 XP", xp >= 100],
    [
      "Daily finisher",
      "Finish a daily challenge",
      r.highestDaily !== undefined,
    ],
    [
      "Perfect session",
      "Get five or more right in a full session without hints",
      r.perfect > 0,
    ],
    [
      "Consistent analyst",
      "Study for seven consecutive days",
      r.maxStreak >= 7,
    ],
    [
      "Model reviewer",
      "Earn full marks on three different error files",
      Object.values(p.assessments ?? {}).filter(
        (a) => a.credits.length === 1 && a.best === 2,
      ).length >= 3,
    ],
  ];
  const logs = group(p.history);
  const topicsMet = topics.flatMap((t) => {
    const log = logs.get(t.id) ?? [];
    const reached = log.some(
      (a, i) =>
        i >= 5 &&
        a.correct &&
        evidence(log.slice(Math.max(0, i - 11), i + 1), a.time)!.score >= 85,
    );
    return reached ? [t] : [];
  });
  const careers = tracks.slice(1).map((name, i): [string, string, boolean] => {
    const path = pathsByCareer[i + 1];
    const covered = path.skills.every(([, ids]) =>
      ids
        .split(" ")
        .every((id) => logs.get(id)?.some((a) => a.correct && !a.hint)),
    );
    return [
      name,
      "Answer all 15 core topics correctly without hints and score at least 3/4 in the linked interview",
      covered && (p.assessments?.[path.interview]?.best ?? 0) >= 3,
    ];
  });
  return {
    badges,
    careers,
    topicsMet,
    week: weekCount(activityMap(p), now),
    r,
  };
}
