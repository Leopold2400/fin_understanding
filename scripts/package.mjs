import { hosted } from "./hosted.mjs";
import { readFileSync, writeFileSync } from "node:fs";
const deps = [
  "react",
  "react-dom",
  "scheduler",
  "dexie",
  "lucide-react",
  "@fontsource-variable/inter",
];
const notices = deps
  .map(
    (pkg) =>
      pkg + "\n" + readFileSync("node_modules/" + pkg + "/LICENSE", "utf8"),
  )
  .join("\n\n");
const page = readFileSync("dist/index.html", "utf8");
if (/(?:src|href)="(?:https?:|\.\.?\/|\/)/.test(page))
  throw Error("Found a non-inline resource");
const bundled = page.replace(
  "</body>",
  () =>
    '<script type="text/plain" id="third-party-licences">' +
    notices +
    "</script></body>",
);
hosted(bundled);
writeFileSync("Academy.html", bundled);
