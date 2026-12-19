import React, { useEffect, useRef } from "react";
import { basicSetup } from "codemirror";
import { EditorView, keymap } from "@codemirror/view";
import { javascript } from "@codemirror/lang-javascript";
import { css } from "@codemirror/lang-css";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorState } from "@codemirror/state";

export default function Editor({ name, initial, change, run }) {
  const parent = useRef(null);
  const latest = useRef();
  latest.current = { change, run };
  useEffect(() => {
    const view = new EditorView({
      parent: parent.current,
      state: EditorState.create({
        doc: initial,
        extensions: [
          keymap.of([
            {
              key: "Mod-Enter",
              run() {
                latest.current.run();
                return true;
              },
            },
          ]),
          basicSetup,
          oneDark,
          EditorView.lineWrapping,
          name.endsWith(".css")
            ? css()
            : javascript({ jsx: true, typescript: true }),
          EditorView.contentAttributes.of({
            "aria-label": "Edit " + name,
            autocapitalize: "off",
            spellcheck: "false",
            autocorrect: "off",
          }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged)
              latest.current.change(update.state.doc.toString());
          }),
        ],
      }),
    });
    return () => view.destroy();
    // The parent remounts this editor on file switch and reset.
  }, []);
  return <div className="rr-source" ref={parent} />;
}
