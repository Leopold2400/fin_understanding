import assert from "node:assert/strict";
import { createServer } from "vite";
import { writeFileSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
try {
  const load = (name) => server.ssrLoadModule("/src/" + name + ".ts");
  const { bank, formatOf, keyOf, reading, prompt } = await load("content/bank");
  const { find, areas, levels, topics } = await load("content/academy");
  const { drillFor, numeric } = await load("content/drills");
  const { correct } = await load("progress");
  const { exhibits } = await load("content/exhibits/index");
  const rows = [
    [
      "Question ID",
      "Module",
      "Lesson",
      "Difficulty",
      "Format",
      "Background reading",
      "Specialist follow-up",
      "Seeds tested",
    ],
  ];
  const ids = new Set();
  const modules = new Set();
  assert.equal(topics.length, 78);
  for (const task of bank) {
    const key = keyOf(task),
      topic = find(task.id),
      drill = task.drill && drillFor(task.drill);
    assert(!ids.has(key), key);
    ids.add(key);
    const ref = reading(task.id, drill ? drill.build(10).source : undefined);
    modules.add(ref.url);
    for (let n = 2; n <= 21; n++) {
      const t = { ...task, n },
        label = key + " n=" + n,
        d = drill ? drill.build(n) : undefined;
      const text = prompt(t, "£");
      assert(text.trim() && !/undefined|NaN|Infinity/.test(text), label);
      const question = topic.generate(n);
      const calc = drill ? numeric(drill) : !t.choice;
      const answers = d?.answers ?? [
        calc ? String(question.answer) : topic.choices[0],
      ];
      const options = d?.options ?? (t.choice ? topic.choices : undefined);
      if (options) {
        assert.equal(new Set(options).size, options.length, label);
        for (const a of answers) assert(options.includes(a), label + " " + a);
      }
      assert(
        answers.length &&
          answers.every((a) => a.trim() && (!calc || Number.isFinite(+a))),
        label,
      );
      const pack = (values) => (drill ? JSON.stringify(values) : values[0]);
      const entry = calc ? answers.map((a) => Number(a).toFixed(2)) : answers;
      assert(correct(t, pack(entry)), label + " " + entry);
      assert(
        !correct(
          t,
          pack([
            calc ? String(+entry[0] + 1) : "__incorrect__",
            ...entry.slice(1),
          ]),
        ),
        label,
      );
      assert(!correct(t, ""), label);
    }
    rows.push([
      key,
      areas[topic.area],
      topic.title,
      levels[topic.level],
      formatOf(task),
      ref.url,
      ref.further ?? "",
      20,
    ]);
  }
  assert.equal(ids.size, 1040);
  const report =
    rows
      .map((row) =>
        row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(","),
      )
      .join("\n") + "\n";
  if (process.argv.includes("--write")) writeFileSync("VALIDATION.csv", report);
  else
    assert(
      readFileSync("VALIDATION.csv", "utf8") === report,
      "Update VALIDATION.csv with npm run audit:bank -- --write",
    );
  console.log(
    ids.size +
      " prompts × 20 seeds, " +
      modules.size +
      " background references",
  );
  if (process.argv.includes("--decimal")) {
    const data = exhibits.map((e) => ({
      id: e.slug,
      cells: [...e.data, ...e.targets].map((c) => [c.ref, c.formula]),
      samples: Array.from({ length: 20 }, (_, i) => e.run(i + 2).values),
    }));
    const result = spawnSync("python3", ["scripts/decimal_check.py"], {
      input: JSON.stringify(data),
      encoding: "utf8",
    });
    if (result.error) throw result.error;
    if (result.status) throw Error(result.stderr);
    console.log(result.stdout);
  }
} finally {
  await server.close();
}
