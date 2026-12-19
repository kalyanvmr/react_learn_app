const fs = require("node:fs");
const read = (file) => fs.readFileSync(file, "utf8");
module.exports = function themed() {
  const sim = read("vendor/study-guides/react-interview/src/styles.css")
    .replace("@media (prefers-color-scheme: dark)", "@media all")
    .replace(/:root|\bbody\b/g, ":scope");
  const trainer = read("vendor/react-trainer/public/css/app.css")
    .replace(/(^|\s)(html|body|:root)(?=\s*\{|\[)/gm, "$1:scope")
    .replace(
      /(background(?:-color)?|--btn-bg): #(?:fff|ffffff)\b/gi,
      "$1: var(--color-card)",
    )
    .replace(/solid #(?:fff|ffffff)\b/gi, "solid var(--color-border)")
    .replaceAll("#CFFAFE", "#123d48")
    .replaceAll("#0E7490", "#76dbc9")
    .replaceAll("#FCE7F3", "#462439")
    .replaceAll("#BE185D", "#ff9bc3")
    .replaceAll("#E0F2FE", "#302655")
    .replaceAll("#FEF3C7", "#533824")
    .replaceAll("#FFEDD5", "#442a25")
    .replaceAll("#EA580C", "#ff994e")
    .replaceAll("#FEE2E2", "#442330")
    .replaceAll("#FCA5A5", "#fda4ab");
  return (
    "@scope (.rt){\n" + trainer + "\n}\n@scope (.simulator){\n" + sim + "\n}"
  );
};
