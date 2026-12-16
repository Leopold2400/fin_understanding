import { tracks, type Prompt } from "./interviews";
import { files, type ReviewFile } from "./reviews";
import { numberInput } from "../simulator/state";
export type Exercise = Prompt | ReviewFile;
export type Reply = {
  value: string;
  note: string;
  flags: number[];
  hint: boolean;
  rubric: boolean[];
  start: number;
  elapsed?: number;
};
export type Run = {
  variant: number;
  timed: boolean;
  replies: Reply[];
  credits: number[];
  best?: number;
  dates: string[];
};
export type Assessments = Record<string, Run>;
export const all = [...tracks, ...files];
export type Entry = (typeof all)[number];
export const questions = (e: Entry, n: number): Exercise[] =>
  "build" in e ? e.build(n) : [e];
export const complete = (run: Run) =>
  run.replies.at(-1)?.elapsed !== undefined &&
  run.replies.length === run.credits.length;
export function begin(e: Entry, timed: boolean, now: number, prior?: Run): Run {
  const variant = prior ? (prior.variant + 1) % 3 : 0;
  return {
    variant,
    timed: "build" in e && timed,
    replies: [blank(now)],
    credits: prior?.credits ?? Array(questions(e, variant).length).fill(0),
    best: prior?.best,
    dates: prior?.dates ?? [],
  };
}
const blank = (start: number): Reply => ({
  start,
  value: "",
  flags: [],
  note: "",
  rubric: [false, false],
  hint: false,
});
export const next = (run: Run, now: number): Run =>
  complete(run) || run.replies.at(-1)?.elapsed === undefined
    ? run
    : { ...run, replies: [...run.replies, blank(now)] };
export const ready = (q: Exercise, r: Reply) =>
  numberInput(r.value) && ("lines" in q ? r.flags.length > 0 : !!r.note.trim());
export function marks(q: Exercise, r: Reply) {
  const numeric =
    numberInput(r.value) && Math.abs(Number(r.value) - q.answer) <= 0.005000001;
  const flags =
    "lines" in q
      ? q.lines.every(([, wrong], i) => r.flags.includes(i) === wrong)
      : false;
  return { numeric, flags, points: Number(numeric) + Number(flags) };
}
export function edit(
  run: Run,
  i: number,
  patch: Partial<Pick<Reply, "value" | "note" | "flags" | "hint" | "rubric">>,
): Run {
  return {
    ...run,
    replies: run.replies.map((r, j) =>
      i !== j
        ? r
        : r.elapsed !== undefined
          ? { ...r, rubric: patch.rubric ?? r.rubric }
          : { ...r, ...patch, hint: r.hint || !!patch.hint, rubric: r.rubric },
    ),
  };
}
export const total = (a: number[]) => a.reduce((s, n) => s + n, 0);
export function score(e: Entry, run: Run) {
  const qs = questions(e, run.variant);
  return total(
    run.replies.map((r, i) =>
      r.elapsed === undefined ? 0 : marks(qs[i], r).points,
    ),
  );
}
export function submit(e: Entry, run: Run, now: number, date: string): Run {
  const i = run.replies.length - 1,
    r = run.replies[i],
    q = questions(e, run.variant)[i];
  if (r.elapsed !== undefined || !ready(q, r)) return run;
  const earned = marks(q, r).points * (r.hint ? 5 : 10);
  const result = {
    ...run,
    replies: run.replies.map((a, j) =>
      j === i ? { ...r, elapsed: Math.max(0, now - r.start) } : a,
    ),
    dates: run.dates.includes(date) ? run.dates : [...run.dates, date],
    credits: run.credits.map((v, j) => (j === i ? Math.max(v, earned) : v)),
  };
  if (complete(result))
    result.best = Math.max(result.best ?? 0, score(e, result));
  return result;
}
export const assessmentXP = (data?: Assessments) =>
  total(Object.values(data ?? {}).map((r) => total(r.credits)));
export const assessmentDates = (data?: Assessments) =>
  Object.values(data ?? {}).flatMap((r) => r.dates);
const int = (v: number, limit = Number.MAX_SAFE_INTEGER) =>
  Number.isSafeInteger(v) && v >= 0 && v <= limit;
export function validAssessments(data: Assessments) {
  return (
    !!data &&
    typeof data === "object" &&
    !Array.isArray(data) &&
    Object.entries(data).every(([key, run]) => {
      const e = all.find((x) => x.id === key);
      if (
        !e ||
        !run ||
        !int(run.variant, 2) ||
        typeof run.timed !== "boolean" ||
        ("lines" in e && run.timed)
      )
        return false;
      const qs = questions(e, run.variant),
        max = "lines" in e ? 2 : qs.length;
      if (
        !Array.isArray(run.credits) ||
        run.credits.length !== qs.length ||
        !run.credits.every(
          (v) => int(v, "lines" in e ? 20 : 10) && v % 5 === 0,
        ) ||
        !Array.isArray(run.dates) ||
        !run.dates.every(
          (d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d),
        ) ||
        !Array.isArray(run.replies) ||
        !run.replies.length ||
        run.replies.length > qs.length ||
        (run.best !== undefined && !int(run.best, max))
      )
        return false;
      return (
        run.replies.every((r, i) => {
          const q = qs[i];
          return (
            !!r &&
            int(r.start) &&
            typeof r.hint === "boolean" &&
            typeof r.value === "string" &&
            r.value.length <= 30 &&
            typeof r.note === "string" &&
            r.note.length <= 3000 &&
            Array.isArray(r.rubric) &&
            r.rubric.length === 2 &&
            r.rubric.every((v) => typeof v === "boolean") &&
            Array.isArray(r.flags) &&
            new Set(r.flags).size === r.flags.length &&
            r.flags.every((f) => "lines" in q && int(f, q.lines.length - 1)) &&
            (r.elapsed === undefined
              ? i === run.replies.length - 1
              : int(r.elapsed) && ready(q, r))
          );
        }) &&
        (!complete(run) ||
          (run.best !== undefined && run.best >= score(e, run)))
      );
    })
  );
}
