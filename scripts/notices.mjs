import { readFileSync, readdirSync, existsSync } from "node:fs";

export function buildNotices(moduleIds) {
  const notices = [readFileSync("challenges/LICENSE", "utf8"), readFileSync("src/mentoring/CREDITS.md", "utf8")];
  for (const name of [
    "react-trainer",
    "study-guides",
    "React-interview-prep",
    "react-tricks",
  ]) {
    notices.push(
      name + "\n" + readFileSync("vendor/" + name + "/LICENSE", "utf8"),
    );
  }
  const packages = new Set([
    "codemirror5",
    "@babel/standalone",
    "lucide-static",
    "@fontsource-variable/inter",
    "@fontsource/barlow-condensed",
    "@fontsource/noto-sans-telugu",
    "react",
    "react-dom",
    "scheduler",
  ]);
  for (const file of moduleIds) {
    const name = file.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1];
    if (name) packages.add(name);
  }
  for (const name of [...packages].sort()) {
    const folder = "node_modules/" + name;
    if (!existsSync(folder + "/package.json")) continue;
    const meta = JSON.parse(readFileSync(folder + "/package.json"));
    const license = readdirSync(folder).find((n) =>
      /^licen[cs]e(\.(txt|md))?$/i.test(n),
    );
    const text = license
      ? readFileSync(folder + "/" + license, "utf8")
      : meta.license;
    notices.push(name + " " + meta.version + "\n" + text);
  }
  return notices.join("\n\n-------------------------------\n\n");
}
