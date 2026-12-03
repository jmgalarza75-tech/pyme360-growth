# Diseño: entrada personalizada para el diagnóstico 7P de la Home

## Objetivo

Convertir el segundo bloque de la Home en el recorrido completo del diagnóstico: primero se pregunta qué quiere mejorar la persona, después se completa el cuestionario 7P y, solo tras mostrar el resultado, se solicitan los datos mínimos para enviar el informe. El formulario genérico largo del final de la Home desaparece.

## Decisión de producto

Se adopta un flujo progresivo inspirado en el diagnóstico de alojamientos rurales. No se crearán cuestionarios distintos para cada perfil: las prioridades iniciales contextualizarán el informe, pero las 21 preguntas y la puntuación 7P seguirán siendo comunes para mantener comparabilidad y sencillez.

## Recorrido propuesto dentro del segundo bloque de la Home

1. **Personalización inicial**
   - Título: «¿Qué te gustaría mejorar en tu negocio?»
   - Texto breve explicando que las respuestas adaptarán las prioridades del diagnóstico.
   - Opciones seleccionables A–H, con selección múltiple y una prioridad principal opcional:
     - Conseguir más clientes y ventas.
     - Mejorar la web y la conversión.
     - Aparecer mejor en Google.
     - Mejorar precios y rentabilidad.
     - Organizar el seguimiento de contactos.
     - Mejorar publicidad y redes.
     - Definir mejor la oferta.
     - Todavía no lo tengo claro.
   - Datos contextuales ligeros: sector/actividad y tamaño aproximado opcionales; no pedir email aquí.

2. **Cuestionario 7P**
   - Mantener las 21 preguntas y las respuestas «Todavía no», «En parte», «Sí» y «No lo sé o no aplica».
   - Mantener navegación anterior/siguiente, progreso y cálculo actual.
   - Guardar las necesidades seleccionadas en estado local del diagnóstico.

3. **Resultado inmediato**
   - Mostrar puntuación global, prioridades calculadas por las 7P y desglose de las siete áreas.
   - Combinar las necesidades declaradas con las puntuaciones para redactar una introducción contextual, sin alterar la puntuación objetiva.
   - Mantener «Guardar o imprimir» y «Repetir evaluación».

4. **Entrega del informe**
   - Mantener el formulario corto dentro del resultado y dentro del segundo bloque: nombre, email, negocio, privacidad y newsletter opcional.
   - Incluir en el payload `selected_needs`, `primary_need`, sector/tamaño si fueron facilitados y el informe completo.
   - Mantener el origen `pyme360_7p_home` y el comportamiento actual de guardado y correo.

5. **Cierre de la Home**
   - Retirar el formulario genérico largo `contacto-diagnostico` del final de la Home.
   - El segundo bloque con `id="diagnostico"` será el único punto de entrada y captación del diagnóstico.
   - Si se considera necesario conservar una salida de contacto adicional, dejar solo una CTA compacta hacia `contacto.html` o WhatsApp, sin duplicar campos.

## Experiencia y accesibilidad

- La primera pantalla debe parecer una decisión sencilla, no un formulario administrativo.
- Las opciones serán controles checkbox/labels completos, con foco visible y teclado.
- La prioridad principal será un radio/select claro y no obligatorio.
- En móvil las opciones ocuparán una columna; en escritorio podrán distribuirse en dos columnas.
- Cada cambio de paso anunciará el título/pregunta mediante foco y `aria-live` para el estado de validación.
- No se solicitará información personal antes de mostrar valor.

## Backend y datos

- Ampliar `buildHome7PPayload` con las selecciones iniciales.
- Añadirlas al informe de administración y al informe del usuario de forma legible.
- Sanear y limitar las cadenas recibidas en PHP; mantener la validación de privacidad y del informe.
- No cambiar el contrato existente para alojamientos ni sus recomendaciones.

## Analítica y pruebas

- Medir el inicio del diagnóstico, selección de necesidades, elección de prioridad, finalización y envío del informe.
- Añadir pruebas para: opciones A–H, selección múltiple, prioridad principal, payload, informe contextual y ausencia del formulario largo en la Home.
- Mantener paridad raíz/`public/`, revisión responsive, PHP lint y prueba del flujo completo.

## Criterios de aceptación

- El segundo bloque de la Home comienza el diagnóstico con la pantalla de prioridades.
- El mismo segundo bloque contiene preguntas, resultado y formulario corto de entrega.
- El formulario largo del final ya no aparece.
- Una persona puede completar el flujo sin email hasta ver su resultado.
- El informe recibido conserva las 21 respuestas, la puntuación 7P y las prioridades iniciales.
- El backend sigue guardando y preparando el correo con `source: pyme360_7p_home`.
