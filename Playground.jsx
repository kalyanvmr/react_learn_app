import { storage } from "./storage";
import React, { useState } from "react";
import { transform } from "sucrase";
import runtime from "virtual:preview";
function documentFor(source) {
  const js = transform(source, {
    transforms: ["jsx", "typescript"],
    production: true,
  }).code;
  const script = (code) =>
    "<script>" + code.replace(/<\/script/gi, "<\\/script") + "</script>";
  return (
    `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'">
 <style>body{font:16px system-ui;color:#212542;padding:12px}button,input{font:inherit;padding:8px 12px;margin:5px;border-radius:8px;border:1px solid #dad9f0}button{background:#6346e8;color:white;cursor:pointer}pre{white-space:pre-wrap;color:#a02b39}</style>
 <div id="app"></div><pre id="error"></pre>` +
    script(
      "window.onerror=message=>document.getElementById('error').textContent=message;",
    ) +
    script(runtime) +
    script(
      "const {useState,useEffect,useRef,useMemo,useReducer,useCallback}=React;\n" +
        js +
        "\nmount(App)",
    )
  );
}
export default function Playground({ item }) {
  const key = "draft:" + item.key;
  const [draft, set] = useState(
    () =>
      storage.getItem(key) ??
      "function App() {\n  return <div>Start here</div>\n}",
  );
  const [preview, P] = useState(null);
  function run(source) {
    try {
      P({ html: documentFor(source) });
    } catch (e) {
      P({ error: e.message });
    }
  }
  return (
    <div className="playground">
      <p>
        Write a component named App. React and common hooks are available
        without imports. JSX and TSX are transpiled without type checking.
      </p>
      <textarea
        aria-label="React code"
        className="code"
        spellCheck={false}
        value={draft}
        onChange={(e) => {
          set(e.target.value);
          storage.setItem(key, e.target.value);
        }}
      />
      <div className="filters">
        <button className="primary" onClick={() => run(draft)}>
          Run my code
        </button>
        <button className="soft" onClick={() => run(item.code)}>
          Preview solution
        </button>
      </div>
      {preview?.error ? (
        <pre role="alert">{preview.error}</pre>
      ) : (
        preview && (
          <iframe
            key={preview.html}
            title="Component preview"
            sandbox="allow-scripts"
            srcDoc={preview.html}
          />
        )
      )}
      <p>
        <strong>Test manually</strong> — {item.check}
      </p>
    </div>
  );
}
