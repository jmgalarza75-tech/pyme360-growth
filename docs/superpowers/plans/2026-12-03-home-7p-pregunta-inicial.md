# Entrada directa del diagnóstico 7P de la Home — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Hacer que el diagnóstico 7P de la Home empiece directamente en la pregunta 1 y trasladar la captura de contexto comercial a después de la pregunta 21.

**Architecture:** El motor 7P conserva sus 21 respuestas y su payload actual. El estado del cliente tendrá dos fases explícitas: `questionnaire` y `context`; al terminar la segunda se reutilizan `renderResult()` y el formulario de informe existentes. La entrada estática de `#app` se alineará con la pregunta 1 para evitar un estado inicial distinto mientras carga JavaScript.

**Tech Stack:** JavaScript vanilla, HTML/CSS estático, PHP existente, Node `assert` tests, PHP CLI.

---

### Task 1: Blindar el nuevo contrato de flujo con tests

**Files:**
- Modify: `tests/diagnostico-pymes.test.cjs`
- Modify: `tests/premium-form.test.cjs` only if its Home entry assertions still describe the removed start screen

- [ ] **Step 1: Add failing static assertions for direct entry**

Add assertions that the Home source and public copy no longer expose the old `id="start"` entry button, that the JS invokes `renderQuestion()` on initialization, and that the context form is rendered after the last answer rather than from the start handler. Keep the existing assertions for 21 questions, context payload, report text, backend validation, and root/public parity.

Expected contract checks:

```js
assert.doesNotMatch(home, /id="start"/);
assert.match(scriptMarkup, /renderQuestion\(\);\s*$/m);
assert.match(scriptMarkup, /step === 20[\s\S]*renderPersonalization\(\)/);
assert.match(scriptMarkup, /renderPersonalization\(\)[\s\S]*selectedNeeds/);
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `node tests/diagnostico-pymes.test.cjs`

Expected: FAIL because the current script still binds the start button to `renderPersonalization()` and the static HTML still contains `id="start"`.

- [ ] **Step 3: Commit the red test contract**

```bash
git add tests/diagnostico-pymes.test.cjs tests/premium-form.test.cjs
git commit -m "test: cubrir entrada directa del 7p"
```

### Task 2: Renderizar la pregunta 1 de forma inmediata

**Files:**
- Modify: `index.html` in the `#diagnostico #app` fallback markup
- Modify: `public/index.html` with the exact same markup
- Modify: `assets/diagnostico-pymes.js`
- Modify: `public/assets/diagnostico-pymes.js`

- [ ] **Step 1: Replace the static app fallback**

In both HTML copies, replace the current `DIAGNÓSTICO GRATUITO` card and `id="start"` button inside `#diagnostico #app` with the question-1 fallback:

```html
<p class="muted">Pregunta 1 de 21 · Producto o servicio</p>
<progress max="21" value="1" aria-label="Progreso"></progress>
<h1 tabindex="-1">¿Tienes claro quién es tu cliente ideal?</h1>
<fieldset>
  <legend>Elige una respuesta</legend>
  <label class="option"><input type="radio" name="answer" value="0">Todavía no</label>
  <label class="option"><input type="radio" name="answer" value="1">En parte</label>
  <label class="option"><input type="radio" name="answer" value="2">Sí</label>
  <label class="option"><input type="radio" name="answer" value="na">No lo sé o no aplica</label>
</fieldset>
<p id="notice" role="alert"></p>
<div class="actions"><button id="next" type="button">Siguiente</button></div>
```

- [ ] **Step 2: Start the JavaScript in questionnaire mode**

Remove the optional `start` click binding and initialize the app with `renderQuestion()`:

```js
  renderQuestion();
```

Do not alter `areas`, `answers`, scoring, payload fields, or the rural asset copies. Keep `focusHeading()` so the first question is announced safely.

- [ ] **Step 3: Run the focused test and verify direct entry passes**

Run: `node tests/diagnostico-pymes.test.cjs`

Expected: the direct-entry assertions pass; context-order assertions may still fail until Task 3 is complete.

- [ ] **Step 4: Commit the direct-entry implementation**

```bash
git add index.html public/index.html assets/diagnostico-pymes.js public/assets/diagnostico-pymes.js tests/diagnostico-pymes.test.cjs
git commit -m "feat: iniciar home 7p en la primera pregunta"
```

### Task 3: Move context capture after question 21

**Files:**
- Modify: `assets/diagnostico-pymes.js`
- Modify: `public/assets/diagnostico-pymes.js`
- Modify: `assets/diagnostico-pymes-home.css` only if the context action row needs a responsive rule
- Modify: `public/assets/diagnostico-pymes-home.css` with identical CSS
- Modify: `tests/diagnostico-pymes.test.cjs`

- [ ] **Step 1: Add a post-question context renderer**

Refactor the current `renderPersonalization()` into a context phase that does not reset `step` to zero. It must preserve checked context values, render the existing 8 need options, and add an `Anterior` action that returns to `step = 20` without losing the last answer. The continuation handler must keep the existing validation and normalization:

```js
if (!selectedNeeds.length) {
  notice.textContent = 'Selecciona al menos una necesidad para continuar.';
  return;
}
context = normalizeContext({
  selectedNeeds,
  primaryNeed: app.querySelector('select[name="primary_need"]').value,
  sector: sector.value,
  size: size.value
});
renderResult();
```

- [ ] **Step 2: Route the final answer into context**

In the existing `next` handler, keep saving `answers[step]` and change only the final branch:

```js
if (step < 20) {
  step += 1;
  renderQuestion();
} else {
  renderPersonalization();
}
```

When the context `Anterior` button is used, render question 21 again with its stored answer. When the result restart button is used, clear answers and context and call `renderQuestion()` so a new evaluation also starts at question 1.

- [ ] **Step 3: Preserve result, payload, and email behavior**

Leave `renderResult()`, `buildHome7PReport()`, and `buildHome7PPayload()` using the normalized `context`. Verify the report still lists needs, primary need, sector, and size before the email form. Do not change the endpoint contract or rural script.

- [ ] **Step 4: Add order and interaction assertions**

Extend `tests/diagnostico-pymes.test.cjs` with static checks for the sequence `renderQuestion()` → final branch `renderPersonalization()` → `renderResult()`, the context `Anterior` action, and restart calling `renderQuestion()`. Keep root/public byte parity assertions.

- [ ] **Step 5: Run focused checks**

Run:

```bash
node tests/diagnostico-pymes.test.cjs
node tests/commercial-funnel.test.cjs
node tests/form-submit.test.cjs
php -l procesar-lead.php
git diff --check
```

Expected: all commands pass.

- [ ] **Step 6: Commit the reordered flow**

```bash
git add assets/diagnostico-pymes.js public/assets/diagnostico-pymes.js assets/diagnostico-pymes-home.css public/assets/diagnostico-pymes-home.css tests/diagnostico-pymes.test.cjs
git commit -m "feat: pedir contexto 7p tras el cuestionario"
```

### Task 4: Verify responsive behavior, documentation, and publication

**Files:**
- Modify: `CLAUDE.md`
- Modify: `checklist.md`

- [ ] **Step 1: Run the full relevant verification set**

Run:

```bash
node tests/diagnostico-pymes.test.cjs
node tests/commercial-funnel.test.cjs
node tests/form-submit.test.cjs
node tests/layout.test.cjs
node tests/rural-mobile-layout.test.cjs
node tests/premium-form.test.cjs
php -l procesar-lead.php
git diff --check
```

- [ ] **Step 2: Verify the UI locally**

Start `php -S 127.0.0.1:8124 -t .` with the local config, open `http://127.0.0.1:8124/#diagnostico`, and verify:

1. Question 1 appears without a start click.
2. The 21-question navigation works and `Anterior` preserves answers.
3. Context appears only after question 21; empty needs are rejected, optional fields do not block.
4. The result shows context and the short email form submits a synthetic local lead with HTTP 201.
5. Mobile layout has one column and no horizontal overflow; desktop retains the card hierarchy.

Remove the temporary local `config.php` after the test. Do not send a real email without an authorized mailbox test.

- [ ] **Step 3: Document only verified facts**

Record in both docs that the Home now starts at question 1, captures context after question 21, retains the short report form, leaves Rural unchanged, and was verified with focused tests and local HTTP 201. Record any full-suite failures that remain unrelated.

- [ ] **Step 4: Publish and verify production**

After the focused checks and UI review pass:

```bash
git add CLAUDE.md checklist.md
git commit -m "docs: registrar entrada directa del 7p"
git push origin HEAD:main
```

Then verify `https://pyme360.online/` returns HTTP 200, `#diagnostico` remains immediately before `#problem-title`, the old bottom form is absent, and the direct-entry JS asset is served.
