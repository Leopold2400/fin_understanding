import { cases, type Case } from "./content";

export type Entry = {
  step: number;
  answers: string[];
  picks: number[][];
  checked: boolean;
  rubric: boolean[];
  done: boolean;
  replay?: boolean;
  credit?: string;
};
export type Casebook = Record<string, Entry>;
export function blankCase(): Entry {
  return {
    step: 0,
    answers: Array(7).fill(""),
    picks: [[], []],
    checked: false,
    rubric: [false, false, false],
    done: false,
  };
}
export function calculated(c: Case, s: Entry) {
  return (
    s.answers[4].trim() !== "" &&
    Math.abs(Number(s.answers[4]) - c.answer) <= 0.005000001
  );
}
export function caseXP(data?: Casebook) {
  return Object.values(data ?? {}).filter((e) => e.credit).length * 20;
}
export function validCases(data: Casebook) {
  return (
    data &&
    typeof data === "object" &&
    !Array.isArray(data) &&
    Object.entries(data).every(
      ([id, s]) =>
        cases.some((c) => c.id === id) &&
        !!s &&
        Number.isInteger(s.step) &&
        s.step >= 0 &&
        s.step < 7 &&
        Array.isArray(s.answers) &&
        s.answers.length === 7 &&
        s.answers.every((a) => typeof a === "string" && a.length <= 4000) &&
        Array.isArray(s.picks) &&
        s.picks.length === 2 &&
        s.picks.every(
          (p) =>
            Array.isArray(p) &&
            p.length <= 2 &&
            new Set(p).size === p.length &&
            p.every((k) => Number.isInteger(k) && k >= 0 && k <= 3),
        ) &&
        typeof s.done === "boolean" &&
        (s.replay === undefined || typeof s.replay === "boolean") &&
        typeof s.checked === "boolean" &&
        Array.isArray(s.rubric) &&
        s.rubric.length === 3 &&
        s.rubric.every((y) => typeof y === "boolean") &&
        (s.credit === undefined ||
          (typeof s.credit === "string" &&
            /^\d{4}-\d{2}-\d{2}$/.test(s.credit))),
    )
  );
}
