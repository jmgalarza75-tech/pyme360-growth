# Home 7P Personalization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make `#diagnostico` the complete second block of the Home, starting with priority questions, continuing through the 21-question 7P assessment, and ending with the short report-delivery form.

**Architecture:** Keep the existing 7P scoring and result flow. Add a local personalization state before the first 7P question, pass its selected needs into the existing report/payload, and remove the unrelated long lead form from the bottom of the Home. Leave the rural funnel unchanged.

**Tech Stack:** Static HTML, scoped CSS, browser JavaScript, PHP JSON endpoint, Node `node:test`/assert contract tests.

---

### Task 1: Extend the contract tests first

**Files:**
- Modify: `tests/diagnostico-pymes.test.cjs`
- Test: `tests/diagnostico-pymes.test.cjs`

- [ ] **Step 1: Add failing assertions for the second-block personalization flow**

Add assertions for the eight priority options, the `selected_needs`/`primary_need` payload fields, contextual report text, and the absence of the old bottom contact section:

```js
assert.equal(api.needs.length, 8);
assert.ok(api.needs.some((item) => item.id === 'ventas'));
assert.ok(api.needs.some((item) => item.id === 'no_lo_tengo_claro'));

const context = {
  selectedNeeds: ['ventas', 'web'],
  primaryNeed: 'ventas',
  sector: 'Restaurante',
  size: '2-5 personas'
};
const contextualReport = api.buildHome7PReport(allYes, context);
assert.match(contextualReport, /NECESIDADES DECLARADAS/);
assert.match(contextualReport, /ventas/);

const contextualPayload = api.buildHome7PPayload({
  name: 'Ana', email: 'ana@example.com', business: 'Negocio demo',
  privacy: true, newsletter: false, ...context
}, allYes, '?utm_source=test');
assert.deepEqual(contextualPayload.selected_needs, ['ventas', 'web']);
assert.equal(contextualPayload.primary_need, 'ventas');
assert.equal(contextualPayload.sector, 'Restaurante');
assert.equal(contextualPayload.business_size, '2-5 personas');

assert.doesNotMatch(home, /<section id="contacto-diagnostico"/);
assert.match(home, /id="diagnostico"[^>]*class="section quiz-home"/);
assert.match(script, /¿Qué te gustaría mejorar en tu negocio\?/);
```

- [ ] **Step 2: Run the focused test and verify it fails for the missing API/markup**

Run: `node tests/diagnostico-pymes.test.cjs`

Expected: FAIL because `api.needs`, the contextual payload fields, and the new personalization markup do not exist yet.

### Task 2: Implement personalization inside the Home diagnostic app

**Files:**
- Modify: `assets/diagnostico-pymes.js`
- Modify: `public/assets/diagnostico-pymes.js`
- Modify: `assets/diagnostico-pymes-home.css`
- Modify: `public/assets/diagnostico-pymes-home.css`

- [ ] **Step 1: Add the eight needs and contextual report/payload fields**

Define the exported `needs` array with stable ids and labels. Change the signatures to `buildHome7PReport(result, context = {})` and `buildHome7PPayload(values, result, search = '')`. Normalize selections to at most eight ids and cap free-text context at 120 characters. Add these report lines before the 7P breakdown:

```js
'NECESIDADES DECLARADAS:',
`- Prioridades seleccionadas: ${selectedLabels || 'No especificadas'}`,
`- Prioridad principal: ${primaryLabel || 'No especificada'}`,
`- Sector: ${context.sector || 'No especificado'}`,
`- Tamaño del negocio: ${context.size || 'No especificado'}`,
```

Return the existing fields plus:

```js
selected_needs: selectedNeeds,
primary_need: primaryNeed,
sector: cleanContext(values.sector),
business_size: cleanContext(values.size),
```

- [ ] **Step 2: Render the personalization screen as the first state of `#diagnostico`**

Replace the current `start` listener so it calls `renderPersonalization()`. Render a two-column desktop/grid single-column mobile panel containing:

```html
<h1>¿Qué te gustaría mejorar en tu negocio?</h1>
<p>Selecciona los aspectos que más te preocupan. Adaptaremos tus prioridades del diagnóstico.</p>
<fieldset class="needs-grid">...</fieldset>
<label>Prioridad principal<select name="primary_need">...</select></label>
<label>Sector o actividad<select name="sector">...</select></label>
<label>Tamaño aproximado<input name="size"></label>
<p id="notice" role="alert"></p>
<button id="personalization-next" type="button">Continuar con mi evaluación →</button>
```

Require at least one selected need, make priority optional, and store the selected values in a `context` object before calling `renderQuestion()`.

- [ ] **Step 3: Preserve context through questions, result, restart and email submission**

Keep `context` outside the render functions. Pass it to `buildHome7PReport` in `renderResult()` and pass it to `buildHome7PPayload` in the report form handler. Keep `Repetir evaluación` resetting both answers and context, returning to `renderPersonalization()`.

- [ ] **Step 4: Add responsive styles and mirror root/public assets**

Style `.needs-grid` as two columns above 520px and one column at or below 520px. Keep labels keyboard-focusable, controls full width on mobile, `min-width: 0`, and the existing print behavior. Ensure the root and `public/` JS/CSS files remain equivalent.

### Task 3: Make `#diagnostico` the only Home lead entry point

**Files:**
- Modify: `index.html`
- Modify: `public/index.html`

- [ ] **Step 1: Keep the second block exactly after the hero**

Retain the existing second-block section and its `id="diagnostico"`; set its initial copy to the personalization headline so the user sees that screen immediately after the hero.

- [ ] **Step 2: Remove the bottom generic form without changing rural pages**

Remove the Home section currently using `id="contacto-diagnostico"`, including its long fields. Keep the footer and all other Home sections intact. Apply the same change byte-for-byte to `public/index.html`.

- [ ] **Step 3: Confirm the structural contract**

Run: `node tests/diagnostico-pymes.test.cjs`

Expected: PASS with `id="diagnostico"` before `id="problem-title"` and no bottom `contacto-diagnostico` section.

### Task 4: Carry the context through PHP email/report handling

**Files:**
- Modify: `procesar-lead.php`
- Test: `tests/diagnostico-pymes.test.cjs`

- [ ] **Step 1: Normalize the new Home context fields**

Read `selected_needs` as an array, limit it to eight values and sanitize the joined value for storage/reporting. Read `business_size` with the same length cap used for other context fields. Preserve existing `needs` handling for the rural funnel.

- [ ] **Step 2: Add contextual lines to the Home admin/lead email**

For `pyme360_7p_home`, include the sanitized selected needs, primary need, sector and business size in the report body. Do not alter the rural email branches.

- [ ] **Step 3: Run syntax and focused backend checks**

Run: `php -l procesar-lead.php`

Expected: `No syntax errors detected in procesar-lead.php`.

### Task 5: Update documentation and verify the full flow

**Files:**
- Modify: `CLAUDE.md`
- Modify: `checklist.md`
- Test: `tests/diagnostico-pymes.test.cjs`, `tests/commercial-funnel.test.cjs`, `tests/form-submit.test.cjs`, `tests/layout.test.cjs`, `tests/rural-mobile-layout.test.cjs`

- [ ] **Step 1: Run focused tests and parity checks**

Run:

```powershell
node tests/diagnostico-pymes.test.cjs
node tests/commercial-funnel.test.cjs
node tests/form-submit.test.cjs
node tests/layout.test.cjs
node tests/rural-mobile-layout.test.cjs
php -l procesar-lead.php
git diff --check
```

Expected: all focused tests pass and PHP reports no syntax errors.

- [ ] **Step 2: Run the full available test suite and record unrelated failures**

Run:

```powershell
$failed = @()
Get-ChildItem tests -Filter '*.test.cjs' | ForEach-Object {
  & node $_.FullName *> $null
  if ($LASTEXITCODE -ne 0) { $failed += $_.Name }
}
"failed=$($failed.Count)"
$failed
```

Expected: no new failure from the Home 7P flow; any existing `origin/main` contract mismatches must be documented rather than fixed as unrelated work.

- [ ] **Step 3: Document the new second-block behavior**

Add a dated entry to `CLAUDE.md` and `checklist.md` stating that `#diagnostico` is the second Home block, the long bottom form was removed, the initial priorities are captured, and the short email form remains inside the diagnostic result.

- [ ] **Step 4: Commit the implementation**

```bash
git add index.html public/index.html assets/diagnostico-pymes.js public/assets/diagnostico-pymes.js assets/diagnostico-pymes-home.css public/assets/diagnostico-pymes-home.css procesar-lead.php tests/diagnostico-pymes.test.cjs CLAUDE.md checklist.md
git commit -m "feat: personalizar entrada del diagnóstico 7P en la Home"
```
