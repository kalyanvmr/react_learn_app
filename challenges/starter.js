export function starter(
  { title, variable, initial, markup, task, dataset },
  solution,
) {
  const [symbol, path] = dataset ?? [];
  const setter = "set" + variable[0].toUpperCase() + variable.slice(1);
  const element =
    markup === "input" ? "input" : markup === "area" ? "textarea" : null;
  const body = element
    ? "<label>" +
      variable +
      "<" +
      element +
      " value={" +
      variable +
      "} onChange={e => " +
      setter +
      "(e.target.value)} /></label>"
    : markup;
  return {
    ...(path ? { [path]: solution[path] } : {}),
    "App.jsx": [
      'import React, { useState, useEffect, useRef } from "react";',
      ...(path ? ["import " + symbol + ' from "./' + path + '";'] : []),
      'import "./styles.css";',
      "",
      "export default function App() {",
      "  const [" + variable + ", " + setter + "] = useState(" + initial + ");",
      "",
      "  // TODO: " + task,
      "",
      "  return (",
      "    <main>",
      "      <h2>" + title + "</h2>",
      "      " + body,
      "    </main>",
      "  );",
      "}",
    ].join("\n"),
    "styles.css": [
      "body { margin: 0; padding: 24px; color: #202039; font: 16px system-ui; }",
      "main { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }",
      "h2 { width: 100%; }",
      "button, input, textarea { font: inherit; border-radius: 8px; padding: 10px; }",
      "button { cursor: pointer; background: #6749e8; color: white; border: none; }",
      "input, textarea { display: block; max-width: 100%; box-sizing: border-box; border: 1px solid #c3c5d9; }",
    ].join("\n"),
  };
}
