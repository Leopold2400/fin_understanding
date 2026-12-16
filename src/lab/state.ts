import { inputs, toolKeys, type Tool } from "../finance/calculators";
import { models, fields, type Model } from "../finance/models";
export type LabState = {
  selected: Model;
  calculator?: Tool;
  values?: Partial<Record<Tool, Record<string, string>>>;
  drafts: Partial<Record<Model, Record<string, string>>>;
  best: Partial<Record<Model, number>>;
};
export const emptyLab: LabState = {
  selected: "statements",
  drafts: {},
  best: {},
};
export function validLab(s: LabState) {
  return (
    !!s &&
    models.includes(s.selected) &&
    (s.calculator === undefined || toolKeys.includes(s.calculator)) &&
    (s.values === undefined ||
      (!!s.values &&
        typeof s.values === "object" &&
        Object.entries(s.values).every(
          ([key, v]) =>
            toolKeys.includes(key as Tool) &&
            !!v &&
            typeof v === "object" &&
            Object.entries(v).every(
              ([k, n]) =>
                Object.hasOwn(inputs[key as Tool], k) &&
                typeof n === "string" &&
                n.length <= 25,
            ),
        ))) &&
    !!s.drafts &&
    typeof s.drafts === "object" &&
    !!s.best &&
    typeof s.best === "object" &&
    models.every((m) => {
      const data = s.drafts[m],
        score = s.best[m];
      return (
        (data === undefined ||
          (!!data &&
            typeof data === "object" &&
            Object.entries(data).every(
              ([k, v]) =>
                Object.hasOwn(fields[m], k) &&
                typeof v === "string" &&
                v.length <= 32,
            ))) &&
        (score === undefined ||
          (Number.isInteger(score) && score >= 0 && score <= 100))
      );
    })
  );
}
