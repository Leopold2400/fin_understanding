import type { Challenge, Drill } from "../drills";
import { compile } from "./formula";
import { expandedCases } from "./expansion";
import { foundation } from "./foundation";
import { extension } from "./extension";
const show = (n: number) => String(Number(n.toFixed(5)));
function cells(line: string, capital: boolean) {
  return line.split("|").map((field, i) => {
    const [label, formula] = field.split("=");
    return {
      label,
      formula,
      ref: String.fromCharCode((capital ? 65 : 97) + i),
      calc: compile(formula),
    };
  });
}
function parse(raw: string) {
  const [head, inputs, outputs, decision, benchmark] = raw.split("\n");
  const [id, slug, title, context, source] = head.split("|");
  const [ask, right, wrong, other, reason] = decision.split("|");
  const data = cells(inputs, false),
    targets = cells(outputs, true);
  function run(n: number) {
    const values: Record<string, number> = { n };
    for (const cell of [...data, ...targets])
      values[cell.ref] = cell.calc(values);
    const table = [
      ["Input", "Value"],
      ...data.map((c) => [c.ref + " · " + c.label, show(values[c.ref])]),
    ];
    return { values, table };
  }
  function build(i: number, n: number): Challenge {
    const { values, table } = run(n);
    const cell = targets[i];
    const common = { table, context, source, group: slug };
    if (!cell)
      return {
        ...common,
        question: title + " · " + ask,
        answers: [right],
        options: [right, wrong, other],
        explain: reason,
        hint: "Check which conclusion follows from the stated assumptions alone.",
        pitfall:
          "Revisit the timing, scope and units of this exhibit before applying the conclusion elsewhere.",
      };
    const working: string[] = [];
    const used = new Set<string>();
    function trace(ref: string) {
      if (used.has(ref)) return;
      used.add(ref);
      const field = targets[ref.charCodeAt(0) - 65];
      for (const dep of field.formula.match(/[A-Z]/g) ?? []) trace(dep);
      const expression = field.formula
        .replace(/\b[a-zA-Z]\b/g, (v) =>
          values[v] < 0 ? "(" + show(values[v]) + ")" : show(values[v]),
        )
        .replaceAll("*", " × ")
        .replaceAll("/", " ÷ ")
        .replaceAll("+", " + ")
        .replaceAll("-", "−");
      working.push(
        ref +
          " · " +
          field.label +
          " = " +
          expression +
          " ≈ " +
          show(values[ref]),
      );
    }
    trace(cell.ref);
    const hint = cell.formula
      .replace(
        /\b[a-zA-Z]\b/g,
        (ref) =>
          "[" +
          ([...data, ...targets].find((c) => c.ref === ref)?.label ?? ref) +
          "]",
      )
      .replaceAll("*", " × ")
      .replaceAll("/", " ÷ ");
    return {
      ...common,
      question: title + " · Calculate " + cell.label + ".",
      labels: ["Your answer · up to two decimals"],
      answers: [String(Number(values[cell.ref].toFixed(9)))],
      hint,
      pitfall: cell.formula.includes("ceil")
        ? "A fractional requirement must be rounded up when only whole units are available."
        : cell.formula.includes("floor")
          ? "A partially completed unit cannot be counted towards capacity."
          : cell.formula.includes("max(") || cell.formula.includes("min(")
            ? "Apply the stated cap or floor after computing the unconstrained amount."
            : cell.formula.includes("^")
              ? "Match compounding periods to the dates in the exhibit. Use the rate for one period."
              : cell.formula.includes("100")
                ? "Check the scale of rates, money and percentages before rounding the final answer."
                : working.length > 1
                  ? "Carry unrounded intermediate results forward. Verify signs before combining the components."
                  : "Check the direction of the flow and the units of the requested line.",
      formula: working.join("\n"),
      explain:
        "Calculation method · " +
        cell.label.charAt(0).toUpperCase() +
        cell.label.slice(1) +
        " = " +
        hint +
        ".",
    };
  }
  const items: Drill[] = [...targets.map((c) => c.ref), "decision"].map(
    (ref, i) => ({
      key: slug + "/" + ref,
      id,
      format: i < targets.length ? "Exhibit calculation" : "Business judgement",
      group: slug,
      build: (n) => build(i, n),
    }),
  );
  return {
    id,
    slug,
    title,
    context,
    source,
    data,
    targets,
    items,
    run,
    expected: benchmark.split(" ").map(Number),
  };
}
export const exhibits = [foundation, extension, expandedCases]
  .filter((s) => s.trim())
  .flatMap((s) =>
    s
      .trim()
      .split(/\n\s*\n/)
      .map(parse),
  );
export const exhibitDrills = exhibits.flatMap((e) => e.items);
