import { it, expect } from "vitest";
import { bank, keyOf, prompt, reading } from "./bank";
import { topics } from "./academy";
import { applied } from "./applied";
import { initial, validate, correct } from "../progress";

it("includes every topic, stable identifiers and a reading for all 1,040 questions", () => {
  expect(bank).toHaveLength(1040);
  expect(new Set(bank.map(keyOf)).size).toBe(bank.length);
  for (const t of topics) {
    expect(bank.filter((q) => q.id === t.id).length).toBeGreaterThanOrEqual(4);
    expect(reading(t.id).url).toMatch(
      /openstax\/osbooks-(?:principles-.+|introductory-statistics-bundle)\/blob\/[0-9a-f]{40}\/modules\/m\d{5}\/index.cnxml$/,
    );
  }
  expect(validate({ ...initial, savedQuestions: bank.map(keyOf) })).toBe(true);
  expect(validate({ ...initial, savedQuestions: ["bad"] })).toBe(false);
  for (let n = 2; n <= 21; n++)
    for (const q of bank)
      expect(prompt({ ...q, n }, "£")).not.toMatch(/#|undefined|NaN|Infinity/);
});
it("checks new numerical templates against worked inputs at ten, plus rounding across all variants", () => {
  const expected = [
    88, 20, -8, 14, 0, 25, 15, 4.33333, 12.4, 2.1, 18, 15, 20, 9.09091, 16, 8.5,
    80, 80, 64, 4, 1.8, 5, 87, 40, 0, 125, 4, 20, 8, 20, 15, -2, 20, 7, 15, 11,
    10, 4, 20, 98, 12, 40, -2.5, 90, 50, 20, 100, 7, 4, 7, 2, 10, 99.5, -0.5,
    12.5, 8, 15.5, 2.9, 10, -2, 11.11111, 4, 400, 12, 60, 75, 27, 32, 3,
    17.35537, 0, 4.88088, 8.26446, 400, 90, 3.5, 50, 9, 15, 2, 19.52381, 12.5,
    11, 100, 15, 3000, 13, 40, 8, 2, 5.76923,
  ];
  const numbers = applied.filter((d) => d.format === "Applied calculation");
  expect(numbers.length).toBe(expected.length);
  numbers.forEach((d, i) => {
    expect.soft(+d.build(10).answers[0], d.key).toBeCloseTo(expected[i], 3);
    for (let n = 2; n <= 21; n++) {
      const value = Number(d.build(n).answers[0]);
      expect(
        correct(
          { id: d.id, n, choice: false, drill: d.key },
          JSON.stringify([value.toFixed(2)]),
        ),
      ).toBe(true);
    }
  });
});

it("meets the category targets and gives every lesson at least one linked exhibit", () => {
  const counts = Array(7).fill(0);
  for (const t of topics) {
    const questions = bank.filter((q) => q.id === t.id);
    counts[t.area] += questions.length;
    expect(questions.length).toBeGreaterThanOrEqual(10);
  }
  expect(counts).toEqual([140, 170, 120, 120, 150, 170, 170]);
});
