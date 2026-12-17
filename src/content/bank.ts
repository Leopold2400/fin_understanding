import { expansion } from "./expansion";
import { topics, find, money } from "./academy";
import { drills, drillFor } from "./drills";
import type { Task } from "../progress";

export function keyOf(t: Task) {
  return t.drill
    ? "drill/" + t.drill
    : t.id + (t.choice ? "/choice" : "/number");
}
export const bank: Task[] = topics.flatMap((t) =>
  [false, true]
    .map((choice) => ({ id: t.id, n: 10, choice }))
    .concat(
      drills
        .filter((d) => d.id === t.id)
        .map((d) => ({ id: t.id, n: 10, choice: false, drill: d.key })),
    ),
);
export const formatOf = (t: Task) =>
  t.drill
    ? drillFor(t.drill).format
    : t.choice
      ? "Multiple choice"
      : "Calculation";
export function prompt(t: Task, currency: string) {
  const topic = find(t.id);
  return money(
    t.drill
      ? drillFor(t.drill).build(t.n).question
      : t.choice
        ? topic.challenge
        : topic.generate(t.n).prompt,
    topic,
    currency,
  );
}

const texts = {
  S: [
    "Introductory Statistics 2e",
    "introductory-statistics-bundle",
    "24e9884724b13baba2b8879d03103cccafc7e25d",
    "introductory-statistics-2e",
  ],
  F: [
    "Finance 2e",
    "finance",
    "e3e5135ae36e21282d7afb4cccd5ce09f421d830",
    "finance-2e",
  ],
  A: [
    "Financial Accounting",
    "accounting-bundle",
    "2165bf6454c0279c1284e19ac7febc101f7956ad",
    "financial-accounting",
  ],
  M: [
    "Managerial Accounting",
    "accounting-bundle",
    "2165bf6454c0279c1284e19ac7febc101f7956ad",
    "managerial-accounting",
  ],
  E: [
    "Economics 3e",
    "economics-bundle",
    "3a278d79f1e64a6b61e064a6902870bd6136b97e",
    "economics-3e",
  ],
};
const chapters: Record<string, string> = {
  ...Object.fromEntries(expansion.map((t) => [t.id, t.source])),
  links: "F5-m00035",
  working: "F19-m00120",
  taxshield: "F5-m00035",
  deferred: "F4-m00027",
  capex: "F4-m00028",
  stock: "A10-m67889",
  impairment: "A11-m67899",
  quick: "F6-m00042",
  issuance: "F5-m00035",
  time: "F7-m00048",
  fcff: "F5-m00036",
  wacc: "F17-m00108",
  terminal: "F11-m00069",
  npv: "F16-m00100",
  fcfe: "F11-m00069",
  comps: "F11-m00067",
  precedents: "F11-m00067",
  entry: "F11-m00067",
  sources: "F17-m00106",
  sweep: "F8-m00054",
  irr: "F16-m00101",
  leverage: "F17-m00106",
  exitbridge: "F11-m00069",
  hurdle: "F16-m00101",
  downside: "F17-m00106",
  bridge: "F11-m00069",
  synergy: "F16-m00100",
  eps: "F6-m00044",
  goodwill: "A11-m67899",
  exchange: "F6-m00044",
  premium: "F16-m00100",
  diligence: "F19-m00120",
  pitch: "F11-m00067",
  margin: "M3-m68115",
  break: "M3-m68116",
  buy: "M10-m68083",
  pricing: "M3-m68118",
  sizing: "E3-m63601",
  entrymarket: "E3-m63601",
  retention: "F18-m00114",
  capacity: "M10-m68086",
  transformation: "M10-m68081",
  expected: "F13-m00082",
  credit: "F10-m00064",
  variance: "F15-m00094",
  tail: "F13-m00080",
  statistics: "F13-m00079",
  sharpe: "F15-m00096",
  duration: "F10-m00062",
  options: "F20-m00129",
  liquid: "F6-m00042",
  operational: "F13-m00082",
  simulation: "F13-m00082",
  stress: "F15-m00094",
  bond: "F10-m00062",
  fx: "E29-m64200",
  real: "E22-m64146",
  curve: "F10-m00063",
  policy: "E28-m63941",
  fiscal: "E30-m63972",
  cycle: "F3-m00020",
  equities: "F6-m00044",
  commodity: "F20-m00128",
  fxforward: "F20-m00129",
};
const further: Record<string, string> = {
  impairment: "IAS 36, paragraphs 104–105 and 124",
  goodwill: "IFRS 3, paragraph 32",
  stock: "IAS 2, paragraphs 9 and 34",
  deferred: "IFRS 15, paragraphs 31 and 106",
  capex: "IAS 16, paragraphs 50–55",
  links: "IAS 7, paragraphs 14–18",
  issuance: "IAS 7, paragraph 17",
  tail: "Basel Framework, MAR33, expected shortfall",
  credit: "Basel Framework, CRE35, expected loss",
  fxforward:
    "BIS Quarterly Review, September 2016, Covered interest parity lost",
};
export function reading(id: string, source?: string) {
  const [chapter, module] = (source ?? chapters[id]).split("-");
  const [book, repo, rev] = texts[chapter[0] as keyof typeof texts];
  return {
    label: "OpenStax · " + book + " · Ch. " + chapter.slice(1),
    url:
      "https://github.com/openstax/osbooks-" +
      (chapter[0] === "S" ? "" : "principles-") +
      repo +
      "/blob/" +
      rev +
      "/modules/" +
      module +
      "/index.cnxml",
    further: further[id],
  };
}
