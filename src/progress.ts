import { group, reviewAt } from "./learning/mastery";
export { mastery } from "./learning/mastery";
import {
  assessmentDates,
  validAssessments,
  type Assessments,
} from "./assessment/state";
import { validOffice, workDates, type Office } from "./simulator/state";
import { bank, keyOf } from "./content/bank";
import { drillFor, grade, isReady } from "./content/drills";
import { validCases, type Casebook } from "./cases/state";
import { validLab, type LabState } from "./lab/state";
import { find, topics, paths } from "./content/academy";
export type Task = { drill?: string; id: string; n: number; choice: boolean };
export type Attempt = Task & {
  responseMs?: number;
  round?: { count: number; right: number; solo: number; elapsed: number };
  time: number;
  date: string;
  correct: boolean;
  hint: boolean;
  value: string;
  xp: number;
  mode: string;
  currency: string;
};
export type Session = {
  mode: string;
  items: Task[];
  answers: Attempt[];
  start: number;
  day: string;
  currency: string;
};
export type Profile = {
  weeklyGoal?: number;
  name: string;
  track: number;
  currency: string;
  dark: boolean;
  history: Attempt[];
  bookmarks: string[];
  completed: string[];
  notes: Record<string, string>;
  daily?: Session;
  last?: string;
  lab?: LabState;
  casebook?: Casebook;
  office?: Office;
  assessments?: Assessments;
  savedQuestions?: string[];
};
export const initial: Profile = {
  name: "",
  track: 0,
  currency: "£",
  dark: false,
  history: [],
  bookmarks: [],
  completed: [],
  notes: {},
};
export function localDay(d = new Date()) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function streak(p: Profile, now = new Date()) {
  const days = new Set([
    ...p.history.map((a) => a.date),
    ...workDates(p.office),
    ...assessmentDates(p.assessments),
  ]);
  for (const entry of Object.values(p.casebook ?? {}))
    if (entry.credit) days.add(entry.credit);
  const date = new Date(now);
  if (!days.has(localDay(date))) date.setDate(date.getDate() - 1);
  let i = 0;
  while (days.has(localDay(date))) {
    i++;
    date.setDate(date.getDate() - 1);
  }
  return i;
}
export function random(seed: number) {
  let s = seed | 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
export function shuffle<T>(arr: T[], rnd = Math.random) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export function task(id: string, choice = false, rnd = Math.random): Task {
  return { id, choice, n: 2 + Math.floor(rnd() * 20) };
}
export function daily(day: string) {
  const rnd = random(Number(day.replaceAll("-", "")));
  const areas = shuffle(paths[0], rnd);
  return Array.from({ length: 10 }, (_, i) => {
    const choices = topics.filter(
      (t) => t.area === areas[i % 7] && t.level === Math.floor(i * 0.4),
    );
    const t = choices[Math.floor(rnd() * choices.length)];
    return task(t.id, i % 2 === 1, rnd);
  });
}
export function options(t: Task) {
  return shuffle(find(t.id).choices, random(t.n * 127));
}
export function correct(t: Task, answer: string) {
  if (t.drill) return grade(t.drill, t.n, answer);
  const topic = find(t.id);
  if (t.choice) return answer === topic.choices[0];
  const expected = topic.generate(t.n);
  return (
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(answer.trim()) &&
    Math.abs(Number(answer) - expected.answer) <=
      (expected.unit === "jobs" ? 0 : 0.0050000001)
  );
}
export function accuracy(list: Attempt[]) {
  return list.length
    ? Math.round((list.filter((a) => a.correct).length / list.length) * 100) +
        "%"
    : "—";
}
export function due(p: Profile, now = Date.now()) {
  return Array.from(group(p.history).values())
    .filter((log) => reviewAt(log) <= now)
    .map((log) => log.at(-1)!)
    .sort((a, b) => Number(a.correct) - Number(b.correct) || a.time - b.time);
}
const natural = (x: number) => Number.isSafeInteger(x) && x >= 0;
const currency = (c: string) => ["£", "€", "$"].includes(c);
const calendarDay = (s: string) =>
  typeof s === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  Number.isFinite(Date.parse(s)) &&
  new Date(s).toISOString().slice(0, 10) === s;
export function validate(data: unknown): data is Profile {
  const p = data as Profile;
  const valid = (t: Task) =>
    t &&
    !!find(t.id) &&
    (t.drill === undefined || (!t.choice && drillFor(t.drill)?.id === t.id)) &&
    typeof t.choice === "boolean" &&
    Number.isInteger(t.n) &&
    t.n >= 2 &&
    t.n <= 21;
  const result = (a: Attempt) =>
    valid(a) &&
    (a.responseMs === undefined || natural(a.responseMs)) &&
    (a.round === undefined ||
      (!!a.round &&
        natural(a.round.count) &&
        a.round.count > 0 &&
        natural(a.round.right) &&
        a.round.right <= a.round.count &&
        natural(a.round.solo) &&
        a.round.solo <= a.round.right &&
        natural(a.round.elapsed))) &&
    typeof a.value === "string" &&
    typeof a.correct === "boolean" &&
    natural(a.time) &&
    a.time <= 8640000000000000 &&
    calendarDay(a.date) &&
    (!a.drill || isReady(a.drill, a.n, a.value)) &&
    Number.isSafeInteger(a.xp) &&
    a.xp >= 0 &&
    typeof a.hint === "boolean" &&
    typeof a.mode === "string" &&
    currency(a.currency);
  return (
    !!p &&
    typeof p.name === "string" &&
    (p.weeklyGoal === undefined ||
      (natural(p.weeklyGoal) && p.weeklyGoal >= 1 && p.weeklyGoal <= 7)) &&
    Number.isInteger(p.track) &&
    !!paths[p.track] &&
    typeof p.dark === "boolean" &&
    ["£", "€", "$"].includes(p.currency) &&
    Array.isArray(p.history) &&
    p.history.every(result) &&
    [p.completed, p.bookmarks].every(
      (list) => Array.isArray(list) && list.every((id) => !!find(id)),
    ) &&
    !!p.notes &&
    typeof p.notes === "object" &&
    !Array.isArray(p.notes) &&
    Object.entries(p.notes).every(
      ([k, v]) => !!find(k) && typeof v === "string",
    ) &&
    (!p.last || !!find(p.last)) &&
    (p.savedQuestions === undefined ||
      (Array.isArray(p.savedQuestions) &&
        p.savedQuestions.every((k) => bank.some((q) => keyOf(q) === k)))) &&
    (p.assessments === undefined || validAssessments(p.assessments)) &&
    (p.office === undefined || validOffice(p.office)) &&
    (p.casebook === undefined || validCases(p.casebook)) &&
    (p.lab === undefined || validLab(p.lab)) &&
    (p.daily === undefined ||
      (!!p.daily &&
        p.daily.mode === "Daily challenge" &&
        Array.isArray(p.daily.items) &&
        p.daily.items.length === 10 &&
        p.daily.items.every(valid) &&
        Array.isArray(p.daily.answers) &&
        p.daily.answers.length <= 10 &&
        p.daily.answers.every(
          (a, i) =>
            result(a) &&
            keyOf(a) === keyOf(p.daily!.items[i]) &&
            a.n === p.daily!.items[i].n &&
            a.mode === p.daily!.mode &&
            a.currency === p.daily!.currency,
        ) &&
        calendarDay(p.daily.day) &&
        natural(p.daily.start) &&
        currency(p.daily.currency)))
  );
}

export const seconds = (ms: number) => {
  const s = Math.floor(Math.max(ms, 0) / 1000);
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
};
