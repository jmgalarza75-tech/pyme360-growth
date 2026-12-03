# Diseño: entrada directa del diagnóstico 7P de la Home

Fecha: 2026-12-03  
Estado: aprobado para implementación

## Objetivo

Reducir la fricción de entrada del diagnóstico general de la Home. El bloque `#diagnostico`, que ya ocupa la segunda posición de la página, debe mostrar directamente la primera pregunta del cuestionario, siguiendo la referencia visual aportada por José.

## Flujo aprobado

1. El usuario llega al segundo bloque y ve inmediatamente «Pregunta 1 de 21» con la pregunta de Producto o servicio.
2. Completa las 21 preguntas 7P con la navegación anterior/siguiente existente.
3. Después de la pregunta 21 aparece una pantalla breve de contexto comercial:
   - necesidades que quiere mejorar: obligatorio seleccionar al menos una;
   - prioridad principal: opcional;
   - sector o actividad: opcional;
   - tamaño aproximado: opcional.
4. Se muestra el resultado 7P y el contexto declarado.
5. Dentro del mismo bloque se mantiene el formulario corto para nombre, email, negocio y consentimiento de privacidad, que desbloquea el informe por correo.

La pantalla de necesidades que actualmente aparece antes de la pregunta 1 se elimina de esa posición, pero sus datos y su contrato de backend se conservan después de la pregunta 21. El embudo de alojamientos rurales no cambia.

## Interacción y accesibilidad

- Se conserva el indicador «Pregunta N de 21», el foco visible, la navegación «Anterior» y el guardado de la respuesta antes de retroceder.
- Al renderizar el resultado, el encabezado recibe foco programático seguro.
- La pantalla de contexto debe poder completarse con teclado y mantener foco visible en checkbox, select y campos de texto.
- Los datos opcionales no bloquean la continuación; la falta de necesidades seleccionadas sí muestra un mensaje junto a la pantalla de contexto.
- Se respetan los estilos responsive actuales: una columna y controles de ancho completo en móvil, sin desbordamiento horizontal.

## Datos y entrega

- El cálculo 7P continúa usando las mismas 21 respuestas y la misma escala.
- `selected_needs`, `primary_need`, `sector` y `business_size` siguen formando parte del payload `pyme360_7p_home`.
- La prioridad se normaliza para pertenecer a las necesidades seleccionadas; si no se elige, se usa una prioridad vacía o coherente con la primera necesidad disponible.
- El informe visible, el correo de administración y la copia para el usuario conservan el contexto inicial.
- La persistencia MySQL usa las columnas ampliadas y la migración documentada en `schema.sql`; el fallback para esquemas antiguos conserva el contexto dentro del informe.

## Alcance de cambios

- `assets/diagnostico-pymes.js` y `public/assets/diagnostico-pymes.js`: mover la pantalla de contexto después de las 21 preguntas y arrancar en la pregunta 1.
- `assets/diagnostico-pymes-home.css` y su réplica pública: ajustar únicamente el estado visual necesario para la nueva entrada.
- `tests/diagnostico-pymes.test.cjs` y pruebas de interacción: cubrir el orden pregunta → contexto → resultado.
- `CLAUDE.md` y `checklist.md`: documentar el nuevo flujo después de verificarlo.
- No se modifican `alojamientos-rurales/`, el motor 7P rural ni su cuestionario.

## Criterios de aceptación

- Al cargar `#diagnostico`, la pregunta 1 es visible sin pulsar «Empezar mi evaluación».
- Las 21 preguntas se pueden completar y retroceder sin perder respuestas.
- La pantalla de contexto aparece solo después de la pregunta 21.
- No se puede avanzar sin seleccionar al menos una necesidad; sector, tamaño y prioridad sí pueden quedar vacíos.
- El resultado muestra el contexto y el formulario corto sigue enviando el informe.
- Root y `public/` mantienen paridad.
- Pasan las pruebas específicas, `php -l` y `git diff --check`; se revisa el resultado en escritorio y móvil.
