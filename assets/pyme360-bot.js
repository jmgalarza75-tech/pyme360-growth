(function () {
  if (window.__pyme360BotInitialized) return;
  window.__pyme360BotInitialized = true;

  const scriptEl = document.currentScript || document.querySelector('script[src*="pyme360-bot.js"]');
  const scriptSrc = scriptEl ? scriptEl.src : '/assets/pyme360-bot.js';
  const baseUrl = scriptSrc.replace(/\/assets\/pyme360-bot\.js(\?.*)?$/, '');

  const AVATAR_URL = `${baseUrl}/assets/pyme360-bot-avatar.jpg`;
  const PRIVACY_URL = `${baseUrl}/privacidad.html`;
  const LEAD_ENDPOINT = `${baseUrl}/procesar-lead.php`;
  const WHATSAPP_NUMBER = '34686184291';

  const state = {
    step: 1,
    businessType: '',
    goal: '',
    stage: ''
  };

  function getRecommendation() {
    if (state.businessType === 'Alojamiento rural / turístico') {
      return {
        title: 'Plan Reservas Directas (Alojamientos)',
        desc: 'Auditoría comercial, visibilidad en Google y mejoras en tu web para captar huéspedes sin comisiones de portales.'
      };
    }
    if (state.goal === 'Salir primero en Google Maps') {
      return {
        title: 'Puesta a punto de SEO Local (desde 350 €)',
        desc: 'Optimizamos tu ficha de Google Maps, consistencia NAP y Schema local para captar llamadas en tu zona.'
      };
    }
    if (state.goal === 'Mantenimiento y soporte técnico') {
      return {
        title: 'Mantenimiento y Soporte Web (desde 40 €/mes)',
        desc: 'Copias automáticas, seguridad activa, actualizaciones y cambios mensuales sin preocupaciones.'
      };
    }
    return {
      title: 'Web + Sistema de Captación (desde 890 €)',
      desc: 'Diseño web rápido en WordPress con SEO local de base, WhatsApp directo y enfoque a conversión.'
    };
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'p360-bot-fab';
  fab.setAttribute('aria-label', 'Abrir asistente Pyme360');
  fab.innerHTML =
    `<img class="p360-bot-fab-avatar" src="${AVATAR_URL}" alt="Asistente Pyme360">` +
    `<span class="p360-bot-fab-dot" aria-hidden="true"></span>`;

  let bubbleDismissed = false;
  const bubble = document.createElement('div');
  bubble.className = 'p360-bot-bubble';
  bubble.setAttribute('role', 'button');
  bubble.setAttribute('tabindex', '0');
  bubble.setAttribute('aria-label', 'Abrir asistente Pyme360');
  bubble.innerHTML =
    `<button type="button" class="p360-bot-bubble-close" aria-label="Ocultar mensaje">&times;</button>` +
    `<strong>¡Hola! Soy Chacho.</strong> Por lo que veo quieres mejorar tu presencia digital… ¿hablamos?`;

  const panel = document.createElement('aside');
  panel.className = 'p360-bot-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Asistente rápido Pyme360');
  panel.innerHTML =
    `<div class="p360-bot-head">` +
      `<div class="p360-bot-head-info">` +
        `<img class="p360-bot-head-avatar" src="${AVATAR_URL}" alt="Pyme360 Bot">` +
        `<div>` +
          `<p class="p360-bot-head-title">Chacho · Pyme360</p>` +
          `<p class="p360-bot-head-sub">Tu aliado en presencia digital</p>` +
        `</div>` +
      `</div>` +
      `<button type="button" class="p360-bot-close" aria-label="Cerrar asistente">&times;</button>` +
    `</div>` +
    `<div class="p360-bot-progress"><div class="p360-bot-progress-bar"></div></div>` +
    `<div class="p360-bot-body"></div>`;

  document.body.appendChild(bubble);
  document.body.appendChild(fab);
  document.body.appendChild(panel);

  const bodyEl = panel.querySelector('.p360-bot-body');
  const progressBar = panel.querySelector('.p360-bot-progress-bar');
  const closeBtn = panel.querySelector('.p360-bot-close');
  const bubbleCloseBtn = bubble.querySelector('.p360-bot-bubble-close');

  function togglePanel(forceOpen) {
    const open = typeof forceOpen === 'boolean' ? forceOpen : !panel.classList.contains('is-open');
    panel.classList.toggle('is-open', open);
    fab.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      bubble.classList.add('is-hidden');
      renderStep();
    } else if (!bubbleDismissed) {
      bubble.classList.remove('is-hidden');
    }
  }

  fab.addEventListener('click', function () { togglePanel(); });
  bubble.addEventListener('click', function (e) {
    if (e.target === bubbleCloseBtn) {
      bubbleDismissed = true;
      bubble.classList.add('is-hidden');
      return;
    }
    togglePanel(true);
  });
  bubble.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      togglePanel(true);
    }
  });
  closeBtn.addEventListener('click', function () { togglePanel(false); });

  function renderStep() {
    const pct = state.step === 1 ? '25%' : state.step === 2 ? '50%' : state.step === 3 ? '75%' : '100%';
    progressBar.style.width = pct;

    if (state.step === 1) {
      bodyEl.innerHTML =
        `<p class="p360-bot-q">¿Qué tipo de negocio tienes?</p>` +
        `<p class="p360-bot-hint">Elige una opción para orientarte sin rodeos.</p>` +
        `<div class="p360-bot-options">` +
          optionBtn('🏡', 'Alojamiento rural / turístico', 'Casas rurales, villas o complejos', 'Alojamiento rural / turístico') +
          optionBtn('🏪', 'Negocio local / comercio', 'Restaurante, clínica, tienda o despacho', 'Negocio local / comercio') +
          optionBtn('🚀', 'Empresa de servicios / B2B', 'Consultoría, reformas o servicios', 'Empresa de servicios / B2B') +
        `</div>`;
      bindOptions('businessType', 2);
      return;
    }

    if (state.step === 2) {
      bodyEl.innerHTML =
        `<button type="button" class="p360-bot-back">← Volver</button>` +
        `<p class="p360-bot-q">¿Cuál es tu prioridad ahora?</p>` +
        `<div class="p360-bot-options">` +
          optionBtn('📍', 'Salir primero en Google Maps', 'SEO local y ficha optimizada', 'Salir primero en Google Maps') +
          optionBtn('🌐', 'Web nueva o renovar la actual', 'Rápida y enfocada a captar clientes', 'Web nueva o renovar la actual') +
          optionBtn('📈', 'Conseguir más clientes / reservas', 'Captación directa sin intermediarios', 'Conseguir más clientes / reservas') +
          optionBtn('🛡️', 'Mantenimiento y soporte técnico', 'Seguridad, copias y cambios al día', 'Mantenimiento y soporte técnico') +
        `</div>`;
      bindBack(1);
      bindOptions('goal', 3);
      return;
    }

    if (state.step === 3) {
      bodyEl.innerHTML =
        `<button type="button" class="p360-bot-back">← Volver</button>` +
        `<p class="p360-bot-q">¿En qué punto está tu proyecto?</p>` +
        `<div class="p360-bot-options">` +
          optionBtn('🌱', 'Empezando o sin web aún', 'Necesito lanzar una base sólida', 'Empezando o sin web aún') +
          optionBtn('🔧', 'Tengo web pero no convierte', 'Pocas llamadas o reservas directas', 'Tengo web pero no convierte') +
          optionBtn('⚡', 'Quiero escalar cuanto antes', 'Busco un plan claro ya mismo', 'Quiero escalar cuanto antes') +
        `</div>`;
      bindBack(2);
      bindOptions('stage', 4);
      return;
    }

    if (state.step === 4) {
      const rec = getRecommendation();
      bodyEl.innerHTML =
        `<button type="button" class="p360-bot-back">← Volver</button>` +
        `<div class="p360-bot-rec">` +
          `<span class="p360-bot-rec-tag">Recomendación Pyme360</span>` +
          `<h4>${escapeHtml(rec.title)}</h4>` +
          `<p>${escapeHtml(rec.desc)}</p>` +
        `</div>` +
        `<form class="p360-bot-form">` +
          `<input class="p360-bot-input" name="name" required placeholder="Tu nombre *">` +
          `<input class="p360-bot-input" name="phone" type="tel" required placeholder="Teléfono / WhatsApp *">` +
          `<input class="p360-bot-input" name="email" type="email" required placeholder="Email *">` +
          `<label class="p360-bot-check"><input type="checkbox" name="privacy" required> <span>Acepto la <a href="${PRIVACY_URL}" target="_blank" rel="noopener">política de privacidad</a> *</span></label>` +
          `<p class="p360-bot-error" hidden></p>` +
          `<button type="button" class="p360-bot-btn-wa" data-channel="whatsapp">Enviar y abrir WhatsApp</button>` +
          `<button type="button" class="p360-bot-btn-email" data-channel="email">Solo enviar por email</button>` +
        `</form>`;
      bindBack(3);
      bindForm(rec);
    }
  }

  function optionBtn(ico, title, sub, val) {
    return (
      `<button type="button" class="p360-bot-opt" data-val="${escapeHtml(val)}">` +
        `<span class="p360-bot-opt-ico" aria-hidden="true">${ico}</span>` +
        `<span class="p360-bot-opt-txt"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(sub)}</span></span>` +
      `</button>`
    );
  }

  function bindOptions(field, nextStep) {
    bodyEl.querySelectorAll('.p360-bot-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state[field] = btn.getAttribute('data-val') || '';
        state.step = nextStep;
        renderStep();
      });
    });
  }

  function bindBack(prevStep) {
    const backBtn = bodyEl.querySelector('.p360-bot-back');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        state.step = prevStep;
        renderStep();
      });
    }
  }

  function bindForm(rec) {
    const form = bodyEl.querySelector('.p360-bot-form');
    const errEl = form.querySelector('.p360-bot-error');

    async function handleSubmit(channel) {
      const name = form.elements.name.value.trim();
      const phone = form.elements.phone.value.trim();
      const email = form.elements.email.value.trim();
      const privacy = form.elements.privacy.checked;

      if (!name || !phone || !email) {
        errEl.textContent = 'Completa nombre, teléfono y email.';
        errEl.hidden = false;
        return;
      }
      if (!privacy) {
        errEl.textContent = 'Debes aceptar la política de privacidad.';
        errEl.hidden = false;
        return;
      }
      errEl.hidden = true;

      const summary =
        `Tipo: ${state.businessType} | Prioridad: ${state.goal} | Situación: ${state.stage} | Sugerencia: ${rec.title}`;

      try {
        fetch(LEAD_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name,
            phone: phone,
            email: email,
            business: state.businessType,
            problem: summary,
            privacy: true,
            source: 'closer_bot_pyme360'
          })
        });
      } catch (e) {
        // Silencioso para no bloquear la redirección a WhatsApp
      }

      if (channel === 'whatsapp') {
        const msg = encodeURIComponent(
          `Hola, acabo de completar el asistente de Pyme360:\n` +
          `• Nombre: ${name}\n` +
          `• Negocio: ${state.businessType}\n` +
          `• Prioridad: ${state.goal}\n` +
          `• Situación: ${state.stage}\n` +
          `• Plan sugerido: ${rec.title}`
        );
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener');
      }

      progressBar.style.width = '100%';
      bodyEl.innerHTML =
        `<div class="p360-bot-success">` +
          `<h4>¡Recibido, ${escapeHtml(name)}!</h4>` +
          `<p>Hemos registrado tu consulta (${escapeHtml(rec.title)}). Te responderemos en menos de 24 h laborables.</p>` +
        `</div>`;
    }

    form.querySelector('.p360-bot-btn-wa').addEventListener('click', function () {
      handleSubmit('whatsapp');
    });
    form.querySelector('.p360-bot-btn-email').addEventListener('click', function () {
      handleSubmit('email');
    });
  }
})();
