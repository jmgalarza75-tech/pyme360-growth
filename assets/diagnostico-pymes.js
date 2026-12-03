(() => {
  'use strict';

  const areas = [
    { name: 'Producto o servicio', action: 'Describe a qué cliente ayudas, qué problema resuelves y por qué debería elegirte.', questions: ['¿Tienes claro quién es tu cliente ideal?', '¿Puedes explicar qué problema resuelve tu oferta?', '¿Sabes qué diferencia tu negocio de otras opciones?'] },
    { name: 'Precio', action: 'Revisa tus costes y compara el valor de tu oferta con las alternativas que considera tu cliente.', questions: ['¿Conoces los costes y el margen de tus principales servicios o productos?', '¿Tus precios reflejan el valor que aportas?', '¿Revisas tus precios y resultados periódicamente?'] },
    { name: 'Canales de venta', action: 'Revisa dónde te buscan tus clientes y facilita que puedan comprar, reservar o contactar.', questions: ['¿Sabes por qué canales llegan tus clientes?', '¿Les resulta fácil encontrar tu negocio en internet?', '¿Pueden comprar, reservar o contactar fácilmente desde el móvil?'] },
    { name: 'Promoción', action: 'Elige un canal prioritario y comprueba qué mensajes generan consultas reales.', questions: ['¿Comunicas con claridad a quién ayudas y qué ofreces?', '¿Tienes una forma constante de dar a conocer tu negocio?', '¿Mides qué acciones de promoción generan consultas o ventas?'] },
    { name: 'Personas', action: 'Define quién atiende cada consulta y acuerda cómo responder y hacer seguimiento.', questions: ['¿Está claro quién atiende las consultas de los clientes?', '¿Las personas que atienden conocen bien la oferta?', '¿Recoges opiniones para mejorar la atención?'] },
    { name: 'Procesos', action: 'Dibuja los pasos desde la primera consulta hasta la venta y elimina una fricción.', questions: ['¿Tienes definido cómo atender una consulta hasta convertirla en venta?', '¿Haces seguimiento de las consultas que no se convierten al momento?', '¿Revisas qué pasos hacen perder tiempo o dificultan la compra?'] },
    { name: 'Evidencia física y digital', action: 'Revisa si tu web, tus imágenes y tus reseñas transmiten confianza y muestran información actualizada.', questions: ['¿Tu presencia digital transmite una imagen profesional y coherente?', '¿Muestras pruebas de confianza, como reseñas o ejemplos reales?', '¿La información que ve el cliente está actualizada y es clara?'] }
  ];

  const answerLabels = { '0': 'Todavía no', '1': 'En parte', '2': 'Sí', na: 'No lo sé o no aplica' };

  function calculateHome7P(values) {
    const answers = Array.from({ length: 21 }, (_, index) => values?.[index] ?? null);
    const scores = areas.map((area, index) => {
      const selected = answers.slice(index * 3, index * 3 + 3).filter((value) => ['0', '1', '2'].includes(String(value)));
      const score = selected.length ? Math.round(selected.reduce((sum, value) => sum + Number(value), 0) / (selected.length * 2) * 100) : null;
      return { ...area, score, answers: answers.slice(index * 3, index * 3 + 3) };
    });
    const available = scores.filter((item) => item.score !== null);
    const overallScore = available.length ? Math.round(available.reduce((sum, item) => sum + item.score, 0) / available.length) : null;
    const priorities = [...available].sort((a, b) => a.score - b.score).slice(0, 2);
    return { answers, scores, overallScore, priorities, unknown: scores.filter((item) => item.score === null) };
  }

  function buildHome7PReport(result) {
    const lines = [
      'AUTOEVALUACIÓN COMERCIAL 7P',
      `RESULTADO GLOBAL: ${result.overallScore === null ? 'N/D' : result.overallScore} / 100`,
      '',
      'PRIORIDADES DE MEJORA:'
    ];
    if (result.priorities.length) result.priorities.forEach((item, index) => lines.push(`${index + 1}. ${item.name} (${item.score} %): ${item.action}`));
    else lines.push('No hay respuestas valorables suficientes para establecer prioridades.');
    lines.push('', 'DESGLOSE DE LAS 7 ÁREAS:');
    result.scores.forEach((item) => {
      lines.push(`- ${item.name}: ${item.score === null ? 'pendiente de evaluar' : `${item.score} %`}`);
      lines.push(`  Acción sugerida: ${item.action}`);
      lines.push(`  Respuestas: ${item.answers.map((value) => answerLabels[value] || 'sin respuesta').join(' | ')}`);
    });
    return lines.join('\n');
  }

  function buildHome7PPayload(values, result, search = '') {
    const utms = {};
    const params = new URLSearchParams(search || '');
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((key) => {
      if (params.get(key)) utms[key] = params.get(key).slice(0, 200);
    });
    return {
      source: 'pyme360_7p_home',
      name: String(values.name || '').trim(),
      email: String(values.email || '').trim(),
      business_name: String(values.business || '').trim(),
      sector: 'Diagnóstico comercial 7P',
      problem: buildHome7PReport(result),
      score_100: result.overallScore,
      newsletter_consent: Boolean(values.newsletter),
      privacy_consent: Boolean(values.privacy),
      utms
    };
  }

  const app = document.getElementById('app');
  if (typeof window !== 'undefined') window.pyme360Home7P = { areas, calculateHome7P, buildHome7PReport, buildHome7PPayload };
  if (!app) return;

  let step = 0;
  const answers = Array(21).fill(null);

  function renderQuestion() {
    const area = areas[Math.floor(step / 3)];
    app.innerHTML = `<p class="muted">Pregunta ${step + 1} de 21 · ${area.name}</p><progress max="21" value="${step + 1}" aria-label="Progreso"></progress><h1 tabindex="-1">${area.questions[step % 3]}</h1><fieldset><legend>Elige una respuesta</legend>${Object.entries(answerLabels).map(([value, label]) => `<label class="option"><input type="radio" name="answer" value="${value}" ${answers[step] === value ? 'checked' : ''}>${label}</label>`).join('')}</fieldset><p id="notice" role="alert"></p><div class="actions">${step ? '<button class="secondary" id="back" type="button">Anterior</button>' : ''}<button id="next" type="button">${step === 20 ? 'Ver mis resultados' : 'Siguiente'}</button></div>`;
    document.getElementById('back')?.addEventListener('click', () => { step -= 1; renderQuestion(); });
    document.getElementById('next').addEventListener('click', () => {
      const checked = app.querySelector('input[name="answer"]:checked');
      if (!checked) {
        document.getElementById('notice').textContent = 'Elige una respuesta para continuar.';
        return;
      }
      answers[step] = checked.value;
      if (step < 20) { step += 1; renderQuestion(); } else renderResult();
    });
    app.querySelector('h1').focus({ preventScroll: true });
  }

  function renderResult() {
    const result = calculateHome7P(answers);
    app.innerHTML = `<h1>Tu autoevaluación 7P</h1><p>Resultado global: <strong>${result.overallScore === null ? 'No calculable todavía' : `${result.overallScore} / 100`}</strong>. Este resultado se basa en lo que has respondido y no sustituye una revisión de tu negocio.</p>${result.priorities.length ? `<h2>Tus prioridades de mejora</h2><ol>${result.priorities.map((item) => `<li><strong>${item.name}</strong>: ${item.action}</li>`).join('')}</ol>` : '<p>No hay respuestas suficientes para establecer prioridades.</p>'}<h2>Tus siete áreas</h2><ul>${result.scores.map((item) => `<li><strong>${item.name}:</strong> ${item.score === null ? 'pendiente de evaluar' : `${item.score} %`}</li>`).join('')}</ul>${result.unknown.length ? '<p>Las áreas sin respuestas valorables quedan pendientes de evaluar.</p>' : ''}<div class="actions"><button id="print" type="button">Guardar o imprimir</button><button class="secondary" id="restart" type="button">Repetir evaluación</button></div><form id="report-form"><h2>Recibe tu resultado por email</h2><label class="report-field">Tu nombre<input name="name" autocomplete="name" required maxlength="100"></label><label class="report-field">Correo electrónico<input name="email" type="email" autocomplete="email" required maxlength="200"></label><label class="report-field">Nombre del negocio<input name="business" required maxlength="160"></label><label class="report-field checkbox-field"><input name="privacy" type="checkbox" required> Acepto la <a href="/privacidad.html" target="_blank" rel="noopener">política de privacidad</a>.</label><label class="report-field checkbox-field"><input name="newsletter" type="checkbox"> Quiero recibir comunicaciones comerciales.</label><button type="submit">Enviar mi informe</button><p id="report-status" role="status" aria-live="polite"></p></form>`;
    document.getElementById('report-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      const button = form.querySelector('button[type="submit"]');
      const status = document.getElementById('report-status');
      button.disabled = true;
      status.textContent = 'Enviando tu informe…';
      const data = new FormData(form);
      const payload = buildHome7PPayload({
        name: data.get('name'), email: data.get('email'), business: data.get('business'),
        privacy: data.has('privacy'), newsletter: data.has('newsletter')
      }, result, typeof window !== 'undefined' && window.location ? window.location.search : '');
      try {
        const response = await fetch('/procesar-lead.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const responseData = await response.json();
        if (!response.ok || !responseData.ok) throw new Error('Solicitud no guardada');
        if (typeof window.pyme360Track === 'function') window.pyme360Track('generate_lead', { form_name: 'diagnostico_7p_home', lead_source: 'home' });
        status.textContent = responseData.email_sent ? 'Tu solicitud se ha guardado y el informe ha sido enviado. Revisa también spam o promociones.' : 'Tu solicitud se ha guardado, pero no hemos podido confirmar el envío del informe. Contacta con info@pyme360.online.';
        button.textContent = responseData.email_sent ? 'Informe enviado' : 'Envío no confirmado';
      } catch (error) {
        button.disabled = false;
        status.textContent = 'No hemos podido guardar la solicitud. Revisa los datos o contacta con info@pyme360.online.';
      }
    });
    document.getElementById('print').addEventListener('click', () => window.print());
    document.getElementById('restart').addEventListener('click', () => { answers.fill(null); step = 0; renderQuestion(); });
  }

  document.getElementById('start')?.addEventListener('click', renderQuestion);
})();
