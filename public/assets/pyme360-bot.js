(function () {
  if (window.__pyme360BotInitialized) return;
  window.__pyme360BotInitialized = true;

  const scriptEl = document.currentScript || document.querySelector('script[src*="pyme360-bot.js"]');
  const scriptSrc = scriptEl ? scriptEl.src : '/assets/pyme360-bot.js';
  const baseUrl = scriptSrc.replace(/\/assets\/pyme360-bot\.js(\?.*)?$/, '');

  const AVATAR_URL = `${baseUrl}/assets/chacho-bot.png`;
  const TORSO_URL = `${baseUrl}/assets/chacho-torso.png`;
  const HEAD_URL = `${baseUrl}/assets/chacho-head.png`;
  const ARM_URL = `${baseUrl}/assets/chacho-arm.png`;
  const PRIVACY_URL = `${baseUrl}/privacidad.html`;
  const LEAD_ENDPOINT = `${baseUrl}/procesar-lead.php`;
  const WHATSAPP_NUMBER = '34686184291';

  const FLOWS = {
    alojamiento: {
      label: 'Alojamiento rural / turístico',
      q2: '¿Qué te preocupa más de tus reservas?',
      opts2: [
        { ico: '🔑', title: 'Depender menos de Booking / Airbnb', sub: 'Más reservas directas sin comisiones', val: 'Reducir dependencia de OTAs' },
        { ico: '🌐', title: 'Web o reserva difícil en móvil', sub: 'Cuesta ver disponibilidad y contactar', val: 'Mejorar web y reserva móvil' },
        { ico: '📍', title: 'Poca visibilidad en Google', sub: 'No salgo cuando buscan alojamiento', val: 'Visibilidad en Google y mapas' },
        { ico: '📉', title: 'Baja ocupación en fechas valle', sub: 'Necesito atraer escapadas todo el año', val: 'Llenar fechas valle' }
      ],
      q3: '¿Qué tipo de alojamiento gestionas?',
      opts3: [
        { ico: '🏠', title: 'Casa rural o villa independiente', sub: 'Gestión directa de 1 propiedad', val: 'Casa rural independiente' },
        { ico: '🏘️', title: 'Complejo o varias unidades', sub: 'Varios apartamentos o casas', val: 'Complejo multiunidad' },
        { ico: '🏨', title: 'Hotel rural / pequeño hotel', sub: 'Habitaciones y venta directa continua', val: 'Hotel rural' }
      ]
    },
    local: {
      label: 'Negocio local / comercio',
      q2: '¿Qué quieres mejorar primero en tu zona?',
      opts2: [
        { ico: '📍', title: 'Salir arriba en Google Maps', sub: 'Más llamadas y visitas desde tu ciudad', val: 'Posicionar en Google Maps' },
        { ico: '🌐', title: 'Web nueva o renovar la actual', sub: 'Imagen profesional que dé confianza', val: 'Web nueva o renovación' },
        { ico: '⭐', title: 'Más reseñas y reputación local', sub: 'Destacar frente a negocios cercanos', val: 'Reseñas y reputación local' },
        { ico: '🛡️', title: 'Mantenimiento y soporte técnico', sub: 'Seguridad, copias y cambios al día', val: 'Mantenimiento web' }
      ],
      q3: '¿En qué punto está tu negocio?',
      opts3: [
        { ico: '🌱', title: 'Recién abierto o sin web aún', sub: 'Necesito presencia local desde cero', val: 'Empezando desde cero' },
        { ico: '🔧', title: 'Tengo ficha o web, pero sin llamadas', sub: 'Pocas consultas de clientes cercanos', val: 'Con presencia pero sin contactos' },
        { ico: '⚡', title: 'Negocio consolidado buscando crecer', sub: 'Quiero captar más en mi zona', val: 'Consolidado buscando crecer' }
      ]
    },
    b2b: {
      label: 'Empresa de servicios / B2B',
      q2: '¿Cuál es tu prioridad comercial ahora?',
      opts2: [
        { ico: '🎯', title: 'Captar clientes cualificados', sub: 'Solicitudes reales de presupuesto', val: 'Captación de leads cualificados' },
        { ico: '🌐', title: 'Web profesional orientada a ventas', sub: 'Explicar mejor servicios y valor', val: 'Web corporativa orientada a ventas' },
        { ico: '🔍', title: 'Posicionamiento en Google (SEO)', sub: 'Aparecer cuando buscan tu servicio', val: 'SEO y visibilidad orgánica' },
        { ico: '🛠️', title: 'Soporte y evolución técnica', sub: 'Web rápida, segura y actualizada', val: 'Soporte y evolución web' }
      ],
      q3: '¿Cuál es la situación de tu empresa?',
      opts3: [
        { ico: '🌱', title: 'Nueva etapa o relanzamiento', sub: 'Necesito una imagen sólida de entrada', val: 'Relanzamiento / nueva etapa' },
        { ico: '🔧', title: 'Web anticuada que no convierte', sub: 'No refleja el nivel real del negocio', val: 'Web anticuada sin conversión' },
        { ico: '📈', title: 'Escalar captación cuanto antes', sub: 'Busco un plan claro de crecimiento', val: 'Escalar captación' }
      ]
    }
  };

  const state = {
    step: 1,
    segment: 'local',
    businessType: '',
    goal: '',
    stage: ''
  };

  function getRecommendation() {
    if (state.segment === 'alojamiento') {
      return {
        title: `Plan Reservas Directas · ${state.stage}`,
        desc: `Enfoque específico para ${state.goal.toLowerCase()}: revisión comercial, visibilidad en Google y canal directo ágil.`
      };
    }
    if (state.segment === 'local') {
      if (state.goal === 'Posicionar en Google Maps' || state.goal === 'Reseñas y reputación local') {
        return {
          title: 'Puesta a punto de SEO Local (desde 350 €)',
          desc: 'Optimizamos tu ficha de Google Maps, consistencia de datos (NAP), Schema local y protocolo de reseñas.'
        };
      }
      if (state.goal === 'Mantenimiento web') {
        return {
          title: 'Mantenimiento y Soporte Web (desde 40 €/mes)',
          desc: 'Copias automáticas, seguridad activa, actualizaciones y cambios mensuales sin preocupaciones.'
        };
      }
      return {
        title: 'Web Local + Captación (desde 890 €)',
        desc: 'Web rápida en WordPress con WhatsApp directo, SEO local de base y enfoque claro a llamadas.'
      };
    }
    if (state.goal === 'Soporte y evolución web') {
      return {
        title: 'Mantenimiento y Soporte Pro (desde 40 €/mes)',
        desc: 'Seguridad activa, rendimiento optimizado y soporte continuo para que tu web no falle.'
      };
    }
    if (state.stage === 'Escalar captación' || state.goal === 'Web corporativa orientada a ventas') {
      return {
        title: 'Web Corporativa + Sistema de Captación (desde 1.500 €)',
        desc: 'Estructura multipágina enfocada a conversión, autoridad de marca y captación de solicitudes.'
      };
    }
    return {
      title: 'Web Profesional + SEO Base (desde 890 €)',
      desc: 'Base digital sólida, rápida y enfocada a convertir visitas en presupuestos reales.'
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
    `<img class="p360-bot-fab-avatar" src="${TORSO_URL}" alt="Chacho, asistente Pyme360">` +
    `<span class="p360-bot-head-wrap" aria-hidden="true">` +
      `<img class="p360-bot-head-img" src="${HEAD_URL}" alt="">` +
      `<span class="p360-bot-wink"></span>` +
    `</span>` +
    `<span class="p360-bot-hand-wrap" aria-hidden="true">` +
      `<img class="p360-bot-hand" src="${ARM_URL}" alt="">` +
      `<span class="p360-bot-fx-repulsor"></span>` +
    `</span>` +
    `<span class="p360-bot-fx-chest" aria-hidden="true"></span>`;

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
        `<img class="p360-bot-head-avatar" src="${AVATAR_URL}" alt="Chacho Pyme360">` +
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
        `<p class="p360-bot-hint">Adapto las preguntas y el plan a tu mercado.</p>` +
        `<div class="p360-bot-options">` +
          optionBtn('🏡', 'Alojamiento rural / turístico', 'Casas rurales, villas, hoteles o complejos', 'alojamiento') +
          optionBtn('🏪', 'Negocio local / comercio', 'Restaurante, clínica, tienda o despacho', 'local') +
          optionBtn('🚀', 'Empresa de servicios / B2B', 'Consultoría, reformas o servicios', 'b2b') +
        `</div>`;
      bodyEl.querySelectorAll('.p360-bot-opt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const seg = btn.getAttribute('data-val') || 'local';
          state.segment = seg;
          state.businessType = FLOWS[seg].label;
          state.goal = '';
          state.stage = '';
          state.step = 2;
          renderStep();
        });
      });
      return;
    }

    const flow = FLOWS[state.segment] || FLOWS.local;

    if (state.step === 2) {
      bodyEl.innerHTML =
        `<button type="button" class="p360-bot-back">← Volver</button>` +
        `<p class="p360-bot-q">${escapeHtml(flow.q2)}</p>` +
        `<div class="p360-bot-options">` +
          flow.opts2.map(function (o) { return optionBtn(o.ico, o.title, o.sub, o.val); }).join('') +
        `</div>`;
      bindBack(1);
      bindOptions('goal', 3);
      return;
    }

    if (state.step === 3) {
      bodyEl.innerHTML =
        `<button type="button" class="p360-bot-back">← Volver</button>` +
        `<p class="p360-bot-q">${escapeHtml(flow.q3)}</p>` +
        `<div class="p360-bot-options">` +
          flow.opts3.map(function (o) { return optionBtn(o.ico, o.title, o.sub, o.val); }).join('') +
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
          `<span class="p360-bot-rec-tag">Recomendación de Chacho</span>` +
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
    const waButton = form.querySelector('.p360-bot-btn-wa');
    const emailButton = form.querySelector('.p360-bot-btn-email');
    let submitting = false;

    async function handleSubmit(channel) {
      if (submitting) return;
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
        `Segmento: ${state.businessType} | Prioridad: ${state.goal} | Perfil: ${state.stage} | Sugerencia: ${rec.title}`;

      submitting = true;
      waButton.disabled = true;
      emailButton.disabled = true;
      let result;
      try {
        const response = await fetch(LEAD_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name,
            phone: phone,
            email: email,
            business: state.businessType,
            problem: summary,
            privacy_consent: true,
            source: 'closer_bot_pyme360'
          })
        });
        result = await response.json();
        if (!response.ok || !result || result.ok !== true) throw new Error('Lead not confirmed');
      } catch (e) {
        errEl.textContent = 'No hemos podido confirmar el registro. Puedes volver a intentarlo.';
        errEl.hidden = false;
        submitting = false;
        waButton.disabled = false;
        emailButton.disabled = false;
        return;
      }

      let whatsappUrl = '';
      if (channel === 'whatsapp') {
        const msg = encodeURIComponent(
          `Hola, acabo de hablar con Chacho en Pyme360:\n` +
          `• Nombre: ${name}\n` +
          `• Sector: ${state.businessType}\n` +
          `• Prioridad: ${state.goal}\n` +
          `• Perfil: ${state.stage}\n` +
          `• Plan sugerido: ${rec.title}`
        );
        whatsappUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + msg;
        try { window.open(whatsappUrl, '_blank', 'noopener'); } catch (e) { /* El enlace queda disponible. */ }
      }

      const emailNotice = result.email_sent === false
        ? '<p>La consulta se ha guardado, pero no hemos podido confirmar el envío del correo.</p>'
        : '';
      const whatsappLink = whatsappUrl
        ? '<p><a href="' + escapeHtml(whatsappUrl) + '" target="_blank" rel="noopener">Abrir WhatsApp</a></p>'
        : '';
      progressBar.style.width = '100%';
      bodyEl.innerHTML =
        `<div class="p360-bot-success">` +
          `<h4>¡Recibido, ${escapeHtml(name)}!</h4>` +
          `<p>Hemos registrado tu consulta (${escapeHtml(rec.title)}). Te responderemos en menos de 24 h laborables.</p>` +
        emailNotice + whatsappLink +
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
