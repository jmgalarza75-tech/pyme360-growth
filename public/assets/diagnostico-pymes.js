(() => {
  'use strict';
  const areas = [
    {name:'Producto o servicio',action:'Describe a qué cliente ayudas, qué problema resuelves y por qué debería elegirte.', questions:['¿Tienes claro quién es tu cliente ideal?','¿Puedes explicar qué problema resuelve tu oferta?','¿Sabes qué diferencia tu negocio de otras opciones?']},
    {name:'Precio',action:'Revisa tus costes y compara el valor de tu oferta con las alternativas que considera tu cliente.', questions:['¿Conoces los costes y el margen de tus principales servicios o productos?','¿Tus precios reflejan el valor que aportas?','¿Revisas tus precios y resultados periódicamente?']},
    {name:'Canales de venta',action:'Revisa dónde te buscan tus clientes y facilita que puedan comprar, reservar o contactar.', questions:['¿Sabes por qué canales llegan tus clientes?','¿Les resulta fácil encontrar tu negocio en internet?','¿Pueden comprar, reservar o contactar fácilmente desde el móvil?']},
    {name:'Promoción',action:'Elige un canal prioritario y comprueba qué mensajes generan consultas reales.', questions:['¿Comunicas con claridad a quién ayudas y qué ofreces?','¿Tienes una forma constante de dar a conocer tu negocio?','¿Mides qué acciones de promoción generan consultas o ventas?']},
    {name:'Personas',action:'Define quién atiende cada consulta y acuerda cómo responder y hacer seguimiento.', questions:['¿Está claro quién atiende las consultas de los clientes?','¿Las personas que atienden conocen bien la oferta?','¿Recoges opiniones para mejorar la atención?']},
    {name:'Procesos',action:'Dibuja los pasos desde la primera consulta hasta la venta y elimina una fricción.', questions:['¿Tienes definido cómo atender una consulta hasta convertirla en venta?','¿Haces seguimiento de las consultas que no se convierten al momento?','¿Revisas qué pasos hacen perder tiempo o dificultan la compra?']},
    {name:'Evidencia física y digital',action:'Revisa si tu web, tus imágenes y tus reseñas transmiten confianza y muestran información actualizada.', questions:['¿Tu presencia digital transmite una imagen profesional y coherente?','¿Muestras pruebas de confianza, como reseñas o ejemplos reales?','¿La información que ve el cliente está actualizada y es clara?']}
  ];
  const app = document.getElementById('app');
  let step = 0;
  const answers = Array(21).fill(null);
  function question() {
    const area = areas[Math.floor(step / 3)];
    app.innerHTML = `<p class="muted">Pregunta ${step + 1} de 21 · ${area.name}</p><progress max="21" value="${step + 1}" aria-label="Progreso"></progress><h1>${area.questions[step % 3]}</h1><fieldset><legend>Elige una respuesta</legend>${[['0','Todavía no'],['1','En parte'],['2','Sí'],['na','No lo sé o no aplica']].map(([value,label]) => `<label class="option"><input type="radio" name="answer" value="${value}" ${answers[step] === value ? 'checked' : ''}>${label}</label>`).join('')}</fieldset><p id="notice" role="alert"></p><div class="actions">${step ? '<button class="secondary" id="back" type="button">Anterior</button>' : ''}<button id="next" type="button">${step === 20 ? 'Ver mis resultados' : 'Siguiente'}</button></div>`;
    document.getElementById('back')?.addEventListener('click', () => {step--; question();});
    document.getElementById('next').addEventListener('click', () => {
      const checked = app.querySelector('input[name="answer"]:checked');
      if (!checked) { document.getElementById('notice').textContent = 'Elige una respuesta para continuar.'; return; }
      answers[step] = checked.value;
      if (step < 20) { step++; question(); } else { result(); }
    });
    app.querySelector('h1').focus({preventScroll:true});
  }
  function result() {
    const scores = areas.map((area,i) => {
      const selected = answers.slice(i*3,i*3+3).filter(v => v !== 'na').map(Number);
      return { ...area, score:selected.length ? Math.round(selected.reduce((a,b)=>a+b,0)/(selected.length*2)*100) : null };
    });
    const available = scores.filter(x => x.score !== null);
    const priorities = [...available].sort((a,b)=>a.score-b.score).slice(0,2);
    const unknown = scores.filter(x=>x.score===null);
    app.innerHTML = `<h1>Tu autoevaluación 7P</h1><p>Este resultado se basa en lo que has respondido. No sustituye una revisión de tu negocio.</p>${priorities.length ? `<h2>Tus prioridades de mejora</h2><ol>${priorities.map(x=>`<li><strong>${x.name}</strong>: ${x.action}</li>`).join('')}</ol>` : '<p>No hay respuestas suficientes para establecer prioridades.</p>'}<h2>Tus siete áreas</h2><ul>${scores.map(x=>`<li><strong>${x.name}:</strong> ${x.score === null ? 'pendiente de evaluar' : x.score + ' %'}</li>`).join('')}</ul>${unknown.length ? '<p>Las áreas sin respuestas valorables quedan pendientes de evaluar.</p>' : ''}<div class="actions"><button id="print" type="button">Guardar o imprimir</button><button class="secondary" id="restart" type="button">Repetir evaluación</button></div>`;
    document.getElementById('print').addEventListener('click',()=>window.print());
    document.getElementById('restart').addEventListener('click',()=>{answers.fill(null);step=0;question();});
  }
  document.getElementById('start').addEventListener('click',question);
})();
