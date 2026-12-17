import { it, expect } from "vitest";
import { exhibits } from ".";
import { compile } from "./formula";
import { find } from "../academy";
import { reading } from "../bank";
it("limits expressions to financial arithmetic and checks operator order", () => {
  expect(compile("2+3*4^2")({})).toBe(50);
  expect(compile("-2^2")({})).toBe(-4);
  expect(compile("sqrt(9)+min(5,max(4,3))")({})).toBe(7);
  for (const invalid of [
    "x",
    "1/0",
    "a.b",
    "1+",
    "2(1)",
    "sqrt(-1)",
    "foo(2)",
    "a=1",
  ])
    expect(() => compile(invalid)({})).toThrow();
});
it("checks exhibit totals, reference answers and variants", () => {
  const seen = new Set();
  const counts = [0, 0, 0, 0, 0, 0, 0];
  for (const e of exhibits) {
    expect(seen.has(e.slug)).toBe(false);
    seen.add(e.slug);
    counts[find(e.id).area] += e.items.length;
    expect(reading(e.id, e.source).url).toContain("index.cnxml");
    expect(e.expected).toHaveLength(e.targets.length);
    for (const [i, t] of e.targets.entries()) {
      const v = e.run(10).values[t.ref];
      expect
        .soft(v, e.slug + " " + t.ref + " " + t.label)
        .toBeCloseTo(e.expected[i], 2);
    }
    const snapshots = new Set();
    for (let n = 2; n <= 21; n++) {
      const { table, values } = e.run(n);
      expect(Object.values(values).every(Number.isFinite)).toBe(true);
      snapshots.add(JSON.stringify(table));
    }
    expect.soft(snapshots.size, e.slug).toBe(20);
  }
  expect(counts).toEqual([86, 121, 74, 74, 102, 109, 118]);
});
