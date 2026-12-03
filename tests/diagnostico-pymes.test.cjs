const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const script = fs.readFileSync('assets/diagnostico-pymes.js', 'utf8');
const sandbox = { document: { getElementById() { return null; } }, window: {}, URLSearchParams, console };
vm.runInNewContext(script, sandbox);

const api = sandbox.window.pyme360Home7P;
assert.equal(typeof api.calculateHome7P, 'function');
assert.equal(typeof api.buildHome7PPayload, 'function');
assert.ok(Array.isArray(api.needs), 'api.needs debe ser un array');
assert.equal(api.areas.length, 7, 'el diagnóstico debe conservar sus 7 áreas');
assert.equal(api.areas.flatMap((area) => area.questions).length, 21, 'el diagnóstico debe conservar sus 21 preguntas');
const expectedNeedIds = ['ventas', 'web', 'google', 'precios', 'seguimiento', 'publicidad', 'oferta', 'no_lo_tengo_claro'];
const needIds = api.needs.map((item) => item.id);
assert.equal(needIds.length, 8);
assert.equal(new Set(needIds).size, needIds.length, 'las necesidades deben tener IDs únicos');
assert.deepEqual([...needIds].sort(), [...expectedNeedIds].sort());
assert.ok(api.needs.some((item) => item.id === 'ventas'));
assert.ok(api.needs.some((item) => item.id === 'no_lo_tengo_claro'));

const allNa = api.calculateHome7P(Array(21).fill('na'));
assert.equal(allNa.overallScore, null);
assert.equal(allNa.unknown.length, 7);
assert.equal(allNa.priorities.length, 0);

const allYes = api.calculateHome7P(Array(21).fill('2'));
assert.equal(allYes.overallScore, 100);
assert.equal(allYes.scores.every((item) => item.score === 100), true);

const mixed = api.calculateHome7P(['0', '1', '2', 'na', 'na', '2', ...Array(15).fill('1')]);
assert.equal(mixed.scores[0].score, 50);
assert.equal(mixed.scores[1].score, 100);
assert.equal(mixed.scores[0].answers.length, 3);

const payload = api.buildHome7PPayload({ name: 'Ana', email: 'ana@example.com', business: 'Negocio demo', privacy: true, newsletter: false }, allYes, '?utm_source=test&utm_campaign=qa');
assert.equal(payload.source, 'pyme360_7p_home');
assert.equal(payload.score_100, 100);
assert.equal(payload.privacy_consent, true);
assert.equal(payload.newsletter_consent, false);
assert.equal(payload.utms.utm_campaign, 'qa');
assert.match(payload.problem, /AUTOEVALUACIÓN COMERCIAL 7P/);
assert.match(payload.problem, /RESULTADO GLOBAL: 100 \/ 100/);
assert.match(payload.problem, /Respuestas:/);
assert.ok(payload.problem.length < 8000);

const context = {
  selectedNeeds: ['ventas', 'web'],
  primaryNeed: 'ventas',
  sector: 'Restaurante',
  size: '2-5 personas'
};
const contextualReport = api.buildHome7PReport(allYes, context);
assert.match(contextualReport, /NECESIDADES DECLARADAS/);
assert.match(contextualReport, /ventas/);
assert.match(contextualReport, /web/);
assert.match(contextualReport, /Prioridad principal:[^\n]*ventas/i);
assert.match(contextualReport, /Sector:[^\n]*Restaurante/i);
assert.match(contextualReport, /Tamaño del negocio:[^\n]*2-5 personas/i);

const contextualPayload = api.buildHome7PPayload({
  name: 'Ana',
  email: 'ana@example.com',
  business: 'Negocio demo',
  privacy: true,
  newsletter: false,
  ...context
}, allYes, '?utm_source=test');
assert.deepEqual(contextualPayload.selected_needs, ['ventas', 'web']);
assert.equal(contextualPayload.primary_need, 'ventas');
assert.equal(contextualPayload.sector, 'Restaurante');
assert.equal(contextualPayload.business_size, '2-5 personas');

const completeContext = {
  selectedNeeds: expectedNeedIds,
  primaryNeed: 'no_lo_tengo_claro',
  sector: 'Comercio local',
  size: '6-10 personas'
};
const completeReport = api.buildHome7PReport(allYes, completeContext);
assert.match(completeReport, /Prioridad principal:[^\n]*no_lo_tengo_claro/i);
assert.match(completeReport, /Sector:[^\n]*Comercio local/i);
assert.match(completeReport, /Tamaño del negocio:[^\n]*6-10 personas/i);
for (const need of api.needs) {
  assert.match(completeReport, new RegExp(need.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));
}
const completePayload = api.buildHome7PPayload({
  name: 'Ana',
  email: 'ana@example.com',
  business: 'Negocio demo',
  privacy: true,
  newsletter: false,
  ...completeContext
}, allYes, '?utm_source=test');
assert.deepEqual(completePayload.selected_needs, expectedNeedIds);
assert.equal(completePayload.primary_need, 'no_lo_tengo_claro');
assert.equal(completePayload.sector, 'Comercio local');
assert.equal(completePayload.business_size, '6-10 personas');

const home = fs.readFileSync('index.html', 'utf8');
const publicHome = fs.readFileSync('public/index.html', 'utf8');
const scriptMarkup = fs.readFileSync('assets/diagnostico-pymes.js', 'utf8');
const ruralHome = fs.readFileSync('alojamientos-rurales/index.html', 'utf8');
const publicRuralHome = fs.readFileSync('public/alojamientos-rurales/index.html', 'utf8');
const ruralScript = fs.readFileSync('assets/indice-pyme360.js', 'utf8');
const publicRuralScript = fs.readFileSync('public/assets/indice-pyme360.js', 'utf8');
const homeStyles = fs.readFileSync('assets/diagnostico-pymes-home.css', 'utf8');
const publicHomeStyles = fs.readFileSync('public/assets/diagnostico-pymes-home.css', 'utf8');
assert.ok(home.indexOf('id="diagnostico"') < home.indexOf('id="problem-title"'), 'diagnóstico debe ser el segundo bloque de la Home');
assert.doesNotMatch(home, /<section\b(?=[^>]*\bid="contacto-diagnostico")[^>]*>/);
assert.doesNotMatch(home, /<section\b(?=[^>]*\bclass="[^\"]*\bdiagnosis\b[^\"]*")[^>]*>[\s\S]*?<form\b/);
assert.equal(home, publicHome, 'index.html y public/index.html deben mantener paridad');
const heroMatch = home.match(/<section\b(?=[^>]*\bclass="[^\"]*\bhero\b[^\"]*\bsection\b[^\"]*")[^>]*>[\s\S]*?<\/section>/);
assert.ok(heroMatch, 'la Home debe contener el bloque hero');
const homeAfterHero = home.slice(heroMatch.index + heroMatch[0].length);
const diagnosticSection = home.match(/<section\b(?=[^>]*\bid="diagnostico"(?=\s|>))[^>]*>[\s\S]*?<\/section>/);
assert.ok(diagnosticSection, 'la Home debe contener el bloque del diagnóstico');
assert.match(homeAfterHero, /^\s*<section\b(?=[^>]*\bid="diagnostico"(?=\s|>))(?=[^>]*\bclass="[^\"]*\bquiz-home\b[^\"]*")[^>]*>/);
assert.doesNotMatch(home, /<section\b[^>]*id="contacto-diagnostico"[^>]*>[\s\S]*?<form\b/);
assert.doesNotMatch(home, /<section\b[^>]*class="diagnosis section"[^>]*>[\s\S]*?<form\b/);
assert.match(home, /<link\b(?=[^>]*\bhref=["']assets\/diagnostico-pymes-home\.css(?:\?[^"']*)?["'])[^>]*>/);
assert.match(home, /<script\b(?=[^>]*\bsrc=["']assets\/diagnostico-pymes\.js(?:\?[^"']*)?["'])[^>]*>/);
assert.match(diagnosticSection[0], /^<section\b(?=[^>]*\bid="diagnostico"(?=\s|>))(?=[^>]*\bclass="section quiz-home"(?:\s|>))[^>]*>/);
assert.match(scriptMarkup, /¿Qué te gustaría mejorar en tu negocio\?/);
assert.match(homeStyles, /@keyframes\s+quiz-panel-enter/);
assert.match(homeStyles, /\.quiz-panel\s*\{[^}]*animation:[^;]*quiz-panel-enter/);
assert.match(homeStyles, /@keyframes\s+quiz-kicker-attention/);
assert.match(homeStyles, /\.quiz-home \.muted\s*\{[^}]*animation:[^;]*quiz-kicker-attention/);
assert.match(homeStyles, /#next\s*\{[^}]*background:\s*linear-gradient/);
assert.match(homeStyles, /@keyframes\s+quiz-next-pulse/);
assert.match(homeStyles, /prefers-reduced-motion/);
assert.match(homeStyles, /\.quiz-home \.quiz-panel h1\s*\{[^}]*font-size:\s*clamp\(22px,\s*2\.3vw,\s*28px\)/);
assert.match(homeStyles, /\.quiz-home \.quiz-panel h1\s*\{[^}]*line-height:\s*1\.24/);
assert.equal(homeStyles, publicHomeStyles, 'los estilos del diagnóstico deben mantener paridad raíz/public');

const appFallbackMatch = diagnosticSection[0].match(/<div\b(?=[^>]*\bid="app"(?=\s|>))[^>]*>([\s\S]*?)<\/div>/);
assert.ok(appFallbackMatch, 'el bloque del diagnóstico debe contener #app');
const appFallback = appFallbackMatch[0];
assert.doesNotMatch(appFallback, /\bid="start"/, '#app no debe exponer un botón de inicio');
assert.match(appFallback, /<p\b[^>]*>\s*Pregunta 1 de 21\b[^<]*<\/p>/, '#app debe mostrar el indicador inicial');
assert.match(appFallback, /<h1\b[^>]*>\s*¿Tienes claro quién es tu cliente ideal\?\s*<\/h1>/, '#app debe mostrar la pregunta 1 exacta');
assert.match(appFallback, /<progress\b(?=[^>]*\bmax="21")(?=[^>]*\bvalue="1")[^>]*>/, '#app debe mostrar el progreso inicial');
for (const [value, label] of [['0', 'Todavía no'], ['1', 'En parte'], ['2', 'Sí'], ['na', 'No lo sé o no aplica']]) {
  const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  assert.match(appFallback, new RegExp(`<label\\b[^>]*>\\s*<input\\b(?=[^>]*\\btype=["']radio["'])(?=[^>]*\\bname=["']answer["'])(?=[^>]*\\bvalue=["']${value}["'])[^>]*>\\s*${escapedLabel}\\s*<\\/label>`), `#app debe conservar el campo answer=${value} (${label})`);
}
assert.doesNotMatch(scriptMarkup, /getElementById\(\s*['"]start['"]\s*\)/, 'el JS no debe depender de un botón de inicio');

assert.match(scriptMarkup, /if\s*\(!app\)\s*return;[\s\S]*?\n\s*renderQuestion\(\);\s*\n\}\)\(\);\s*$/, 'el JS debe arrancar directamente en renderQuestion()');
function functionSection(source, functionName, followingNames) {
  const start = source.indexOf(`function ${functionName}()`);
  assert.notEqual(start, -1, `debe existir ${functionName}()`);
  const followingStarts = followingNames
    .map((name) => source.indexOf(`function ${name}()`, start + 1))
    .filter((index) => index !== -1);
  const end = followingStarts.length ? Math.min(...followingStarts) : source.length;
  return source.slice(start, end);
}

const questionBlock = functionSection(scriptMarkup, 'renderQuestion', ['renderPersonalization', 'renderContextSummary', 'renderResult']);
assert.match(questionBlock, /if\s*\(step\s*<\s*20\)[\s\S]*?renderQuestion\(\)[\s\S]*?else\s+renderPersonalization\(\)/, 'la pregunta 21 debe llevar al contexto');

const contextBlock = functionSection(scriptMarkup, 'renderPersonalization', ['renderQuestion', 'renderContextSummary', 'renderResult']);
assert.match(contextBlock, /if\s*\(!selectedNeeds\.length\)[\s\S]*?return;/, 'el contexto debe exigir al menos una necesidad');
assert.match(contextBlock, /context\s*=\s*normalizeContext[\s\S]*?renderResult\(\)/, 'el contexto debe continuar al resultado');
assert.match(contextBlock, /Anterior/);
assert.match(contextBlock, /step\s*=\s*20[\s\S]*?renderQuestion\(\)/, 'Anterior desde el contexto debe volver a la pregunta 21');
for (const fieldName of ['primary_need', 'sector', 'size']) {
  const fieldTag = contextBlock.match(new RegExp(`<(?:select|input)\\b[^>]*name=["']${fieldName}["'][^>]*>`));
  assert.ok(fieldTag, `el contexto debe conservar el campo ${fieldName}`);
  assert.doesNotMatch(fieldTag[0], /\brequired\b/, `${fieldName} debe ser opcional`);
}
assert.match(contextBlock, /name=["']primary_need["'][\s\S]*?opcional/);
assert.match(contextBlock, /name=["']sector["'][\s\S]*?opcional/);

const resultStart = scriptMarkup.indexOf('function renderResult()');
assert.notEqual(resultStart, -1, 'debe existir el bloque de resultado');
const resultFlow = scriptMarkup.slice(resultStart);
const restartStart = resultFlow.search(/getElementById\(\s*['"]restart['"]\s*\)/);
assert.notEqual(restartStart, -1, 'el resultado debe ofrecer reiniciar la evaluación');
const restartEnd = resultFlow.indexOf('});', restartStart);
assert.notEqual(restartEnd, -1, 'el control de reinicio debe tener un manejador');
const restartFlow = resultFlow.slice(restartStart, restartEnd);
assert.match(restartFlow, /answers\.fill\(null\)[\s\S]*?context\s*=\s*normalizeContext\(\)[\s\S]*?step\s*=\s*0[\s\S]*?renderQuestion\(\)/, 'Repetir evaluación debe reiniciar en la pregunta 1');

function createQuizHarness() {
  class FakeElement {
    constructor(tagName, attributes = '') {
      this.tagName = tagName;
      this.attributes = attributes;
      this.listeners = {};
      this.value = this.readAttribute('value');
      this.name = this.readAttribute('name');
      this.id = this.readAttribute('id');
      this.checked = /\bchecked\b/i.test(attributes);
      this.disabled = false;
    }

    readAttribute(name) {
      const match = this.attributes.match(new RegExp(`\\b${name}="([^"]*)"`, 'i'));
      return match ? match[1] : '';
    }

    addEventListener(type, handler) {
      this.listeners[type] = handler;
    }

    click() {
      this.listeners.click?.({ currentTarget: this, preventDefault() {} });
    }

    focus() {}

    reportValidity() {
      return true;
    }
  }

  class FakeApp extends FakeElement {
    constructor() {
      super('div');
      this._innerHTML = '';
      this.elements = [];
      this.byId = new Map();
    }

    set innerHTML(value) {
      this._innerHTML = value;
      this.elements = [];
      this.byId = new Map();
      const elementPattern = /<(input|select|button|form|h1|p|progress|fieldset|section)\b([^>]*)>/gi;
      for (const match of value.matchAll(elementPattern)) {
        const element = new FakeElement(match[1].toLowerCase(), match[2]);
        this.elements.push(element);
        if (element.id) this.byId.set(element.id, element);
      }
    }

    get innerHTML() {
      return this._innerHTML;
    }

    querySelector(selector) {
      if (selector.startsWith('#')) return this.byId.get(selector.slice(1)) || null;
      if (selector === 'h1') return this.elements.find((element) => element.tagName === 'h1') || null;
      const match = selector.match(/^input\[name="([^"]+)"\](:checked)?$/);
      if (match) {
        return this.elements.find((element) => element.tagName === 'input' && element.name === match[1] && (!match[2] || element.checked)) || null;
      }
      const selectMatch = selector.match(/^select\[name="([^"]+)"\]$/);
      if (selectMatch) return this.elements.find((element) => element.tagName === 'select' && element.name === selectMatch[1]) || null;
      if (selector === 'button[type="submit"]') return this.elements.find((element) => element.tagName === 'button' && element.readAttribute('type') === 'submit') || null;
      return null;
    }

    querySelectorAll(selector) {
      const match = selector.match(/^input\[name="([^"]+)"\]:checked$/);
      if (!match) return [];
      return this.elements.filter((element) => element.tagName === 'input' && element.name === match[1] && element.checked);
    }
  }

  const app = new FakeApp();
  const window = {};
  const document = { getElementById: (id) => id === 'app' ? app : (app.byId.get(id) || null) };
  vm.runInNewContext(script, { document, window, URLSearchParams, console });
  return app;
}

const quizApp = createQuizHarness();
assert.match(quizApp.innerHTML, /Pregunta 1 de 21/, 'la Home debe arrancar mostrando la primera pregunta');
const firstAnswer = quizApp.querySelector('input[name="answer"]');
firstAnswer.checked = true;
quizApp.querySelector('#next').click();
assert.match(quizApp.innerHTML, /Pregunta 2 de 21/);
const secondAnswer = quizApp.querySelector('input[name="answer"]');
secondAnswer.checked = true;
quizApp.querySelector('#back').click();
assert.match(quizApp.innerHTML, /Pregunta 1 de 21/);
quizApp.querySelector('#next').click();
assert.equal(quizApp.querySelector('input[name="answer"]:checked').value, secondAnswer.value, 'Anterior debe conservar la respuesta guardada');

for (let question = 2; question <= 21; question += 1) {
  quizApp.querySelector('input[name="answer"]').checked = true;
  quizApp.querySelector('#next').click();
  if (question < 21) assert.match(quizApp.innerHTML, new RegExp(`Pregunta ${question + 1} de 21`));
}
assert.match(quizApp.innerHTML, /¿Qué te gustaría mejorar en tu negocio\?/, 'la pregunta 21 debe llevar a la pantalla de contexto');
quizApp.querySelector('#personalization-next').click();
assert.match(quizApp.querySelector('#notice').textContent, /Selecciona al menos una necesidad para continuar\./, '#app debe mostrar el aviso de necesidad');
quizApp.querySelector('input[name="need"]').checked = true;
quizApp.querySelector('#personalization-next').click();
assert.match(quizApp.innerHTML, /Tu autoevaluación 7P/, 'el contexto debe continuar al resultado');

assert.equal(ruralHome, publicRuralHome, 'el embudo Rural debe mantener paridad raíz/public');
assert.equal(ruralScript, publicRuralScript, 'el JS Rural debe mantener paridad raíz/public');
assert.match(ruralHome, /id="quiz-needs-grid"/, 'el embudo Rural debe conservar la pantalla de necesidades');
assert.match(ruralHome, /id="quiz-tipo"/, 'el embudo Rural debe conservar el perfil de alojamiento');
assert.match(ruralHome, /id="quiz-email-form"/, 'el embudo Rural debe conservar su formulario de informe');

const php = fs.readFileSync('procesar-lead.php', 'utf8');
assert.match(php, /\$source === 'pyme360_7p_home' && !\$privacy_consent/);
assert.match(php, /\$source === 'pyme360_7p_home' && \(!\$problem \|\| strlen\(\$problem\) > 8000\)/);
assert.match(php, /\$source === 'pyme360_7p_home'/);
assert.match(php, /function clean_needs_list\(\$value, \?int \$max_items = null\)/);
assert.match(php, /\$selected_needs_input = \(\$source === 'pyme360_7p_home' && isset\(\$data\['selected_needs'\]\) && is_array\(\$data\['selected_needs'\]\)\)/);
assert.match(php, /clean_needs_list\(\$data\['selected_needs'\], 8\)/);
assert.match(php, /\$primary_need\s*=\s*clean\(\$data\['primary_need'\] \?\? ''\)/);
assert.match(php, /\$primary_need\s*=\s*limit_cleaned\(\$primary_need, 40\)/);
assert.match(php, /\$business_size      = clean_limited\(\$data\['business_size'\] \?\? '', 120\)/);
assert.match(php, /selected_needs, business_size, recommended_brand/);
assert.match(php, /:selected_needs, :business_size, :recommended_brand/);
assert.match(php, /':business_size'\s*=>\s*\$business_size/);
assert.match(php, /\$problem_for_legacy_schema = \$problem/);
assert.match(php, /\$source === 'pyme360_7p_home' && \$home_context_text/);
assert.match(php, /':problem'\s*=>\s*\$problem_for_legacy_schema/);
assert.match(php, /\$home_context_text = ''/);
assert.match(php, /Necesidades seleccionadas:/);
assert.match(php, /Prioridad principal:/);
assert.match(php, /Tamaño del negocio:/);
const schema = fs.readFileSync('schema.sql', 'utf8');
assert.match(schema, /primary_need\s+VARCHAR\(40\)/);
assert.match(schema, /selected_needs\s+VARCHAR\(2048\)/);
assert.match(schema, /business_size\s+VARCHAR\(120\)/);
assert.match(schema, /MODIFY COLUMN primary_need VARCHAR\(40\)/);
assert.match(schema, /MODIFY COLUMN selected_needs VARCHAR\(2048\)/);
assert.match(schema, /ADD COLUMN IF NOT EXISTS business_size VARCHAR\(120\)/);
assert.match(php, /pyme360_send_resend\(\$email/);
assert.match(php, /\['ok' => true, 'email_sent' => \$mail_lead_sent\]/);

for (const path of ['assets/diagnostico-pymes.js', 'assets/diagnostico-pymes.css', 'assets/diagnostico-pymes-home.css', 'diagnostico-pymes/index.html']) {
  const normalize = path.endsWith('.js') ? (value) => value.replace(/\s+/g, '') : (value) => value;
  assert.equal(normalize(fs.readFileSync(path, 'utf8')), normalize(fs.readFileSync(`public/${path}`, 'utf8')), `${path} debe mantener paridad raíz/public`);
}

console.log('Diagnóstico 7P Home: cuestionario, payload, guardado/correo y paridad verificados');
