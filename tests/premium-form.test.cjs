const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const rootHtml = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const publicHtml = fs.readFileSync(path.join(__dirname, "..", "public", "index.html"), "utf8");
const styles = fs.readFileSync(path.join(__dirname, "..", "assets", "pyme360-public.css"), "utf8");
const publicStyles = fs.readFileSync(path.join(__dirname, "..", "public", "assets", "pyme360-public.css"), "utf8");

for (const html of [rootHtml, publicHtml]) {
  assert.match(html, /<section id="diagnostico" class="section quiz-home"/);
  assert.doesNotMatch(html, /id="contacto-diagnostico"/);
  assert.match(html, /assets\/diagnostico-pymes-home\.css/);
  assert.match(html, /assets\/diagnostico-pymes\.js/);
}

for (const css of [styles, publicStyles]) {
  assert.match(css, /\.lead-form-premium\s*{/);
  assert.match(css, /\.field-control\s*{/);
  assert.match(css, /\.field-icon\s*{/);
  assert.match(css, /\.lead-form-premium select/);
  assert.match(css, /appearance: none;/);
  assert.match(css, /\.select-arrow\s*{/);
  assert.match(css, /\.lead-form-premium \.button-primary\s*{/);
}

console.log("premium form tests passed");
