import { roles, type Role, type Request } from "./briefs";

export const opening = 8 * 60 + 30;
export const schedule = [
  { received: "08:21", due: 630, cost: 90 },
  { received: "08:13", due: 780, cost: 130 },
  { received: "08:27", due: 960, cost: 160 },
];
export const enquiry = 30;
export const clock = (minute: number) =>
  String(Math.floor(minute / 60)).padStart(2, "0") +
  ":" +
  String(minute % 60).padStart(2, "0");
export type Draft = {
  values: string[];
  choice: number;
  note: string;
  extra: boolean;
  criteria: boolean[];
  sent?: number;
};
export type Day = {
  messages: Draft[];
  credit: boolean[][];
  dates: string[];
  best?: number;
  completed: number;
};
export type Office = Record<string, Day>;
const unchecked = () => [false, false, false];
export function newDay(previous?: Day): Day {
  return {
    messages: schedule.map(() => ({
      values: ["", ""],
      choice: -1,
      note: "",
      extra: false,
      criteria: unchecked(),
    })),
    credit: previous?.credit ?? schedule.map(unchecked),
    dates: previous?.dates ?? [],
    best: previous?.best,
    completed: previous?.completed ?? 0,
  };
}
export const clockNow = (day: Day) =>
  opening +
  day.messages.reduce(
    (total, m, i) =>
      total + (m.sent ? schedule[i].cost : 0) + (m.extra ? enquiry : 0),
    0,
  );
export const numberInput = (v: string) =>
  /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v.trim()) && Number.isFinite(Number(v));
export const ready = (m: Draft) =>
  m.values.every(numberInput) &&
  m.choice >= 0 &&
  m.choice <= 2 &&
  m.note.trim().length > 0;
export function grade(request: Request, m: Draft) {
  return [
    ...request.checks.map(
      ([, answer], i) =>
        numberInput(m.values[i]) &&
        Math.abs(Number(m.values[i]) - answer) <= 0.005000001,
    ),
    m.choice === 0,
  ];
}
export const count = (arr: boolean[]) => arr.filter(Boolean).length;
export function summary(role: Role, day: Day) {
  const scores = day.messages.map((m, i) =>
    m.sent ? count(grade(role.tasks[i], m)) : 0,
  );
  const points = scores.reduce((a, b) => a + b, 0);
  const onTime = day.messages.filter(
    (m, i) => m.sent && m.sent <= schedule[i].due,
  ).length;
  const done = day.messages.filter((m) => m.sent).length;
  const met = day.messages.reduce(
    (n, m) => n + (m.sent ? count(m.criteria) : 0),
    0,
  );
  const review = role.skills
    .map((skill, i) => ({
      skill,
      score: scores[i],
      topic: role.tasks[i].topic,
    }))
    .filter((s) => s.score < 3);
  return { scores, points, onTime, done, met, review };
}
export function edit(day: Day, index: number, patch: Partial<Draft>): Day {
  const old = day.messages[index];
  const next = old.sent
    ? { ...old, criteria: patch.criteria ?? old.criteria }
    : { ...old, ...patch, extra: old.extra || !!patch.extra, sent: undefined };
  return {
    ...day,
    messages: day.messages.map((m, i) => (i === index ? next : m)),
  };
}
export function send(role: Role, day: Day, index: number, date: string): Day {
  const m = day.messages[index];
  if (m.sent || !ready(m)) return day;
  const marks = grade(role.tasks[index], m);
  const next: Day = {
    ...day,
    messages: day.messages.map((draft, i) =>
      i === index ? { ...m, sent: clockNow(day) + schedule[i].cost } : draft,
    ),
    credit: day.credit.map((credits, i) =>
      i === index ? credits.map((earned, k) => earned || marks[k]) : credits,
    ),
    dates: day.dates.includes(date) ? day.dates : [...day.dates, date],
  };
  const result = summary(role, next);
  if (result.done === 3) {
    next.best = Math.max(day.best ?? 0, result.points);
    next.completed++;
  }
  return next;
}
export const dayXP = (day: Day) => 10 * count(day.credit.flat());
export const analystXP = (office?: Office) =>
  Object.values(office ?? {}).reduce((s, d) => s + dayXP(d), 0);
export const workDates = (office?: Office) =>
  Object.values(office ?? {}).flatMap((d) => d.dates);
const booleans = (a: boolean[]) =>
  Array.isArray(a) && a.length === 3 && a.every((b) => typeof b === "boolean");
export function validOffice(office: Office) {
  return (
    !!office &&
    typeof office === "object" &&
    !Array.isArray(office) &&
    Object.entries(office).every(([key, day]) => {
      if (
        !roles.some((r) => r.id === key) ||
        !day ||
        !Array.isArray(day.messages) ||
        day.messages.length !== 3 ||
        !Array.isArray(day.credit) ||
        day.credit.length !== 3 ||
        !day.credit.every(booleans) ||
        !Array.isArray(day.dates) ||
        !day.dates.every(
          (d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d),
        ) ||
        !Number.isInteger(day.completed) ||
        day.completed < 0
      )
        return false;
      if (
        day.completed === 0
          ? day.best !== undefined
          : day.best === undefined ||
            !Number.isInteger(day.best) ||
            day.best < 0 ||
            day.best > 9
      )
        return false;
      return day.messages.every(
        (m, i) =>
          m &&
          Array.isArray(m.values) &&
          m.values.length === 2 &&
          m.values.every((s) => typeof s === "string" && s.length <= 30) &&
          typeof m.note === "string" &&
          m.note.length <= 3000 &&
          Number.isInteger(m.choice) &&
          m.choice >= -1 &&
          m.choice <= 2 &&
          typeof m.extra === "boolean" &&
          booleans(m.criteria) &&
          (m.sent === undefined ||
            (Number.isInteger(m.sent) &&
              m.sent >= opening + schedule[i].cost &&
              m.sent <= opening + 470 &&
              ready(m))),
      );
    })
  );
}
