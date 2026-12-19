// This code runs inside the opaque-origin preview. Each run has a fresh cache.
const modules = Object.create(null);
const cache = Object.create(null);
const memory = new Map();
const localStorage = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => memory.set(key, String(value)),
  removeItem: (key) => memory.delete(key),
  clear: () => memory.clear(),
};
const { useState, useEffect, useRef, useMemo, useCallback, useReducer } = React;
function load(name, from = "") {
  if (name === "react") return React;
  if (name === "react-dom" || name === "react-dom/client") return ReactDOM;
  const parts = from.split("/").slice(0, -1);
  for (const part of name.split("/")) {
    if (part === "..") parts.pop();
    else if (part !== ".") parts.push(part);
  }
  const path = parts.join("/");
  const extensions = [
    "",
    ".tsx",
    ".jsx",
    ".js",
    ".ts",
    ".json",
    "/index.jsx",
    "/index.tsx",
    "/index.js",
    "/index.ts",
  ];
  const id = extensions.map((ext) => path + ext).find((key) => modules[key]);
  if (!id)
    throw new Error(
      "Cannot import " +
        name +
        " from " +
        from +
        ". Use local files, React or ReactDOM.",
    );
  if (cache[id]) return cache[id].exports;
  const record = (cache[id] = { exports: {} });
  modules[id](record, record.exports, (specifier) => load(specifier, id));
  return record.exports;
}
