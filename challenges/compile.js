import { transform } from "sucrase";

function script(code) {
  return "<script>" + code.replace(/<\/script/gi, "<\\/script") + "</script>";
}
export function preview(files, entry, { runtime, frame, base }) {
  let styles = base,
    program = frame + "\n";
  for (const [name, text] of Object.entries(files)) {
    let code;
    try {
      if (name.endsWith(".css")) {
        styles += "\n" + text;
        // One isolated stylesheet namespace per preview.
        code =
          "module.exports={__esModule:true,default:new Proxy({},{get:(_,key)=>key})}";
      } else if (name.endsWith(".json")) {
        code = "module.exports=" + JSON.stringify(JSON.parse(text));
      } else {
        code = transform(text, {
          filePath: name,
          transforms: ["jsx", "typescript", "imports"],
          production: true,
        }).code;
        if (name === entry)
          code +=
            "\nif (!exports.default && typeof App!=='undefined') exports.default=App;";
      }
    } catch (error) {
      throw new Error(name + " · " + error.message);
    }
    program +=
      "modules[" +
      JSON.stringify(name) +
      "]=function(module,exports,require){\n" +
      code +
      "\n};\n";
  }
  program +=
    "const component=load(" +
    JSON.stringify(entry) +
    ').default;\nif(!component) throw new Error("Export a default component or define App.");\nmount(component);';
  return (
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; form-action 'none'; base-uri 'none'\">" +
    "<style>" +
    styles.replace(/<\/style/gi, "<\\/style") +
    "</style>" +
    '<pre id="runtime-error" role="alert" style="white-space:pre-wrap;color:#b51d3f"></pre><div id="app"></div>' +
    script(
      'const fail=message=>document.getElementById("runtime-error").textContent=String(message);window.onerror=fail;window.onunhandledrejection=e=>fail(e.reason);',
    ) +
    script(runtime) +
    script("(()=>{\n" + program + "\n})();")
  );
}
