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
assert.ok(home.indexOf('id="diagnostico"') < home.indexOf('id="problem-title"'), 'diagnóstico debe ser el segundo bloque de la Home');
assert.doesNotMatch(home, /<section\b(?=[^>]*\bid="contacto-diagnostico"\b)[^>]*>/);
assert.doesNotMatch(home, /<section\b(?=[^>]*\bclass="[^\"]*\bdiagnosis\b[^\"]*")[^>]*>[\s\S]*?<form\b/);
assert.equal(home, publicHome, 'index.html y public/index.html deben mantener paridad');
const heroMatch = home.match(/<section\b(?=[^>]*\bclass="[^\"]*\bhero\b[^\"]*\bsection\b[^\"]*")[^>]*>[\s\S]*?<\/section>/);
assert.ok(heroMatch, 'la Home debe contener el bloque hero');
const homeAfterHero = home.slice(heroMatch.index + heroMatch[0].length);
assert.match(homeAfterHero, /^\s*<section\b(?=[^>]*\bid="diagnostico"(?=\s|>))(?=[^>]*\bclass="[^\"]*\bquiz-home\b[^\"]*")[^>]*>/);
assert.doesNotMatch(home, /<section\b[^>]*id="contacto-diagnostico"[^>]*>[\s\S]*?<form\b/);
assert.doesNotMatch(home, /<section\b[^>]*class="diagnosis section"[^>]*>[\s\S]*?<form\b/);
assert.match(home, /assets\/diagnostico-pymes-home\.css/);
assert.match(home, /assets\/diagnostico-pymes\.js/);
assert.match(home, /id="diagnostico"[^>]*class="section quiz-home"/);
assert.match(scriptMarkup, /¿Qué te gustaría mejorar en tu negocio\?/);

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
