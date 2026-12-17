import { applied } from "./applied";
import { it, expect } from "vitest";
import { expansion } from "./expansion";
import { bank, keyOf, reading, prompt } from "./bank";
import { areas, find } from "./academy";
import { exhibits } from "./exhibits";
import { initial, validate } from "../progress";

it("adds two lessons and twenty questions to every module with complete reading and practice links", () => {
  expect(expansion).toHaveLength(14);
  for (const area of areas.keys())
    expect(expansion.filter((t) => t.area === area)).toHaveLength(2);
  for (const lesson of expansion) {
    const qs = bank.filter((q) => q.id === lesson.id);
    expect(qs).toHaveLength(10);
    expect(
      exhibits
        .filter((e) => e.id === lesson.id)
        .map((e) => [e.source, e.items.length]),
    ).toEqual([[lesson.source, 6]]);
    expect(reading(lesson.id).url).toContain(
      "/modules/" + lesson.source.split("-")[1] + "/",
    );
    if (lesson.prerequisite)
      expect(find(lesson.prerequisite).level).toBeLessThanOrEqual(lesson.level);
    expect(
      validate({
        ...initial,
        completed: [lesson.id],
        last: lesson.id,
        savedQuestions: qs.map(keyOf),
      }),
    ).toBe(true);
  }
});

it("reconciles all new exhibit endpoints against independent case arithmetic", () => {
  const answers: Record<string, (n: number) => number> = {
    cover: (n) => -12 * (10 + n),
    returnsplit: (n) => ((10 + n) / 160) * 100,
    hurdleprice: (n) => 50 * (1.06 + 0.003 * n) - 2,
    rentalplan: (n) => ((10 + n) * 21) / 11,
    termcover: (n) => n - 10.5,
    rolledloan: (n) => 85 - (20 + n) * 1.21,
    retailmerge: (n) => 30 ** 2 + (45 - n) ** 2,
    financinggap: (n) => Math.max(0, ((16 - n) * 4) / 3),
    dispatch: (n) => 1500 + 250 * n,
    printbid: (n) => 15 + 0.48 * n,
    watchlist: (n) => 20 + 2 * n,
    fundstress: () => -4.5,
    jobsurvey: (n) => 80 - n / 10,
    outputindex: (n) => ((n - 10) * 5) / 6,
  };
  for (const [slug, expected] of Object.entries(answers)) {
    const e = exhibits.find((e) => e.slug === slug)!;
    for (let n = 2; n <= 21; n++) {
      const { values: v } = e.run(n);
      expect(v.E, slug + " n=" + n).toBeCloseTo(expected(n), 8);
      if (slug === "retailmerge") expect(v.D).toBe(30 * (10 + n));
      if (slug === "returnsplit")
        expect(v.D).toBeCloseTo(((10 + n) / 80) * 100, 9);
      if (slug === "watchlist") expect(v.C + 9 * v.D).toBeCloseTo(50, 9);
      if (slug === "financinggap")
        expect((v.C + v.E * 0.75) / 50).toBeCloseTo(Math.max(2, v.C / 50), 9);
      if (slug === "fundstress") expect(v.B + v.C).toBeCloseTo(-3);
    }
  }
});
it("keeps historical questions and saved attempts usable alongside the new material", () => {
  const old = {
    ...initial,
    completed: ["links"],
    bookmarks: ["time"],
    notes: { links: "Invoice" },
    savedQuestions: ["links/choice", "drill/ledger/A"],
    history: [
      {
        id: "links",
        drill: "ledger/A",
        n: 10,
        choice: false,
        correct: true,
        hint: false,
        value: '["30"]',
        time: 1,
        date: "2026-01-11",
        currency: "£",
        mode: "Question bank",
        xp: 10,
      },
    ],
  };
  expect(validate(JSON.parse(JSON.stringify(old)))).toBe(true);
  expect(
    validate({
      ...old,
      completed: [...old.completed, "prepaid"],
      savedQuestions: [...old.savedQuestions, "drill/cover/A"],
    }),
  ).toBe(true);
});

it("checks all 560 new standalone numerical results and currency substitutions", () => {
  for (let n = 2; n <= 21; n++) {
    const independent: Record<string, [number, number]> = {
      prepaid: [12 * n * (1 - 3 / 12), 29 - (30 - n)],
      dupont: [(100 * (n * 0.01 * 150)) / 50, (100 * (n * 0.01 * 300)) / 200],
      capm: [(1 - n / 10) * 4 + (n / 10) * 9, (4 + n - 4) / (9 - 4)],
      annuity: [[1, 2, 3].reduce((x, i) => x + n / 1.1 ** i, 0), (n * 41) / 21],
      debtservice: [(4 + n) / (6 + 4), n + n / 4],
      pik: [(20 + n) * (1 + 0.1 + 0.11), (100 + n) ** 2 / 100 - (100 + n)],
      concentration: [(15 + n) ** 2 - n ** 2 - 15 ** 2, n ** 2],
      epsneutral: [
        (((80 / 40) * 50 - (80 + 18 - n)) * 4) / 3,
        (100 + n) * 1.5 - 150,
      ],
      highlow: [(2000 + 300 * n - (2000 + 100 * n)) / 200, 5000 - 200 * n],
      specialorder: [
        100 * 30 - 100 * 18 - 200 - (100 - (100 - n)) * 15,
        (200 * n + 600) / 200,
      ],
      conditional: [(n / 1000 / (80 / 1000)) * 100, (100 * n) / 25],
      factorfit: [
        -8 - (0.5 + 1.2 * -n),
        0.5 + 0.8 * (10 + n) - (0.5 + 0.8 * 10),
      ],
      labour: [(100 * (4 * n)) / (1000 - 200), (100 * (300 + n)) / 500 - 60],
      deflator: [550 / (1 + n / 100), 100 * ((100 + n) / 104 - 1)],
    };
    for (const t of expansion) {
      const result = [
        t.generate(n).answer,
        +applied.find((q) => q.key === t.id + "/applied")!.build(n).answers[0],
      ];
      for (let i = 0; i < 2; i++) {
        expect(result[i], t.id + " seed " + n).toBeCloseTo(
          independent[t.id][i],
          7,
        );
      }
    }
  }
  const added = bank.filter((q) => expansion.some((t) => t.id === q.id));
  for (const q of added)
    for (const symbol of ["€", "$"]) {
      const text = prompt(q, symbol);
      expect(text).not.toMatch(/£|#|NaN/);
    }
});
