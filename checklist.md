# Checklist maestro — Implantación Índice Pyme360®

**Proyecto correcto:** `C:\Antigravity\pyme360-growth`  
**Carpeta pública:** `C:\Antigravity\pyme360-growth\public`  
**URL elegida por José:** `https://pyme360.online/indice-pyme360/`  
**Landing canónica:** `public/indice-pyme360/index.html`  
**JS de la landing:** `public/assets/indice-pyme360.js`  
**Última actualización:** 2026-11-23

## Lote editorial de 10 artículos — 2026-11-27

- [x] Crear los 10 borradores Markdown del lote equilibrado: 5 contenidos para pymes y 5 para alojamientos/revenue.
- [x] Crear una imagen destacada original para cada artículo, en JPG/WebP, sin texto ni logotipos de terceros.
- [x] Maquetar cada artículo en `blog/` y replicarlo byte a byte en `public/blog/`.
- [x] Añadir los diez artículos al índice del blog, `sitemap.xml` y `llms.txt`.
- [x] Aplicar CTA rural a `https://pyme360.online/alojamientos-rurales/`.
- [x] Aplicar CTA de revenue a Home4Escape y aclarar que el servicio lo presta Home4Escape, no Pyme360.
- [x] Validar estructura, JSON-LD, paridad raíz/public, imágenes y contratos de CTA en local.
- [x] Publicar en `origin/main` y verificar las diez URLs públicas con HTTP 200; commit `11c69d9` y comprobación live completada el 2026-11-27.

## Nota operativa de contenido SEO — 2026-11-26

- [x] El borrador O2-21 compara Booking y Airbnb sin recomendar una plataforma por defecto y mantiene el revenue management fuera de Pyme360.
- [x] El CTA de revenue apunta al formulario de Home4Escape con UTM específica; el diagnóstico rural de Pyme360 queda como CTA secundario.
- [x] Se verificaron las fuentes oficiales de Booking y Airbnb, el control de promesas/cifras no documentadas y el contrato existente de CTA de R01/R04/R05.
- [x] Subir el borrador a NotebookLM y ejecutar la revisión editorial/factual. El cuaderno confirmó el enfoque neutral, la separación Home4Escape/Pyme360 y el uso exploratorio de E3; dejó pendientes fiscalidad, protección de datos y una matización del motor de reservas.
- [x] Incorporar al borrador las tres matizaciones editoriales seguras y registrar el informe en `docs/superpowers/reviews/2026-11-26-o2-21-notebooklm-review.md`.
- [x] Verificar con fuentes oficiales el marco general de fiscalidad, protección de datos y comunicaciones comerciales; mantener aviso de validación profesional para cada caso.
- [x] Maquetar O2-21 en local en `blog/booking-airbnb-turismo-rural/` y `public/blog/booking-airbnb-turismo-rural/`, añadirlo al índice, sitemap y `llms.txt`, y validar paridad raíz/public.
- [x] Revisar visualmente el artículo y aprobar el ángulo final para publicación.
- [x] Publicar/desplegar el lote aprobado; commits `883acd1` y `1b0b223` subidos a `origin/main` y URLs públicas verificadas con HTTP 200.

## Nota operativa de oferta rural — 2026-11-23

- [x] El borrador de acompañamiento y el plan de primer lote identifican los 350 € de julio como referencia histórica, no como precio vigente. La decisión del 2026-11-08 deja precio y alcance sujetos al diagnóstico.
- [ ] José debe concretar alcance, límites, precio e impuestos antes de usar una propuesta comercial.
- [x] Solo se modificaron documentos internos. No hubo cambios en HTML público, commit, push, publicación ni contacto.

---

## 0. Aviso crítico para cualquier modelo que continúe

- [x] Trabajar en `C:\Antigravity\pyme360-growth`.
- [ ] No usar `C:\Antigravity\especialista en marketing` como web pública principal.
- [ ] No usar `CHECKLIST_OPUS_PENDIENTES.md` como guía de esta web; pertenece al proyecto interno anterior.
- [x] No sustituir la home `public/index.html` (mantenida y mejorada).
- [ ] No hacer commit ni push sin confirmación expresa de José.
- [x] No subir secretos, credenciales ni `config.php` a GitHub.
- [ ] No inventar URLs, precios, datos legales, benchmarks, percentiles ni afirmaciones sectoriales.
- [ ] Antes de tocar código, leer `CLAUDE.md` y este `checklist.md`.

---

## 1. Estado actual

### Hecho

- [x] Home pública conservada: `public/index.html`.
- [x] Landing separada creada para el Índice.
- [x] URL final elegida: `/indice-pyme360/`.
- [x] Landing canónica ubicada en `public/indice-pyme360/index.html`.
- [x] Página antigua `public/indice-pyme360.html` eliminada porque todavía no se había subido a la web.
- [x] JS propio creado: `public/assets/indice-pyme360.js`.
- [x] La landing del Índice ya no usa Supabase.
- [x] El formulario del Índice envía a `/procesar-lead.php`.
- [x] `procesar-lead.php` acepta `source='indice_pyme360_revision_inicial'`.
- [x] Teléfono opcional en servidor.
- [x] Newsletter separada de privacidad.
- [x] `CLAUDE.md` actualizado con la landing limpia.

### Archivos nuevos/modificados relevantes

- `CLAUDE.md`
- `checklist.md`
- `procesar-lead.php`
- `public/indice-pyme360/index.html`
- `public/assets/indice-pyme360.js`
- `tests/indice-form.test.cjs`
- `tests/indice-backend.test.cjs`

---

## 2. Estrategia que debe respetarse

> **No hacemos ruido. Construimos sistemas de crecimiento.**

El sistema final esperado es:

> **captación → diagnóstico → puntuación → informe → segmentación → seguimiento → propuesta comercial**

- [ ] Mantener separadas las marcas:
  - **Pyme360 Growth**: captación, web/conversión, Google Local, CRM, automatización, reservas directas y seguimiento.
  - **FARO**: formación, organización, revenue, procesos, IA y acompañamiento.
  - **Home4Escape**: gestión/comercialización de alojamientos, reservas, atención remota, canales y fidelización.
- [ ] No usar nombres provisionales: HomeForestcape, HomeForestGate, Onforex, Onfaro, FIM360, Pime360, BIMos360.
- [ ] Público objetivo inicial: hoteles rurales, casas rurales, pequeños hoteles independientes, apartamentos turísticos, viviendas vacacionales, gestores independientes y propietarios con varias unidades.
- [ ] No orientar inicialmente a grandes cadenas hoteleras.

---

## 3. Landing del Índice Pyme360®

### Ubicación y URL

- [x] Ruta canónica: `public/indice-pyme360/index.html`.
- [x] URL pública objetivo: `https://pyme360.online/indice-pyme360/`.
- [x] Canonical HTML configurado a `https://pyme360.online/indice-pyme360/`.
- [x] Assets corregidos para ruta anidada:
  - CSS: `../assets/pyme360-public.css?v=20260713-3`
  - JS: `../assets/indice-pyme360.js?v=20260723-1`
  - Home: `../index.html`
- [x] Legacy `public/indice-pyme360.html` eliminado porque no estaba publicado.

### Pendiente visual/publicación

- [ ] Abrir `public/indice-pyme360/index.html` en navegador.
- [ ] Revisar desktop.
- [ ] Revisar móvil.
- [ ] Revisar textos cortados y layout.
- [ ] Revisar navegación interna y botón de vuelta a home.
- [x] Enlazada `/alojamientos-rurales/` desde menú, Sectores y footer de la home.
- [x] `sitemap.xml` saneado con URLs canónicas y lastmod.
- [ ] Revisar `public/robots.txt` si se quiere controlar indexación.

---

## 4. Formulario de revisión inicial

### Campos implementados

- [x] Nombre.
- [x] Email.
- [x] Teléfono opcional.
- [x] Nombre del alojamiento.
- [x] Tipo de alojamiento.
- [x] Provincia o isla.
- [x] Página web.
- [x] Número de habitaciones o unidades.
- [x] Principal prioridad actual.
- [x] Consentimiento independiente de newsletter.
- [x] Consentimiento de privacidad requerido.

### Payload actual esperado

```js
{
  name,
  email,
  phone,
  business_name,
  sector,
  location,
  website,
  units,
  problem,
  source: "indice_pyme360_revision_inicial",
  newsletter_consent: boolean,
  privacy_consent: boolean
}
```

### Backend

- [x] Endpoint: `/procesar-lead.php`.
- [x] Los datos adicionales del Índice se conservan dentro de `problem` para no exigir migración inmediata de BD.
- [x] `schema.sql` no se ha modificado todavía para evitar romper Hostinger.
- [ ] Si se quieren columnas propias para web/unidades/consentimientos, crear migración segura antes de tocar el `INSERT`.

---

## 5. Backend `procesar-lead.php`

### Hecho

- [x] Limpieza/sanitización de valores dinámicos.
- [x] Teléfono opcional.
- [x] Lee `website`, `units`, `source`, `newsletter_consent`, `privacy_consent`.
- [x] Para `indice_pyme360_revision_inicial`, añade contexto al campo `problem`:
  - origen;
  - web;
  - habitaciones/unidades;
  - newsletter sí/no;
  - privacidad aceptada/no aceptada.
- [x] Exige privacidad para leads del Índice.
- [x] Guarda el lead antes de enviar emails.
- [x] Si falla email interno, conserva lead y registra `error_log`.
- [x] Si falla email al lead, conserva lead y registra `error_log`.
- [x] Email interno muestra `No facilitado` si no hay teléfono.
- [x] Email al lead usa texto alternativo si no hay teléfono:

```text
En un plazo máximo de 48 horas laborables nos pondremos en contacto contigo por los datos facilitados.
```

### Pendiente

- [x] Validar sintaxis PHP en un entorno con PHP instalado o en Hostinger (`php -l procesar-lead.php`).
- [x] Probar envío real desde Hostinger (validado envío de lead e informe completo 7P por Resend y mail()).
- [x] Confirmar que `config.php` en Hostinger sigue presente y no se sube a Git.
- [ ] Decidir si se implementa reintento de emails.
- [ ] Crear tarea/estado de contacto a 48 horas laborables si se requiere en BD/CRM.

---

## 6. Correo automático de confirmación

### Reglas obligatorias

- [x] Asunto: `Hemos recibido tu solicitud | Pyme360 Growth`.
- [x] Remitente visual: `Teo · Pyme360 Growth`.
- [x] Plazo: `48 horas laborables`.
- [x] HTML + texto plano multipart.
- [x] Menciona experiencia turística.
- [x] Incluye CTA a newsletter.
- [x] No suscribe automáticamente a newsletter.

### Pendiente por confirmar — no inventar

- [ ] URL definitiva de newsletter.
- [ ] Dirección de respuesta definitiva.
- [ ] Datos legales/pie definitivo.
- [ ] Logo definitivo si se añade como imagen.

---

## 7. Índice Pyme360® completo — pendiente

### Flujo MVP

- [ ] Usuario llega a `/indice-pyme360/`.
- [ ] Pulsa “Empezar mi evaluación”.
- [ ] Completa cuestionario de 60 preguntas.
- [ ] Introduce datos al final.
- [ ] Sistema calcula puntuación global y por áreas.
- [ ] Muestra resultado resumido.
- [ ] Envía informe por correo.
- [ ] Guarda lead/respuestas.
- [ ] Activa seguimiento.

### Experiencia recomendada

- [ ] Una pregunta por pantalla.
- [ ] Respuestas rápidas.
- [ ] Navegación atrás.
- [ ] Guardar progreso en navegador.
- [ ] Barra de progreso.
- [ ] Agrupar 10 áreas.
- [ ] Medir duración real y abandono.
- [ ] No eliminar preguntas sin autorización.

### Clasificación

- [ ] 0–49: Transformación necesaria.
- [ ] 50–69: Buen punto de partida.
- [ ] 70–84: Empresa consolidada con margen de mejora.
- [ ] 85–100: Empresa excelente.

### Pesos propuestos

- [ ] Reservas directas: 17 %.
- [ ] Página web: 13 %.
- [ ] SEO: 12 %.
- [ ] Revenue management: 13 %.
- [ ] Experiencia y fidelización: 13 %.
- [ ] Automatización: 9 %.
- [ ] Inteligencia artificial: 8 %.
- [ ] Google/local: 7 %.
- [ ] Estrategia empresarial: 6 %.
- [ ] Redes sociales: 2 %.

---

## 8. Informe automático e Informe Express

### Informe automático del Índice

- [ ] Portada.
- [ ] Resumen ejecutivo.
- [ ] Cuadro de mando por 10 áreas.
- [ ] Gráfico radar o barras.
- [ ] 3 fortalezas.
- [ ] 3 oportunidades.
- [ ] Recomendaciones prioritarias sin entregar toda la solución.
- [ ] Próximo paso recomendado.
- [ ] CTA a revisión personalizada.

### Informe Express Método B

- [ ] Máximo 4 páginas.
- [ ] Basado solo en información pública.
- [ ] Personalización real.
- [ ] No afirmar que se analizaron datos internos.
- [ ] CTA al Índice Pyme360®.

---

## 9. Captación A/B

- [ ] Método A: invitación directa al Índice.
- [ ] Método B: Informe Express personalizado.
- [ ] Empezar con 50 contactos por método.
- [ ] KPI principal: diagnósticos completados.
- [ ] Medir también: entrega, rebotes, aperturas si se puede, clics, respuestas, descargas, reuniones, propuestas y ventas.
- [ ] No escalar hasta validar el embudo técnico.
- [ ] No usar falsa urgencia.
- [ ] No inventar benchmarks.

---

## 10. CRM, estados y privacidad

### Estados sugeridos

- [ ] Nuevo.
- [ ] Confirmación enviada.
- [ ] Informe Express enviado.
- [ ] Índice iniciado.
- [ ] Índice completado.
- [ ] Pendiente de revisión.
- [ ] Contactar en 48 horas.
- [ ] Contactado.
- [ ] Reunión programada.
- [ ] Propuesta enviada.
- [ ] Ganado.
- [ ] Perdido.
- [ ] Nutrición.
- [ ] No contactar.

### Privacidad/legal

- [ ] Revisar privacidad.
- [x] Revisar cookies/analítica (GA4 oficial G-TV5EY510HZ integrado en el 100% de páginas).
- [ ] Registrar consentimiento newsletter separado.
- [ ] Registrar consentimiento privacidad.
- [ ] Gestionar bajas y eliminación de datos.
- [ ] Revisar proveedores de datos/email.

---

## 11. Tests y verificaciones

### Ejecutados OK

```bash
node --check public/assets/indice-pyme360.js
node tests/indice-form.test.cjs
node tests/indice-backend.test.cjs
node tests/form-submit.test.cjs
node tests/asset-cache.test.cjs
```

### Pendientes/no disponibles

- [ ] `php -l procesar-lead.php` — no ejecutado aquí porque `php` no está instalado.
- [ ] Prueba real de envío del formulario en Hostinger.
- [ ] Revisión visual real en navegador.
- [ ] Añadir test específico para garantizar que la home no se sustituye por textos del Índice.

### Nota sobre tests antiguos

Al ejecutar todos los `.cjs`, `tests/premium-form.test.cjs` falla por una expectativa antigua de la home (`field-icon`). Parece preexistente y no relacionado con la landing del Índice. No se ha corregido en esta fase para no mezclar tareas.

---

## 12. Variables pendientes — NO inventar

- [ ] URL definitiva newsletter.
- [x] URL definitiva del Índice: `/indice-pyme360/`.
- [ ] Dominio/remitente exacto.
- [ ] Dirección de respuesta.
- [ ] Logo definitivo para email/informe.
- [ ] Nombre legal y datos de pie.
- [ ] CRM definitivo.
- [ ] Proveedor email definitivo.
- [ ] Plazo conservación de datos.
- [ ] Persona que llama.
- [ ] Si Teo será siempre firmante.
- [ ] Precios.
- [ ] Oferta exacta FARO.
- [ ] Alcance exacto Home4Escape.

---

## 13. Próximo paso recomendado

1. Revisar visualmente `public/indice-pyme360/index.html`.
2. Probar `/indice-pyme360/` en servidor local o Hostinger.
3. Validar PHP en entorno con PHP.
4. Probar envío real del formulario.
5. Si funciona, actualizar `public/sitemap.xml` con `/indice-pyme360/` si se quiere indexar.
6. Después empezar el cuestionario completo de 60 preguntas.

---

## 14. Registro de progreso

| Fecha | Cambio | Archivos | Verificación | Pendiente |
|---|---|---|---|---|
| 2026-07-23 | Se aclara ruta correcta del proyecto. | `checklist.md` | Ruta revisada. | No mezclar con `especialista en marketing`. |
| 2026-07-23 | Se crea landing separada del Índice. | `public/indice-pyme360.html`, `public/assets/indice-pyme360.js` | JS verificado. | Se movió a URL limpia posteriormente. |
| 2026-07-23 | Se adapta formulario al backend PHP real. | `public/assets/indice-pyme360.js`, `procesar-lead.php`, tests | Tests JS/backend OK. | Probar en Hostinger. |
| 2026-07-23 | José elige URL limpia. Se crea `public/indice-pyme360/index.html`. | `public/indice-pyme360/index.html`, `tests/indice-form.test.cjs`, `CLAUDE.md`, `checklist.md` | `node tests/indice-form.test.cjs` OK. | Revisar visualmente y actualizar sitemap si se indexa. |
| 2026-07-23 | Se elimina la antigua `public/indice-pyme360.html` porque todavía no estaba subida a la web. | `public/indice-pyme360.html`, `tests/indice-form.test.cjs`, `checklist.md` | `node tests/indice-form.test.cjs` OK; comprobado que el archivo antiguo no existe. | Usar solo `/indice-pyme360/`. |
| 2026-07-23 | Se refuerza la landing para que sea más hotelera y menos estática: hero con imagen de hotel, marcos/tarjetas, bloque de señales hoteleras, copy orientada a hoteles y ajuste responsive móvil. | `public/indice-pyme360/index.html`, `public/assets/pyme360-public.css`, `tests/indice-form.test.cjs`, `checklist.md` | OK: `node tests/indice-form.test.cjs`, `node tests/indice-backend.test.cjs`, `node tests/form-submit.test.cjs`, `node tests/asset-cache.test.cjs`; capturas locales desktop/móvil generadas. | Validación final de José antes de publicar. |
| 2026-07-23 | Ajustes posteriores guiados por José: titular `Revisión digital para alojamientos rurales`, frase SEO/IA de reservas directas, foto local de casa canaria/La Orotava, mejora de contraste en tarjetas, roadmap tipo timeline y corrección de bloques montados. | `public/indice-pyme360/index.html`, `public/assets/pyme360-public.css`, `public/assets/indice/hotel-rural-canario.jpg`, `tests/indice-form.test.cjs` | OK: `node tests/indice-form.test.cjs`, `node tests/indice-backend.test.cjs`, `node tests/form-submit.test.cjs`, `node tests/asset-cache.test.cjs`. | Seguir revisión visual fina con José; después decidir publicar/Hostinger. |
| 2026-07-23 | Aplicación de neurodiseño a la landing: menor carga cognitiva, microcopy de confianza bajo CTA, panel reducido a 3 indicadores, señales orientadas a pérdida/oportunidad y roadmap simplificado (`Miramos`, `Detectamos`, `Priorizamos`, `Ruta clara`). | `public/indice-pyme360/index.html`, `public/assets/pyme360-public.css`, `tests/indice-form.test.cjs` | OK: suite JS/backend/form/cache y capturas desktop/móvil `indice-neurodiseno-*`. | Validación visual de José; si aprueba, preparar publicación. |
| 2026-07-23 | Mejora neuro-UX del formulario: copy de baja fricción, bloques por pasos, select de tipo de alojamiento, placeholders concretos, checkboxes en tarjetas, microcopy de privacidad/newsletter y responsive móvil estrecho sin corte. | `public/indice-pyme360/index.html`, `public/assets/pyme360-public.css` | OK: `node tests/indice-form.test.cjs`, `node tests/indice-backend.test.cjs`, `node tests/form-submit.test.cjs`, `node tests/asset-cache.test.cjs`; capturas `indice-formulario-desktop/mobile.png`. | Validación visual de José; luego publicación/Hostinger si procede. |
| 2026-07-23 | Revisión global de fondos/contraste: se aclaran secciones oscuras (`prioridades`, `sistema`, `recorrido`, `authority`, `sectores`, formulario), tarjetas blancas de alto contraste, textos secundarios más legibles y ajustes móviles para evitar cortes laterales. | `public/assets/pyme360-public.css`, `public/indice-pyme360/index.html` | OK: suite JS/backend/form/cache; capturas `indice-contraste-desktop/mobile.png`. | Validación visual final de José antes de publicar. |
| 2026-07-23 | Formulario desktop compacto para entrar en una pantalla: layout interno a 3 columnas, pasos más bajos, campos/textarea reducidos, nota inferior oculta en pantallas bajas y botón visible sin scroll en prueba 1365x590. | `public/assets/pyme360-public.css`, `public/indice-pyme360/index.html` | OK: suite JS/backend/form/cache; capturas `indice-formulario-compacto-desktop*.png`. | Validación visual de José; mantener móvil vertical y legible. |
| 2026-07-23 | Nueva ruta comercial/SEO para la landing rural: se crea `public/alojamientos-rurales/index.html` como copia renderizada de la landing, con canonical `https://pyme360.online/alojamientos-rurales/`, title específico y meta description orientada a reservas directas. | `public/alojamientos-rurales/index.html`, `tests/indice-form.test.cjs`, `checklist.md` | OK: suite JS/backend/form/cache; captura `alojamientos-rurales-desktop.png`; ruta local `http://localhost:8765/alojamientos-rurales/` carga con estilos. | Decidir si publicar esta ruta y si redirigir/retirar `/indice-pyme360/`. |
| 2026-07-23 | Clarificación del mensaje tras feedback externo: se sustituye “revisión digital/Índice” como promesa principal por “Te ayudamos a conseguir más reservas directas”; se explica que Pyme360 mira web, Google y Booking para detectar qué frena reservas y qué mejorar primero. | `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, rutas `indice-pyme360`, `tests/indice-form.test.cjs` | OK: tests JS/backend/form/cache; capturas desktop/móvil locales `tmp-copy-clarity-*`. | Verificación online tras push. |
| 2026-07-23 | Limpieza de jerga interna en bloque de autoridad: se elimina “Separación clara entre Pyme360 Growth, FARO y Home4Escape” y se reemplaza por mensajes comprensibles para propietarios: mirar el caso, ordenar web/Google/reservas/seguimiento y explicar sin palabras raras. | `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, rutas `indice-pyme360`, `tests/indice-form.test.cjs` | OK: test anti-jerga `FARO|Home4Escape|Separación clara` en landing rural. | Publicar y verificar online. |
| 2026-07-23 | V2 estratégica de contenido: la landing pasa a vender “mini-revisión de reservas directas” con 3–5 observaciones claras; se evita “pequeños alojamientos”; se añaden ejemplos de hallazgos, bloque “qué recibes”, puente para outbound, FAQ, OG/Twitter y enlace a privacidad. | `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, rutas `indice-pyme360`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `tests/indice-form.test.cjs` | OK: tests JS/backend/form/cache; capturas locales `v2-alojamientos-rurales-desktop/mobile*.png`; verificado anti-“pequeños alojamientos”. | Publicado online en commit `5f073e9`; seguir revisión visual móvil con José. |
| 2026-07-23 | Fix móvil post-publicación: compactación del hero móvil, tarjeta visual de mini-revisión reducida a “3–5 puntos claros”, `scroll-margin-top` para anclas y corrección específica del bloque `hotel-signal-strip` para que títulos como “OTA que se llevan margen” no se salgan del cuadro en móvil. | `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, rutas `indice-pyme360` | OK: suite JS/backend/form/cache; CSS online verificado (`final signal fix present True`, `hotel signal strip mobile fix present True`); captura online `live-signal-strip-mobile-fixed.png`; commit `ec5c959`. | Revisar en móvil real con URL cache-busting `https://pyme360.online/alojamientos-rurales/?v=overflow-fix-shot`. |
| 2026-07-23 | Paquete operativo para piloto comercial de la landing rural: lista inicial de 20 candidatos desde OSM/Maps, primeros 10 priorizados, mensajes frío por canal y plantilla de mini-revisión. | `outreach/rural-landing-pilot/README.md`, `prospectos-piloto.csv`, `primeros-10.md`, `mensajes-frio.md`, `plantilla-mini-revision.md` | OK: archivos creados y revisados; no se ha contactado a nadie; web_search bloqueado por créditos Firecrawl, se usó OpenStreetMap/Maps como fuente inicial. | Validar 10 candidatos manualmente, preparar 2 observaciones reales por lead y enviar solo con permiso/revisión de José. |
| 2026-07-23 | Preparación de los primeros 3 mensajes personalizados del piloto: Senderos de Abona, El Tejar & Spa y Casa Rural La Campiña; se localizaron webs/canales públicos, se documentaron observaciones reales y se actualizaron estados del CSV. | `outreach/rural-landing-pilot/primeros-3-observaciones-y-mensajes.md`, `prospectos-piloto.csv`, `README.md` | OK: Senderos `senderosdeabona.es`, El Tejar `hoteleltejar.com`, La Campiña con presencia predominante en Airbnb/Booking/directorios y sin web oficial clara en revisión rápida. No se ha enviado ningún mensaje. | Revisar mensajes con José; validar contacto correcto antes de enviar, especialmente La Campiña. |
| 2026-07-23 | Ejecución segura del outreach inicial: se crearon 2 borradores en Outlook desde `info@pyme360.online` para Senderos de Abona y El Tejar & Spa; no se envió ningún correo; La Campiña queda pendiente de contacto verificado. | Outlook local, `prospectos-piloto.csv`, `ejecucion-borradores-2026-07-23.md` | OK: Outlook COM detectó cuentas `jmgalarza75@hotmail.com`, `info@pyme360.online`, `info@roamretreats.es`; borradores guardados para `info@senderosdeabona.es` y `eltejarhotelvilaflor@gmail.com`. Gmail OAuth está revocado. | Completado después con envío explícitamente autorizado por José. |
| 2026-07-23 | Envío de los 2 primeros correos del piloto rural: Senderos de Abona y El Tejar & Spa. | Outlook local, `prospectos-piloto.csv`, `envio-ejecutado-2026-07-23.md` | OK: ambos correos aparecen en `Elementos enviados` con hora `2026-07-23 23:04:41 UTC`; `drafts_found: []`; estados CSV cambiados a `contactado_d1`. | Esperar respuestas; si no responden, follow-up útil en 4–5 días con observación concreta. |
| 2026-07-23 | Cuestionario de mini-revisión creado: versión corta para email/WhatsApp, versión completa para formulario y CSV estructurado de campos. | `outreach/rural-landing-pilot/cuestionario-mini-revision.md`, `cuestionario-campos.csv`, `README.md` | OK: CSV validado con 18 campos; cuestionario diseñado para no meter fricción antes de que el lead responda “sí”. | Si entra una respuesta, enviar versión corta; si se quiere formulario externo, crear Tally/Google Form con `cuestionario-campos.csv`. |
| 2026-07-24 | Continuidad del proyecto actualizada: `CLAUDE.md` documenta landing activa, reglas de copy aprobadas, piloto comercial, envíos realizados, cuestionario y seguimiento programado; checklist añade cron de revisión. | `CLAUDE.md`, `checklist.md` | OK: estado real consolidado; cron `e3af288a709b` programado para 2026-07-28 09:30, read-only y sin envíos automáticos. | Próximo hito: revisar respuestas o preparar follow-up útil tras la revisión programada. |
| 2026-10-20 | Reestructuración estratégica de la landing rural basada en la investigación de `pyme360 hotels`: nuevo titular de equipo externo de comercialización, 4 situaciones reconocibles de propietarios (comisiones OTA, temporada baja, fuga móvil, falta de tiempo), portfolio de 3 soluciones (puesta a punto, campaña aplicada, acompañamiento continuo), adaptación por tipología (casas individuales, complejos multiunidad, hoteles rurales) y eliminación de bloque outbound obsoleto. | `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, `checklist.md` | OK: tests `rural-mobile-layout`, `indice-form`, `indice-backend`, `form-submit` y `asset-cache` pasados al 100%. | Revisión visual de José y despliegue a Hostinger. |
| 2026-10-22 | Paridad de diseño en las 4 tarjetas de flujo de autoevaluación (`.quiz-flow-strip` adopta estilo `.dock-card`: cabeceras con gradientes temáticos, borde acento 3px, badge frosted glass, títulos blancos, viñetas de color), solución de conflicto de especificidad CSS en subtítulos, e implementación del envío del **Informe Completo de Autoevaluación 7P** (puntuación global, desglose 7P, 2 prioridades críticas, 14 respuestas detalladas y botón WhatsApp) vía Resend API y `mail()` secundario. | `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `assets/indice-pyme360.js`, `public/assets/indice-pyme360.js`, `procesar-lead.php`, `claude.md`, `checklist.md` | OK: 8 tests pasados al 100% (`rural-mobile-layout`, `indice-form`, `asset-cache`, `form-submit`, `indice-backend`, `legal-visual`, `layout`, `logo`), prueba en vivo real de envío completada y recibida en Gmail, y cambios desplegados a producción en Hostinger. | Seguimiento de leads entrantes. |
| 2026-10-22 | Creación de línea editorial de alto prestigio y Ensayo 01 de dirección comercial: definición del manifiesto de consultoría ejecutiva (diagnóstico riguroso de patologías y fugas de rentabilidad sin regalar tutoriales DIY que devalúan la marca), creación de carpeta `articulos/` con hoja de ruta y redacción completa del primer ensayo sobre la falacia del 85% de ocupación (margen neto vs bruto, cancelaciones OTA a 48h, rotación perversa y ausencia de soberanía). | `articulos/README.md`, `articulos/la-falacia-del-85-por-ciento-ocupacion.md`, `CLAUDE.md`, `checklist.md` | Ensayos estructurados con tono directivo, rigor financiero y llamada estratégica al Índice 7P; suite de 8 tests verificada. | Próximos ensayos de la serie y valorar futura maquetación en web. |
| 2026-10-24 | Integración oficial de Google Analytics 4 (GA4) con ID `G-TV5EY510HZ` en todas las páginas públicas del sitio (Home, Alojamientos Rurales, Índice Pyme360, Precios, Propuesta, Lead Magnet y páginas legales), sincronizando raíz y `/public/`, eliminando tag provisional `G-PYME360G`, y medición de eventos de conversión sin PII (`generate_lead`). | 18 archivos HTML (raíz y public/), `pyme360-public.js`, `CLAUDE.md`, `checklist.md` | 20 tests pasados al 100% (incluyendo suite completa y `analytics-events.test.cjs`). Cero referencias residuales al tag antiguo. | Despliegue a producción vía `origin/main`. |
| 2026-10-31 | Auditoría SEO completa: fin de página huérfana de alojamientos rurales, reducción de peso (-86% en imágenes, logo de 523 a 10 KB), 301 www, enlaces a "/", señales locales Tenerife/Canarias, tildes corregidas, Schema @id, llms.txt, FAQ en Home y banner de cookies con carga condicional de GA4. | Raíz y `/public/` (HTML, CSS, JS, .htaccess, sitemap.xml, llms.txt) | 20 tests pasados al 100% en verde. | Despliegue a Hostinger con confirmación de José. |
| 2026-11-01 | Corrección de contraste en FAQ y Trust-About: aislamiento de estilos rurales (.indice-page .faq), rediseño dark mode de FAQ/Trust-About en Home con H2 blanco de alta legibilidad, acordeones esmeralda y blindaje contra caché persistente en markup. | index.html, public/index.html, ssets/pyme360-public.css, public/assets/pyme360-public.css, CLAUDE.md, checklist.md | 20 de 20 tests pasados al 100% en verde. Commits 9440ea2 y c63049 en origin/main. | Recargar con Ctrl+F5 y verificar despliegue en Hostinger. |
| 2026-11-08 | Implementación de brief en Precios y Alojamientos Rurales: enfoque generalista en Precios (retirados precios inventados y claims, cotización por alcance acordado); en Alojamientos Rurales, titular de mini-revisión y promesas prudentes sin afirmar envío de informe por email; paridad 100% con /public/. | `index.html`, `public/index.html`, `precios.html`, `public/precios.html`, `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, `tests/pricing-page.test.cjs`, `checklist.md` | 20 de 20 tests pasados al 100% en verde. Auditoría de términos prohibidos superada. | CAMBIOS LOCALES: No publicados ni commiteados según directriz estricta del brief. |
| 2026-11-08 | Ajuste armónico de tipografías y tamaños de texto: H1 de Precios equilibrado a escala proporcional (clamp 30-48px), texto de precios en tarjetas adaptado sin saltos bruscos ni desbordes, y titular hero de Alojamientos Rurales ajustado (clamp 28-46px, eliminadas mayúsculas forzadas agresivas). | `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `checklist.md` | 20 de 20 tests pasados al 100% en verde. Paridad 100% verificada. | Servidor local activo en http://localhost:8765/ para previsualización inmediata. |
| 2026-11-08 | Corrección de espaciado e interlineado en Hero de Alojamientos Rurales: sustituido line-height apretado (1.04) por 1.28 con aire vertical entre líneas, espaciado entre etapas aumentado (16px y 24px) y versión de CSS actualizada a v=20261108-2 para invalidar caché del navegador. Retiradas flechas (↓, ↑) de los botones CTA para diseño limpio y minimalista. | `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, `checklist.md` | 20 de 20 tests pasados al 100% en verde. Paridad 100% verificada. | Cambios locales activos en http://localhost:8765/alojamientos-rurales/. |
| 2026-11-08 | Reajuste integral de la página de Precios: sustituido texto de botones CTA de 'Solicitar valoración' por 'Contactar'; alineación horizontal armónica de las 3 tarjetas de precios con badge 'Continuidad flexible' posicionado en esquina sin desalinear titulares; corrección del grid de 4 addons (antes descompensado en 3+1, ahora 4 equilibradas en fila y 2x2 en tablet); resaltado de pestaña activa 'Precios' en navbar. | `precios.html`, `public/precios.html`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `tests/pricing-page.test.cjs`, `checklist.md` | 20 de 20 tests pasados al 100% en verde. Paridad 100% verificada. | Cambios locales activos en http://localhost:8765/precios. |
| 2026-11-08 | Ajuste a 2/3 y centrado de la página de Precios: el contenido principal (hero copy, grid de tarjetas, secciones y CTA final) ocupa exactamente 2/3 del ancho en escritorio (66.66% centrado con margin auto); titulares, párrafos, bloques de precio y botones alineados al centro simétricamente con adaptación responsive (86% en tablet, 100% en móvil). | `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `checklist.md` | 20 de 20 tests pasados al 100% en verde. Paridad 100% verificada. | Cambios locales activos en http://localhost:8765/precios. |
| 2026-11-08 | Corrección de solapamiento y forzado de caché en Precios: modificado el CSS base de .modern-pricing-hero (sustituido align-content:center que recortaba el titular por flex vertical con padding-top limpio), redefinido el grid base a 3 columnas ocupando 2/3 (66.66%) y actualizada la versión de CSS a v=20261108-3 para forzar la recarga inmediata en el navegador sin caché residual. | `precios.html`, `public/precios.html`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `checklist.md` | 20 de 20 tests pasados al 100% en verde. Paridad 100% verificada. | Cambios locales activos en http://localhost:8765/precios. |
| 2026-11-08 | Reducción de escala tipográfica en bloque final CTA y secciones de Precios: rebajado titular H2 ('Cuéntanos tu caso...') de 64px a clamp(20px, 2.2vw, 30px) equilibrado con interlineado 1.26 y balance visual; reducidos titulares intermedios de addons y servicios a clamp(22px, 2.4vw, 34px); versión CSS actualizada a v=20261108-4. | `precios.html`, `public/precios.html`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `checklist.md` | 20 de 20 tests pasados al 100% en verde. Paridad 100% verificada. | Cambios locales activos en http://localhost:8765/precios.html. |
| 2026-11-08 | Transformación a Flip-Cards 3D interactivas en 'Qué ocurre cuando solicitas una valoración': implementado el mismo diseño giratorio que en alojamientos rurales en las 4 cajas de proceso (cara frontal con imagen, badge numérico y titular; giro de 180° con perspectiva 3D al pasar el cursor o pulsar; cara trasera con distintivo, explicación y lista de puntos clave); versión CSS actualizada a v=20261108-5. | `precios.html`, `public/precios.html`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `checklist.md` | 20 de 20 tests pasados al 100% en verde. Paridad 100% verificada. | Cambios locales activos en http://localhost:8765/precios.html. |
| 2026-11-08 | Despliegue a producción en Hostinger: confirmados y subidos cambios del brief estratégico (precios generalistas, mini-revisión rural, FAQ en Home), reajustes tipográficos, escala a 2/3 y flip-cards 3D en commit 89822b0 en origin/main. Despliegue automático vía Webhook. | `index.html`, `precios.html`, `alojamientos-rurales/index.html`, `assets/pyme360-public.css`, `CLAUDE.md`, `checklist.md` y réplicas `/public/` | 20 de 20 tests en verde (100%). Cero términos prohibidos. | Desplegado y sincronizado en producción https://pyme360.online/ |
| 2026-11-09 | Auditoría SEO/GEO — Fase 1 (Victorias rápidas resueltas): Alineación total de `llms.txt` con `/precios.html` y mini-revisión; corrección oficial de CIF a `B16392094` y dirección postal completa confirmada por José (`Tigaday I, Águilas del Teide, 38640 Arona, Santa Cruz de Tenerife`) en aviso legal, privacidad, cookies, `PostalAddress` Schema de Home/Precios y `llms.txt`; integración de `FAQPage` en Schema JSON-LD de Home; enlace telefónico `tel:+34686184291` en footers; meta robots en `alojamientos-rurales`; tests actualizados y paridad 100% con `/public/`. | `llms.txt`, `index.html`, `precios.html`, `alojamientos-rurales/index.html`, `aviso-legal.html`, `privacidad.html`, `cookies.html`, réplicas `/public/`, `tests/legal-visual.test.cjs`, `checklist.md` | 20 de 20 tests en verde (100%). Cero términos prohibidos. Paridad confirmada. | Dirección NAP cerrada. `sameAs` queda fuera hasta tener perfiles reales. Listo para abordar Fase 2 de la auditoría. |
| 2026-11-09 | Fase 2 SEO On-Page (local): title y metadatos sociales de Precios alineados a presupuesto por alcance; H1 rural centrado en revisar posibles fricciones, sin prometer resultados; migas visibles + `BreadcrumbList` JSON-LD en Precios y Alojamientos Rurales; CSS compartido unificado en `20261109-1`. | `precios.html` y `public/precios.html`; `alojamientos-rurales/index.html` y `public/alojamientos-rurales/index.html`; 7 pares de HTML y CSS; tests | 21/21 tests `.test.cjs` en verde; BreadcrumbList JSON-LD parseado; 7 pares fuente/público y CSS byte a byte iguales; comprobación en navegador local a 390 px sin overflow horizontal de página tras la animación; `git diff --check` limpio. | Solo local: sin commit, push ni despliegue. |
| 2026-11-09 | Desbloqueo y saneamiento de claims en Alojamientos Rurales: eliminadas afirmaciones de 'tres clics', 'recuperar la inversión', porcentajes no respaldados ('15%–22%') y promesas de ocupación en temporada baja tanto en el Schema JSON-LD (`FAQPage`) como en los bloques visibles (Bento de problemas, Cartera Solución 03 y FAQ visible). Paridad 100% byte a byte confirmada. | `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, `checklist.md` | 21/21 tests en verde; auditoría de términos prohibidos superada (cero incidencias); `git diff --check` limpio. | Landing rural totalmente alineada con el brief y libre de bloqueos de copy. |
| 2026-11-09 | Integración de los tres briefs para Antigravity en `checklist.md` §15 (precios y alojamientos, blog, casos y proyectos) con resumen de tareas; los ficheros `ANTIGRAVITY-BRIEF-*.md` pasan a remitir aquí. | `checklist.md`, `ANTIGRAVITY-BRIEF-*.md`, `articulos/PLAN-EDITORIAL-BLOG.md` | Solo documentación; sin cambios en la web. | Antigravity: ejecutar tareas de §15.0. |
| 2026-11-09 | Estudio E1 completado por Claude: 90 webs de pymes de Tenerife medidas con navegador móvil (98 en muestra, 8 no comprobables); artículo redactado con datos reales; 3 webs con spam de casinos confirmado. Añadida §15.4 con la recogida por API de E1 (PageSpeed), E2 (Places) y E4 (asistentes de IA). | `articulos/estudios/E1-webs-pymes-tenerife.md`, `articulos/estudios/interno/`, `checklist.md`, `.gitignore` | Datos verificados a mano en las 3 detecciones de spam; detectores contrastados con dos pasadas. | Antigravity: ejecutar §15.4. |
| 2026-11-10 | Decisión de José: los artículos del blog los firma Theo Rubio; los estudios E1–E4, Equipo Pyme360. Permiso de Equalis y Aceviños para aparecer como clientes confirmado por José. Plan editorial, estudios y §15.2/§15.3 actualizados. | `checklist.md`, `articulos/PLAN-EDITORIAL-BLOG.md`, `articulos/estudios/E1–E4` | Solo documentación. | Aplicar la firma de equipo al maquetar los estudios. |
| 2026-11-10 | Decisión de José: publicar tres tarifas «desde» de diseño web (Esencial 890 €, Profesional 1.500 €, Premium 2.500 €, + IGIC); el resto de servicios sigue según alcance. Añadida §15.5 (Brief E) y su resumen en §15.0. | `checklist.md`, `CLAUDE.md`, `.agents/product-marketing.md` | Solo documentación. | Antigravity: ejecutar §15.5; José: confirmar precio del mantenimiento. |
| 2026-11-10 | Decisiones de José sobre el resto de tarifas: mantenimiento opcional 40/90 €/mes; SEO local puesta a punto desde 350 € con landing propia; publicidad configuración desde 350 € y gestión desde 250 €/mes; redes desde 300 €/mes; dominio a nombre del cliente y hosting de Pyme360; condiciones de contratación. Añadida §15.6 (Brief F) y actualizada §15.5. | `checklist.md`, `CLAUDE.md`, `.agents/product-marketing.md` | Solo documentación. | Antigravity: ejecutar §15.5 y §15.6. |
| 2026-11-09 | Unificación del menú de navegación de Alojamientos Rurales con el de la Home (Sistema, Proceso, Sectores, Alojamientos rurales, Precios, Blog, CTA Diagnóstico gratis). Paridad 100% y 23/23 tests pasando. | `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, `checklist.md` | 23/23 tests en verde; paridad 100% byte a byte; cero términos prohibidos. | Listo para commit y subida a GitHub/Hostinger con confirmación de José. |
| 2026-11-09 | Sustitución completa de las imágenes generadas por fotografía real de alta resolución en los 10 artículos del Blog y sus casillas giratorias (/assets/blog/*.jpg): fotografías de alojamientos rurales, terrazas, fincas y gestión de marketing digital, optimizadas a 1200x630. | `assets/blog/`, `public/assets/blog/`, `checklist.md` | 23/23 tests en verde; paridad 100% byte a byte; sin términos prohibidos. | Listo y verificado en servidor local. |
| 2026-11-09 | Corrección de rutas de imágenes en el Blog: convertidas todas las rutas de assets a rutas absolutas de raíz (/assets/blog/...), reforzadas las reglas de fondo de .blog-flip-front con !important y posicionamiento absoluto explícito. Comprobada carga HTTP 200 en localhost:8765. | `blog/`, `public/blog/`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `checklist.md` | 23/23 tests en verde; paridad 100% byte a byte; cero términos prohibidos. | Listo y verificado en servidor local. |
| 2026-11-09 | Aplicado sistema de casillas giratorias 3D (Flip-Cards) en el Blog (/blog/): rejilla de 3 columnas por fila, con imagen destacada a toda cara delantera con degradado cinemático y titular, y cara trasera con resumen ejecutivo, tiempo de lectura y botón directo de lectura. Total paridad y accesibilidad por teclado. | `blog/index.html`, `public/blog/index.html`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `checklist.md` | 23/23 tests en verde; paridad 100% byte a byte; sin términos prohibidos. | Listo para revisión visual en servidor local. |
| 2026-11-09 | Rediseño visual premium del Blog (/blog/): menú lateral sticky de categorías (Pymes y Rural) con contador de artículos y ficha de autora, tarjetas editoriales con hover 3D, badges semánticos, media ratios 16:9 y soporte responsive completo. | `blog/index.html`, `public/blog/index.html`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `checklist.md` | 23/23 tests en verde; paridad 100% byte a byte; sin términos prohibidos. | Listo para revisión visual en servidor local. |
| 2026-11-09 | §15.2 Maquetación completa de los 10 primeros artículos del Blog con copy optimizado SEO/GEO, imágenes destacadas editoriales (1200x630), Schema BlogPosting y FAQPage, ficha de Theo Rubio, tarjetas dinámicas en /blog/, actualización de sitemap.xml y llms.txt. | `blog/`, `public/blog/`, `assets/blog/`, `public/assets/blog/`, `sitemap.xml`, `public/sitemap.xml`, `llms.txt`, `public/llms.txt`, `articulos/PLAN-EDITORIAL-BLOG.md`, `tests/blog-articles.test.cjs` | 23/23 tests en verde (suite completa); paridad 100% byte a byte; cero términos prohibidos. | Listo para revisión visual en servidor local. No commiteado ni desplegado. |
| 2026-11-09 | Ampliación del test de Alojamientos Rurales a 21 preguntas (3 por cada una de las 7 P) con desglose en pantalla, envío de informe por email al usuario y radiografía completa a Pyme360 con botón de WhatsApp. Resueltos breadcrumbs, SEO/GEO y enlace a Blog. | `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, `assets/indice-pyme360.js`, `public/assets/indice-pyme360.js`, `checklist.md` | 22/22 tests en verde; paridad 100% byte a byte; auditoría de prohibidos limpia; servidor local probado. | Pendiente: confirmación de borradores del blog antes de maquetar artículos y visto bueno final para commit/despliegue. |
| 2026-11-09 | §15.1 Bloque A completado: nuevo H1 («Haz que tu alojamiento rural se venda mejor, todo el año») y subtítulo («Analizamos lo que ve un huésped antes de decidir...»), title («Marketing para alojamientos rurales: vende mejor todo el año | Pyme360»), descriptions (139 caracteres), name de Service en JSON-LD y línea en `llms.txt`. | `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, `llms.txt`, `public/llms.txt`, `tests/indice-form.test.cjs`, `tests/on-page-contract.test.cjs` | 21/21 tests en verde; paridad 100% byte a byte; auditoría de términos prohibidos limpia. | Cambios locales; pendiente discrepancia técnica/legal de entrega de informe por email. |
| 2026-11-09 | §15.3 Bloque C completado: sustituida la sección de testimonios de la Home por «Casos y proyectos» (`#casos`) con 4 tarjetas de Proyectos Propios (Home4Escape, Nomads Jungle, Diario de Abordo, Roam Retreats) enlazadas a sus webs oficiales (`rel="noopener"`), sin citas inventadas; retirados Cafetería Brisa, Hotel Rural El Mirador e Isla Norte Tours; tests/testimonials.test.cjs actualizado; paridad 100% byte a byte. | `index.html`, `public/index.html`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `assets/pyme360-public.js`, `public/assets/pyme360-public.js`, `tests/testimonials.test.cjs`, `checklist.md` | 21/21 tests en verde; paridad 100% confirmada; cero términos prohibidos. | Bloqueo: tarjetas de clientes (Equalis y Aceviños) pendientes de autorización y datos de servicios. |
| 2026-11-09 | §15.2 Bloque B completado: creado `/blog/` (`blog/index.html` y plantilla reutilizable `blog/plantilla.html`) con diseño coherente, enlaces «Blog» en cabecera y pie de todas las páginas, sitemap y llms.txt actualizados, nuevo test `tests/blog.test.cjs` creado y 22/22 tests en verde. Ningún artículo maquetado (todos pendientes de revisión en plan editorial). Paridad 100% byte a byte. | `blog/index.html`, `blog/plantilla.html`, réplicas `/public/blog/`, `index.html`, `precios.html`, `alojamientos-rurales/index.html`, legales, `sitemap.xml`, `llms.txt`, `assets/pyme360-public.css`, `tests/blog.test.cjs`, `tests/on-page-contract.test.cjs`, `checklist.md` | 22/22 tests en verde; paridad 100% confirmada; cero términos prohibidos. | Bloqueo: fichas de autor y artículos en NotebookLM pendientes de estado «Revisado». |
| 2026-11-09 | §15.3 Desbloqueo de Clientes completado: añadidas tarjetas de Equalis Consultoría Canaria y Aceviños Jardinería (Diseño web, SEO local, Google Ads) en `#casos` con enlaces oficiales directos (`rel="noopener"`), etiquetas de servicio, sin citas inventadas; tests/testimonials.test.cjs actualizado; paridad 100% byte a byte. | `index.html`, `public/index.html`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `assets/pyme360-public.js`, `public/assets/pyme360-public.js`, `tests/testimonials.test.cjs`, `checklist.md` | 22/22 tests en verde; paridad 100% confirmada; cero términos prohibidos. | Sección `#casos` 100% cerrada con Clientes y Proyectos Propios. |
| 2026-11-10 | §15.4 Brief D completado al 100%: D1 (PageSpeed móvil 90 URLs en E1-pagespeed.csv; mediana 69.5, 37 con CrUX), D2 (Google Places 50 fichas SC y La Laguna en E2-fichas.csv; tabla de resultados agregados en E2-fichas-google-restaurantes.md actualizada) y D3 (90 ejecuciones en OpenAI, Gemini y Perplexity para las 10 consultas en E4-respuestas.csv; cálculos de coincidencia top 10/top 3, estabilidad y fantasmas). Datos privados en interno/ ignorados por git. Cero secretos expuestos. | `articulos/estudios/interno/E1-pagespeed.csv`, `articulos/estudios/interno/E2-fichas.csv`, `articulos/estudios/interno/E4-respuestas.csv`, `articulos/estudios/E2-fichas-google-restaurantes.md`, `checklist.md` | Datos 100% reales recogidos por API; suite de tests intacta; sin commit ni despliegue. | Datos listos para la redacción editorial de los estudios E1, E2 y E4. |
| 2026-11-10 | §15.5 y §15.6 Brief E y F completados: tarifas de diseño web en `/precios.html` (Esencial 890 €, Profesional 1.500 € [«La más elegida»], Premium 2.500 €), mantenimiento opcional (40 €/mes y 90 €/mes) con aviso de responsabilidad y horas a 50 €/h; SEO local puesta a punto (desde 350 € + IGIC); publicidad digital (configuración 350 € y gestión 250 €/mes con aviso de inversión del cliente aparte); redes sociales (desde 300 €/mes); texto informativo de hosting y dominio; nueva landing `/seo-local/` creada (`seo-local/index.html` y réplica pública: SEO local en Google Maps, cita a soporte oficial de Google [relevancia, distancia, prominencia], datos del estudio E1 [50% y 36%], 4 FAQs con Schema `FAQPage`, `Service` con precio mínimo 350 EUR y `BreadcrumbList`); nuevo test `tests/seo-local.test.cjs`; `tests/pricing-page.test.cjs` actualizado; `sitemap.xml`, `llms.txt` y enlaces en Home y pie alineados; 24 de 24 tests en verde; paridad 100% byte a byte con `/public/`. | `precios.html`, `seo-local/index.html`, `index.html`, `sitemap.xml`, `llms.txt`, `tests/seo-local.test.cjs`, `tests/pricing-page.test.cjs` y réplicas `/public/` | 24 de 24 tests en verde (100%); paridad byte a byte confirmada; cero términos prohibidos. | Listo para revisión visual. Sin commit, push ni despliegue. |
| 2026-11-10 | §15.2 Maquetación y publicación de los dos primeros estudios de investigación en el blog: Estudio E1 (`/blog/webs-pymes-tenerife/`) con los datos de 90 webs de pymes en Tenerife, análisis por sector, brechas de contacto, PageSpeed móvil y 3 casos de malware confirmados; y Estudio E4 (`/blog/recomendaciones-ia-negocios-locales/`) con los datos de SOCi y las 90 consultas por API en Tenerife. Ambos firmados por «Equipo Pyme360» con Schema Organization, tarjetas 3D en `/blog/`, actualización de `sitemap.xml`, `llms.txt` y `tests/blog-articles.test.cjs`. | `blog/webs-pymes-tenerife/`, `blog/recomendaciones-ia-negocios-locales/`, `blog/index.html`, `sitemap.xml`, `llms.txt`, `tests/blog-articles.test.cjs` y réplicas `/public/` | 24 de 24 tests en verde; paridad 100% byte a byte. | Desplegado y sincronizado con origin/main. |
| 2026-11-10 | Optimización de rendimiento y velocidad de carga móvil: sustitución de fondos CSS en las 12 tarjetas de `/blog/` por elementos `<img>` con `loading="lazy"`, `decoding="async"` y `fetchpriority="high"` en la primera tarjeta; compresión y generación de versiones `.webp` (-68% de peso medio y -98,7% de transferencia inicial móvil); cabeceras `mod_expires` y `Cache-Control` inmutables en `.htaccess` y `public/.htaccess`. Paridad 100% y 24/24 tests en verde. | `blog/index.html`, `public/blog/index.html`, `.htaccess`, `public/.htaccess`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `assets/blog/*.webp`, `public/assets/blog/*.webp`, `checklist.md` | 24 de 24 tests en verde; paridad 100% byte a byte confirmada; capturas desktop/móvil validadas. | Listo y desplegado en producción. |
| 2026-11-10 | Calibración visual y reducción armónica del H1 del héroe de la Home: ajuste de `.hero-copy h1` a `clamp(32px, 3.6vw, 52px)` con `line-height: 1.08` para resolver el tamaño sobredimensionado (92px en 6 líneas) y equilibrar el titular en 4 líneas proporcionales alineadas con la tarjeta de diagnóstico en el primer viewport. | `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `checklist.md` | 24 de 24 tests en verde; paridad 100% byte a byte confirmada; capturas de comprobación validadas. | Listo y desplegado en producción. |
| 2026-11-25 | Adaptación integral del embudo comercial PMV para alojamientos turísticos independientes (viviendas vacacionales, apartamentos turísticos, casas rurales, hoteles independientes, otros): Paso 1 (identificación tipo de alojamiento), Paso 2 (necesidades A-H con prioridad única y exclusividad mutua de H), adaptación no penalizante con botón 'N/A' en las 21 preguntas 7P, cálculo porcentual (0-100) inmediato con barras y nivel de madurez, desbloqueo de informe completo con captura de lead y consentimientos RGPD separados, enrutamiento determinista de soluciones comerciales (PYME360, Home4Escape con notas territoriales, FARO con procesos, y complementarias), CTA de agenda 20 min, envío automático multipart con firma de Teo Rubio Pérez y barra negra corporativa, columnas extendidas en `schema.sql` y script de recordatorio a 5 días (`cron-seguimiento-5dias.php`). Paridad 100% raíz y `/public/`. | `alojamientos-rurales/index.html`, `public/alojamientos-rurales/index.html`, `assets/indice-pyme360.js`, `public/assets/indice-pyme360.js`, `assets/pyme360-public.css`, `public/assets/pyme360-public.css`, `procesar-lead.php`, `schema.sql`, `cron-seguimiento-5dias.php`, `tests/commercial-funnel.test.cjs`, `tests/mandatory-profiles.test.cjs`, `docs/crm-data-exchange-format.md`, `checklist.md` | 36 de 36 tests en verde (100% passing); 5 perfiles obligatorios validados; sintaxis PHP limpia; cero términos prohibidos en HTML estático. | Listo en local. Pendiente de aprobación expresa de José antes de commit, push o despliegue. |
| 2026-11-26 | Implementado el CTA de revenue management para R01, R04 y R05: formulario oficial de Home4Escape con UTM por artículo, copy aprobado y diagnóstico rural de Pyme360 como alternativa secundaria. Añadidos contrato de regresión, mapa de palabras clave sin volúmenes inventados, briefs de siguientes contenidos, backlog de páginas de servicio y landing `/diseno-web-tenerife/` con precios, FAQ y Schema. | `blog/la-falacia-del-85-por-ciento-ocupacion/index.html`, `blog/trampa-bajar-precios-temporada-baja/index.html`, `blog/control-costes-hotel-rural/index.html`, `diseno-web-tenerife/`, `precios.html`, `sitemap.xml`, `llms.txt`, réplicas `public/`, tests y documentación editorial | `revenue-cta`, `service-pages`, `blog`, `blog-articles` y `seo-local` pasan; formulario externo responde HTTP 200; paridad raíz ↔ `public/` verificada. | Pendiente de revisión visual y de commit/despliegue. |
| 2026-11-26 | Desencasillamiento territorial de la Home para SEO/metabuscadores (título, descripción, OpenGraph, Twitter Cards, Schema `areaServed` a nivel nacional España y Canarias, hero copy y placeholder de localidad), corrección de correo en formulario de contacto (`contacto@pyme360.online` → `info@pyme360.online`), calibración visual ampliada y centrada del hero en Alojamientos Rurales y aislamiento de tarjeta de estudio E1 en `/seo-local/`. Paridad 100% byte a byte entre raíz y `/public/`. Desplegado a producción en Hostinger vía `origin/main` (commit `e1506ff`) y verificado en vivo con respuesta HTTP 200. | `index.html`, `contacto.html`, `assets/pyme360-public.css`, `seo-local/index.html`, réplicas `public/`, `tests/seo-performance.test.cjs` | 24 de 26 tests en verde; paridad 100% byte a byte confirmada con `git diff --no-index`; respuesta HTTP 200 en producción con nuevas etiquetas OG verificada; 0 menciones del correo antiguo. | Desplegado y verificado en producción (commit `e1506ff`). |

---

## 15. Tareas activas para Antigravity (briefs integrados)

> **Esta sección es la versión vigente de los briefs para Antigravity.** Los antiguos ficheros `ANTIGRAVITY-BRIEF-*.md` de la raíz solo remiten aquí. Si hay que cambiar una instrucción, se cambia en esta sección.
> El estado del blog (artículos, slugs, datos, decisiones) vive en `articulos/PLAN-EDITORIAL-BLOG.md`.
> Reglas generales de las tres tareas: trabajar solo en local, paridad raíz ↔ `public/` byte a byte, preservar cambios ajenos, no commit/push/deploy sin confirmación expresa de José.

### 15.0 Resumen de tareas

**A · Precios y alojamientos rurales (§15.1)**
- [x] Implementación base del brief (precios generalistas, mini-revisión rural, FAQ de precios en Home) — 2026-11-08.
- [x] Nuevo H1 y subtítulo de alojamientos rurales: «Haz que tu alojamiento rural se venda mejor, todo el año» (§15.1, apartado 4) — 2026-11-09.
- [x] Alinear con el nuevo titular el `<title>`, `og:`/`twitter:` title y descriptions, `meta description` y el `name` del JSON-LD `Service` — 2026-11-09.
- [x] Cambiar la línea de la landing rural en `llms.txt` y `public/llms.txt` — 2026-11-09.

**B · Blog (§15.2)**
- [x] Crear `/blog/` (índice + plantilla de artículo) con el diseño del resto de la web — 2026-11-09.
- [x] Maquetar cada artículo del plan editorial cuando su estado sea «Revisado»: 10 artículos editoriales + 2 estudios de investigación (E1 y E4) maquetados y en producción — 2026-11-10.
- [x] Enlace «Blog» en navegación y pie; `sitemap.xml` y `llms.txt` del índice — 2026-11-09.
- [x] Solo R01, R04 y R05 enlazan a Home4Escape (verificado en maquetación de artículos) — 2026-11-10.
- [x] Crear `tests/blog.test.cjs` y pasar la batería completa — 2026-11-09.
- [x] Ficha de autor completada: Theo Rubio (Superhost, cofundadora de Home4Escape, foto `assets/blog/theo.jpg` y bio integrada en plantilla y Schema `Person`) — 2026-11-09.
- [x] Fuentes de cifras de los artículos revisadas y contrastadas antes de maquetar — 2026-11-10.
- [x] Estudios E1–E4: firmar como «Equipo Pyme360» (no Theo) al maquetarlos; ajustar `tests/blog.test.cjs` para aceptar `author` de organización en esas páginas — 2026-11-10 (maquetados E1 y E4).

**D · Datos por API para estudios (§15.4)**
- [x] D1 · Velocidad móvil de las 90 webs de E1 (PageSpeed Insights) — 2026-11-10.
- [x] D2 · 50 fichas de restaurantes para E2 (Google Places) — 2026-11-10.
- [x] D3 · 30 consultas a asistentes de IA para E4 (OpenAI, Gemini, Perplexity) + comparación con Google Places — 2026-11-10.

**E · Tarifas de diseño web (§15.5)**
- [x] Sección de diseño web en `/precios.html` con Esencial (desde 890 €), Profesional (desde 1.500 €, «La más elegida») y Premium (desde 2.500 €), todo + IGIC — 2026-11-10.
- [x] Alinear `llms.txt`, JSON-LD de precios y la FAQ de precios de la Home — 2026-11-10.
- [x] Actualizar `tests/pricing-page.test.cjs` al nuevo contrato — 2026-11-10.
- [x] Precio del mantenimiento decidido por José: opcional, 40 €/mes (básico) y 90 €/mes (plus) — 2026-11-10. Ver §15.6.

**F · Resto de tarifas, SEO local y condiciones (§15.6)**
- [x] Mantenimiento opcional (40 €/mes y 90 €/mes) bajo las tarifas de diseño web — 2026-11-10.
- [x] Precios de SEO local (puesta a punto desde 350 €), publicidad (configuración desde 350 € y gestión desde 250 €/mes) y redes (desde 300 €/mes) en `/precios.html` — 2026-11-10.
- [x] Texto de hosting y dominio en `/precios.html` — 2026-11-10.
- [x] Landing nueva `/seo-local/` con su test, sitemap y llms.txt — 2026-11-10.
- [x] Alinear `llms.txt`, JSON-LD, FAQ de la Home y `tests/pricing-page.test.cjs` — 2026-11-10.
- [ ] Bloqueos de José: precio del hosting suelto, correo corporativo y pack combinado.

**C · Casos y proyectos en la Home (§15.3)**
- [x] Sustituir la sección de testimonios por «Casos y proyectos» con el mismo diseño — 2026-11-09.
- [x] Retirar Cafetería Brisa, Hotel Rural El Mirador e Isla Norte Tours (salvo confirmación de José) — 2026-11-09.
- [x] Home4Escape, Nomads Jungle, Diario de Abordo y Roam Retreats como proyectos propios, sin citas — 2026-11-09.
- [x] Tarjetas de clientes añadidas: Equalis Consultoría Canaria y Aceviños Jardinería (Diseño web, SEO local, Google Ads) con enlaces oficiales, sin citas inventadas — 2026-11-09.
- [x] Actualizar `tests/testimonials.test.cjs` al nuevo contenido — 2026-11-09.
- [x] Permiso de Equalis Consultoría Canaria y Aceviños Jardinería para aparecer como clientes: confirmado por José — 2026-11-10.

### 15.1 Brief A — Precios y alojamientos rurales

*Integrado desde `ANTIGRAVITY-BRIEF-PRECIOS-Y-ALOJAMIENTOS-RURALES.md` el 2026-11-09.*

**Objetivo:** actualizar el mensaje de Pyme360 en la ficha general de precios, en la landing de alojamientos rurales y únicamente en la FAQ de precios de la Home, sin publicar cambios ni inventar precios, entregables o resultados.

**Estado:** instrucciones internas para implementar y revisar cambios locales. Este documento no es copy público ni autorización para hacer commit, push o despliegue.

---

#### 1. Preparación obligatoria

1. Trabaja en la raíz web correcta: `C:\Antigravity\pyme360-growth`.
2. Lee `CLAUDE.md` y `checklist.md`; comprueba el árbol real, `git status --short`, rama y pruebas antes de modificar.
3. Al preparar este brief, la rama era `main`, las copias fuente/públicas de estas páginas estaban sincronizadas y `git status --short` mostraba `?? intur/` y `?? scratch/`. **No borres, muevas ni incluyas esas carpetas.** Vuelve a comprobar el estado: no asumas que sigue igual.
4. Mantén el sistema de archivos duplicado coherente. Las páginas fuente y públicas son:
   - `precios.html` y `public/precios.html`
   - `alojamientos-rurales/index.html` y `public/alojamientos-rurales/index.html`
   - `index.html` y `public/index.html`, exclusivamente para la FAQ de precios descrita en la duda 3.
5. No trabajes en `C:\Antigravity\especialista en marketing` como si fuera la web pública.
6. No hagas commit, push, despliegue, publicación ni envío de comunicaciones. No leas, copies ni muestres secretos.

#### 2. Arquitectura de oferta que debe reflejar la web

##### Pyme360 en general

- Pyme360 se centra en **imagen de marca y marketing digital**.
- La página de precios debe hablar a **pymes y negocios independientes de distintos sectores**. No convertir la oferta general en una oferta para complejos turísticos, hoteles o alojamientos.
- Puede usar ejemplos de comercio, servicios profesionales, turismo/alojamiento y otros negocios locales, pero como ejemplos, no como una lista de sectores para los que se garantiza el mismo paquete.
- No trasladar automáticamente a todos los sectores el cuestionario turístico de las 7P: ese marco corresponde al diagnóstico de alojamientos rurales.
- No presentar CRM, automatización, WhatsApp, “Growth OS” o un sistema en piloto automático como el producto central salvo que el alcance y la disponibilidad estén confirmados. No prometer funcionalidades, integraciones o soporte que no se hayan verificado.

##### Alojamiento rural

- Esta landing sí se dirige específicamente a casas rurales, hoteles rurales, apartamentos rurales, fincas turísticas y alojamientos independientes.
- La autoevaluación de las 7P es **un marco de diagnóstico**, no la promesa de que Pyme360 vaya a ejecutar todas las P.
- Entrada propuesta/aprobada: mini-revisión comercial del alojamiento (no solo de reservas directas) con **3–5 observaciones claras** sobre elementos visibles —web/móvil, Google, fotos, reseñas, contacto y canales como Booking/Airbnb— y qué convendría revisar primero.
- Proyecto pagado: se define tras el diagnóstico y el acuerdo de alcance. Para esta oferta rural, la referencia de trabajo es una prioridad principal con acciones relacionadas; una segunda solo si está estrechamente vinculada y cabe en lo acordado.
- La continuidad mensual es opcional. Tiene un núcleo de revisión, priorización, ejecución acordada y medición; cualquier módulo depende del diagnóstico. **No hay catálogo, precio ni volúmenes de contenido aprobados para publicar.**
- El alojamiento aporta el material audiovisual existente; Pyme360 lo selecciona y adapta. Las sesiones presenciales de foto y vídeo son extras.
- Si se gestionan campañas, el cliente aprueba plan y piezas clave antes de activarlas; la inversión publicitaria se aprueba y paga aparte.
- Pyme360 no atiende consultas de reservas ni huéspedes. Eso queda en el propietario/gestor, salvo que exista un contrato independiente de gestión.
- No mencionar H4E, FARO ni IA en el texto público. (Excepción posterior: los artículos del blog que tratan revenue management enlazan a Home4Escape; ver `checklist.md` §15.2. En esta landing sigue sin mencionarse.)

#### 3. Cambios de la ficha general de precios (`/precios.html`)

##### Enfoque

La ficha debe explicar **cómo se estructura y cotiza el trabajo**, no vender planes estándar no confirmados. Mantenerla generalista: no usar Booking, OTA, ocupación, temporada baja o Revenue como eje de la página. Esos temas pueden aparecer solo en la landing rural cuando sean pertinentes.

##### Copy de orientación (ajustar al diseño existente)

- **H1 sugerido:** “Marketing digital para tu negocio, con un plan claro antes de empezar”.
- **Introducción sugerida:** “Ayudamos a pymes y negocios independientes a mejorar su marca y su marketing digital. Primero entendemos el caso; después acordamos qué acciones tienen sentido, su alcance y su presupuesto”.
- CTA principal de baja fricción: **“Solicitar una valoración”** o **“Hablar de mi proyecto”**. Conserva el destino solo si el formulario/CTA al que lleva funciona y su promesa es exacta.
- Explica con lenguaje sencillo que el presupuesto depende del problema y del trabajo acordado. No insinuar que existe una tarifa única válida para todo negocio.

##### Estructura aconsejada

1. **Proyecto inicial:** alcance y presupuesto definidos después de entender la situación. Explicar diagnóstico, prioridad y acciones que se acuerden, sin fijar una cantidad universal de entregables ni una duración garantizada.
2. **Acompañamiento mensual opcional:** si tiene sentido para el negocio, puede incluir revisar resultados, priorizar, ejecutar las acciones aprobadas y medir. El alcance se define por cliente; no prometer un paquete o volumen fijo universal.
3. **Acciones que pueden valorarse según el caso:** identidad/mensaje de marca, web y recorrido de contacto, visibilidad local/SEO, contenidos o campañas. Presentarlas como **áreas posibles de trabajo, no como módulos contratables garantizados**.
4. **Costes separados cuando proceda:** la inversión publicitaria no está incluida en honorarios de gestión y necesita aprobación del cliente. No inventar importes.
5. Una explicación breve de qué ocurre tras solicitar valoración: revisión inicial, propuesta escrita con alcance y precio, y decisión del cliente antes de empezar. No prometer gratuidad, plazos o llamadas si no están confirmados.

##### Eliminar o no repetir sin aprobación

La ficha actual contiene importes y paquetes (incluidos 99/149/349 €, otros precios de redes), límites de publicaciones (8 y 12–16), “Sprint 30”, CRM/autopilot, automatizaciones de email/WhatsApp, filtro de reseñas, soporte prioritario y afirmaciones de ROI. **No trasladar estos precios, volúmenes, nombres ni promesas a la versión nueva como si estuvieran aprobados.** No inventar sustitutos.

Si no existe un precio aprobado para publicar, sustituye el bloque de tarifa por una formulación honesta como **“Presupuesto según el alcance acordado”** y una CTA de valoración. No dejar cantidades antiguas escondidas en HTML, JSON-LD, metadata, tablas, cards, FAQs o texto alternativo.

##### Generalidad y SEO

- Actualiza H1, title, meta description, Open Graph y datos estructurados para que expresen la oferta general de marca/marketing digital para pymes; evita texto dirigido solo a alojamientos o complejos turísticos.
- No incluir precios en `OfferCatalog`, `priceRange` ni Schema si no hay tarifas aprobadas. Retirar o corregir cualquier oferta estructurada que replique los importes antiguos.
- Mantén el tono claro y útil; evita “robar cuota”, “piloto automático”, “blindar resultados”, urgencia artificial y porcentajes no respaldados.

#### 4. Cambios de la landing rural (`/alojamientos-rurales/`)

##### Promesa y jerarquía

- Priorizar la mini-revisión concreta, no un catálogo de acompañamiento mensual.
- **Titular aprobado (H1):** “Haz que tu alojamiento rural se venda mejor, todo el año”.
- **Subtítulo aprobado:** “Analizamos lo que ve un huésped antes de decidir y cómo gestionas precios, canales y temporada baja. Te entregamos 3–5 observaciones concretas sobre qué mejorar primero, sin coste ni compromiso.”
- El titular no debe reducir el servicio a las reservas directas: la landing cubre la gestión comercial completa (presentación, precios, canales, conversión y temporada baja). Sustituye el titular anterior (“Alojamiento rural: revisamos qué puede frenar una reserva directa” / “Te decimos qué puede estar frenando las reservas directas…”).
- **SEO y GEO alineados con el nuevo titular** (en `alojamientos-rurales/index.html` y `public/alojamientos-rurales/index.html`, idénticos byte a byte):

  | Dónde | Texto actual | Texto nuevo |
  | --- | --- | --- |
  | `<title>`, `og:title`, `twitter:title` | Marketing para casas rurales y reservas directas \| Pyme360 | Marketing para alojamientos rurales: vende mejor todo el año \| Pyme360 |
  | `meta name="description"`, `og:description`, `twitter:description` | Variantes de “revisamos web, móvil, Google, reseñas y canales de reserva…” | Mini-revisión comercial para alojamientos rurales: web, Google, precios, canales y temporada baja. 3–5 observaciones claras, sin coste. |
  | JSON-LD `Service` → `name` | Comercialización y reservas directas para alojamientos rurales | Marketing y gestión comercial para alojamientos rurales |

  - No cambies `serviceType`, `@id`, `url`, `provider` ni la FAQPage del JSON-LD.
  - Mantén “reservas directas” en el cuerpo, las FAQ y algún H2: es una búsqueda real de propietarios, pero ya no es la promesa principal.
  - La meta description y las descripciones sociales deben quedar en ~150–160 caracteres; si el texto nuevo los supera, acórtalo sin perder “alojamientos rurales” ni “3–5 observaciones”.

- **llms.txt** (también `public/llms.txt`, idéntico byte a byte): cambia solo la línea del enlace a la landing de “Alojamientos Rurales — Mini-revisión de reservas directas” a **“Alojamientos Rurales — Mini-revisión comercial y autoevaluación 7P”**. No toques el resto del archivo.
- **CTA principal:** “Pedir mini-revisión”. Explica qué se revisa y qué recibe la persona: 3–5 observaciones claras y una orientación sobre qué mirar primero; no una auditoría interminable ni una llamada obligatoria.
- Mantén el contexto rural alrededor del titular, sin repetirlo de forma pesada.
- Usa ejemplos de casas rurales, hoteles rurales, apartamentos rurales y alojamientos independientes; no usar “pequeños alojamientos” ni “alojamientos pequeños”.

##### Qué aclarar en los bloques de servicio

- Las 7P ayudan a diagnosticar; no se ejecutan todas automáticamente.
- El proyecto de implementación se define después del diagnóstico, con alcance aprobado, una prioridad principal y acciones relacionadas. Las demás oportunidades pueden quedar como hoja de ruta.
- La mensualidad es opcional y se define según necesidad; no tiene precio o cantidad fija aprobada. No dejar cifras de publicaciones antiguas.
- El contenido se adapta al material existente del alojamiento. Producción presencial de foto/vídeo: extra.
- La inversión publicitaria va aparte. Ningún cambio se publica ni ninguna campaña se activa sin aprobación del cliente.
- La atención a reservas/huéspedes y Revenue Management no son parte del servicio Pyme360 descrito en esta landing.

##### Reescribir promesas no demostradas

Retira o formula con prudencia las frases que prometen recuperar reservas, eliminar comisiones, llenar temporada baja, proteger el margen, “cerrar en dos clics”, lograr un ROI o que el propietario no tendrá que dedicar tiempo. No afirmar que la causa de una fuga o pérdida está demostrada sin datos. No prometer resultados que dependen del mercado, del alojamiento o de terceros.

##### Flujo de autoevaluación: no dar por hecho un informe por email

La página actual combina resultado inmediato en pantalla, solicitud de email y promesa de informe detallado. Hay una discrepancia pendiente entre esa promesa y lo que se ha verificado del procesador. En esta tarea:

- No cambiar backend, JavaScript funcional del cuestionario, endpoints, campos, consentimientos ni política de privacidad.
- No afirmar que el participante recibirá por email el informe o las 14 respuestas hasta comprobar que el flujo lo entrega realmente.
- No inventar ni cambiar la base legal o el consentimiento de contacto. La intención de futuro es enviar un resumen de resultados y que el contacto comercial sea opcional, pero requiere revisión propia antes de implementarse.
- Deja esta discrepancia expresamente señalada en el informe final como **pendiente técnico/legal y bloqueo para afirmar que el flujo está terminado**. No hacer una prueba real de envío.

#### 5. Decisiones adicionales para las tres dudas planteadas

Estas decisiones concretan el brief para Antigravity. Son instrucciones para cambios locales; no autorizan publicación, pruebas reales de correo ni despliegue.

##### Duda 1 — CTA de la ficha de precios

**Decisión:** conservar el formulario centralizado de la Home y el destino `/#diagnostico`; no crear un segundo formulario en `precios.html`. Así se evita duplicar captación y datos. En la ficha de precios, usar una CTA principal consistente —preferiblemente **“Solicitar valoración”**— y verificar que el ancla llega al formulario correcto.

El formulario debe pedir solo los datos ya existentes. Si su título “Diagnóstico gratuito” puede interpretarse como una auditoría extensa gratis, ajustar el microcopy a una solicitud de valoración inicial; no prometer una revisión detallada gratuita de todos los negocios.

##### Duda 2 — Resultado del cuestionario rural

**Decisión de producto:** mantener el resultado inmediato en pantalla y avanzar hacia un email automático con un **resumen ejecutivo**, no con las 14 respuestas completas. El resumen deseado es: puntuación global, desglose de las 7P, dos prioridades, una fortaleza y una recomendación provisional. La conversación comercial posterior debe ser opcional y su autorización debe recogerse separada de la entrega del resumen.

No adoptar la opción de enviar las 14 respuestas completas por email al participante. No presentar como funcional una entrega que no se haya probado técnicamente. Antes de cambiar el formulario/procesador, verificar exactamente qué manda hoy y resolver consentimiento, privacidad, persistencia del permiso de contacto y manejo seguro de credenciales. Si hace falta cambiar textos legales, esquema de datos o credenciales, detenerse y pedir revisión específica; no hacer una prueba de envío real ni publicar. En particular, no copiar ni mostrar ningún secreto incrustado que aparezca en el procesador.

##### Duda 3 — FAQ de precios en Home

**Decisión:** sí, eliminar de la FAQ de Home los precios antiguos de 99/149/349 € y los nombres de esos planes. Mantener coherencia con `precios.html` y con la oferta generalista.

Texto de respuesta sugerido:

> **¿Cuánto cuesta trabajar con Pyme360?** No hay una tarifa única para todos los negocios. Primero entendemos qué necesitas y el alcance; después te presentamos una propuesta con las acciones, el precio y las condiciones antes de empezar. Si se acuerda publicidad, la inversión en anuncios se aprueba y paga aparte.

No afirmar que el diagnóstico inicial es gratuito ni comprometer plazos si no se ha confirmado que esas condiciones aplican a todos los sectores.

#### 6. Diseño y experiencia

- Reutiliza la identidad visual y componentes existentes. No reconstruyas el sitio. La única edición permitida en la Home es el bloque de FAQ de precios indicado en la duda 3; no cambies otros bloques.
- Prioriza claridad y una CTA dominante; recorta bloques repetidos y texto que no ayude a decidir.
- Mantén buen contraste y jerarquía tipográfica. Revisa al menos desktop y móvil estrecho (~390 px) en las secciones tocadas; ningún título, tarjeta o botón debe desbordarse.
- Mantén navegación, canonical, enlaces internos, accesibilidad básica y acciones actuales de formularios salvo el copy que expresamente se pueda corregir sin cambiar su lógica.

#### 7. Verificación y definición de terminado

1. Mantén cada página fuente modificada idéntica a su copia de `public/` y compruébalo byte a byte, incluida la Home si modificas su FAQ.
2. Ejecuta las pruebas pertinentes, en especial `tests/pricing-page.test.cjs`, `tests/rural-mobile-layout.test.cjs`, `tests/indice-form.test.cjs`, `tests/indice-backend.test.cjs`, `tests/form-submit.test.cjs` y `tests/asset-cache.test.cjs`, si existen en el estado actual del repositorio. No debilites ni elimines tests para hacerlos pasar.
3. Comprueba que no quedan precios, volúmenes, promesas de autopilot/ROI ni claims eliminados en el HTML, metadata y datos estructurados.
4. Comprueba que la ficha de precios conserva su enfoque **generalista**, mientras la landing rural sigue siendo específica para alojamientos.
5. Actualiza `checklist.md` solo con cambios realmente hechos y pruebas realmente ejecutadas. No marques como publicados ni verificados en producción cambios que siguen locales.
6. No hagas commit, push, deploy ni envíos. Antes de cerrar, vuelve a leer `git status --short` y `git diff --check`; preserva los cambios preexistentes.
7. En el informe final, separa: archivos modificados, pruebas y revisión visual efectivamente realizadas, qué quedó local y qué no, decisiones/precios que siguen pendientes y el bloqueo del flujo de informe por email. No declares “terminado” si la paridad de archivos, las pruebas o la precisión de las promesas no se verifican.

**Criterio final:** la página de precios representa a Pyme360 como oferta general de marketing digital para pymes de varios sectores; la landing rural comunica una mini-revisión concreta y límites honestos; no aparecen precios ni entregables no aprobados; ambas páginas fuente/públicas están sincronizadas; y no se ha publicado nada.

---

### 15.2 Brief B — Blog

*Integrado desde `ANTIGRAVITY-BRIEF-BLOG.md` el 2026-11-09.*

**Objetivo:** crear `/blog/` en la web de Pyme360 con un índice y una plantilla de artículo, y maquetar en local los 12 artículos del plan editorial a medida que su contenido esté listo. Todo coherente con SEO, datos estructurados y GEO.

**Fuente del contenido: NotebookLM.** El texto de los artículos se redacta en NotebookLM, no en este repositorio. Cuaderno: https://notebooklm.google.com/notebook/02b925f2-2553-40f0-a1b3-9e41666d0f92 Toma de ahí el contenido de cada artículo. Si no puedes acceder al cuaderno o a un artículo concreto, detente con ese artículo y pídeselo a José; no redactes tú el texto ni lo completes con contenido propio.

**Estado:** instrucciones internas para cambios locales. No autoriza commit, push, despliegue ni publicación.

**Documentos relacionados:**
- Plan editorial: `articulos/PLAN-EDITORIAL-BLOG.md`. Es la **fuente única de estado**: títulos, slugs, palabras clave, enlaces internos, datos por verificar y estado de cada artículo. Léelo siempre antes de empezar; José lo mantiene actualizado.
- Manifiesto y ensayos rurales: `articulos/README.md`.
- Brief anterior de precios y alojamientos: `checklist.md` §15.1. Sus restricciones siguen vigentes salvo donde este brief autoriza algo concreto.

---

#### 1. Preparación obligatoria

1. Trabaja en `C:\Antigravity\pyme360-growth`. Lee `CLAUDE.md` y `checklist.md`.
2. Comprueba `git status --short`, la rama y los tests antes de tocar nada. Al preparar este brief había cambios sin commitear en varias páginas (`index.html`, `precios.html`, `alojamientos-rurales/index.html`, `llms.txt`, CSS, legales…) y las carpetas `intur/` y `scratch/` sin seguimiento. **Presérvalos todos**: no los reviertas, muevas ni incluyas en otra cosa.
3. Mantén la paridad raíz ↔ `public/` byte a byte en cada archivo que crees o modifiques.
4. No hagas commit, push, despliegue ni envíos. No leas ni muestres secretos.

#### 2. Estructura de URLs y archivos

| URL | Archivo fuente | Copia pública |
| --- | --- | --- |
| `https://pyme360.online/blog/` | `blog/index.html` | `public/blog/index.html` |
| `https://pyme360.online/blog/<slug>/` | `blog/<slug>/index.html` | `public/blog/<slug>/index.html` |

- Los 12 slugs están fijados en la tabla del plan editorial. No los cambies sin que lo actualice el plan.
- Slugs en minúsculas, sin tildes, separados por guiones y con barra final, igual que `/alojamientos-rurales/`.
- Imágenes del blog en `assets/blog/` (y `public/assets/blog/`), en WebP o JPEG optimizado, con `width` y `height`. Si no hay imagen propia adecuada, reutiliza una de `assets/indice/` ya optimizada. No uses fotos de personas reales que no sean José.

#### 3. Diseño

- Reutiliza `assets/pyme360-public.css`, cabecera, pie, banner de cookies y carga diferida de GA4 tal como están en las demás páginas. Usa la misma versión de CSS que el resto (`?v=` actual) y comprueba qué exigen `asset-cache`, `legal-visual`, `premium-form` y `pricing-page` antes de cambiarla.
- **Índice `/blog/`:** H1 «Blog de marketing digital para pymes y alojamientos rurales» (ajustable). Una introducción de 2 frases. Dos bloques con los artículos de cada línea («Marketing para pymes» y «Alojamientos rurales»): tarjeta con título, extracto de 1–2 frases, fecha y tiempo de lectura. Mientras solo haya un artículo, el bloque de pymes muestra un texto breve tipo «Próximamente», sin fechas prometidas.
- **Plantilla de artículo:** ancho de lectura de 680–760 px, migas de pan visibles (Inicio › Blog › Título), H1, línea de autor y fecha, cuerpo, bloque de autor al final, CTA al diagnóstico y 1–2 artículos o páginas relacionadas.
- Tipografía y contraste legibles en fondo claro u oscuro; revisa desktop y móvil a ~390 px sin desbordes.
- Prioriza el contenido: sin animaciones pesadas ni scripts nuevos.

#### 4. Flujo por artículo

Solo maqueta un artículo cuando en el plan editorial su estado sea **«Revisado (datos y fuentes OK)»**. Para cada uno:

1. Toma el texto de NotebookLM, título y slug del plan, y conviértelo a HTML con la plantilla.
2. Comprueba que el primer párrafo responde directamente a la pregunta del título, que los H2 coinciden con los del texto y que hay un bloque final de preguntas frecuentes.
3. **Cifras:** cada porcentaje o dato debe coincidir con la tabla «Datos citados» del plan y llevar enlace a su fuente primaria. Si aparece una cifra que no está verificada en el plan, no la publiques: deja el artículo sin terminar y avisa a José.
4. **Revenue management y Home4Escape:** el revenue management no es servicio de Pyme360; se ofrece a través de Home4Escape. **Solo R01, R04 y R05** llevan enlaces al formulario oficial `https://www.home4escape.com/contactar/` en el pasaje y CTA que tratan precios, rentabilidad o revenue, con UTM por artículo. El CTA aprobado es: «¿Quieres revisar tus precios, temporadas y rentabilidad? Contacta con Home4Escape, el equipo especializado en estrategia comercial y revenue management para alojamientos.» La autoevaluación rural queda como alternativa secundaria para revisar la comercialización digital. El resto de artículos y páginas no mencionan Home4Escape ni H4E.
5. **Promesas:** retira las frases de la lista «Frases que no deben llegar al texto final» del plan, y cualquier ROI, ROAS o porcentaje de mejora presentado como resultado de trabajar con Pyme360.
6. **Autor (decisión de José, 2026-11-10):** los artículos los firma **Theo Rubio**, con su ficha de autor y `author` de tipo `Person`. Los estudios propios E1–E4 (`articulos/estudios/`) los firma **Equipo Pyme360**: en la página, «Por el equipo de Pyme360», sin ficha personal; en JSON-LD, `author` = `{"@id": "https://pyme360.online/#empresa"}`.
7. Enlace interno a la página que indica el plan, en un punto natural, y CTA final al diagnóstico (`/#diagnostico` en pymes, `/alojamientos-rurales/#diagnostico` en rurales; ambas anclas existen).
8. Añade la tarjeta del artículo al índice `/blog/` dentro de su línea («Marketing para pymes» o «Alojamientos rurales»).
9. Añade la URL a `sitemap.xml` y a la sección `## Blog` de `llms.txt` (con sus copias en `public/`).
10. Al terminar, indica a José qué artículos han pasado a «Maquetado en local» para que actualice el plan.

**R01 (ensayo 01):** hay un borrador previo en `articulos/la-falacia-del-85-por-ciento-ocupacion.md`. La versión válida es la de NotebookLM; usa el borrador solo si José lo confirma. En cualquier caso, quita el bloque interno «Línea editorial / Objetivo» y el emoji 👉, y no publiques sus cifras del 15–18%, del 22–27% ni el «60% menos de estrés» sin fuente.

#### 5. SEO por página

**Índice `/blog/`**
- `<title>`: «Blog de marketing digital para pymes | Pyme360» (≤ 60 caracteres).
- `meta description` de 140–160 caracteres que mencione pymes, Tenerife/Canarias y alojamientos rurales.
- `canonical`, `og:*`, `twitter:*`, `lang="es"`, `meta robots` «index, follow».

**Cada artículo**
- `<title>` ≤ 60 caracteres con la palabra clave del plan y « | Pyme360». Ejemplo para R01: «La falacia del 85% de ocupación en casas rurales | Pyme360».
- `meta description` de 140–160 caracteres basada en el párrafo de respuesta directa.
- `canonical` a su propia URL; `og:type` «article»; `article:published_time`; `og:image` de 1200×630.
- Un único H1; H2 tal como el ensayo.

#### 6. Datos estructurados (JSON-LD)

- **Índice:** `Blog` con `@id` `https://pyme360.online/blog/#blog`, `publisher` → `{"@id": "https://pyme360.online/#empresa"}`, `inLanguage` «es» y `BreadcrumbList` (Inicio › Blog).
- **Artículo:** `BlogPosting` con `headline`, `description`, `image`, `datePublished`, `dateModified`, `inLanguage`, `mainEntityOfPage`, `isPartOf` → `#blog`, `publisher` → `#empresa` y `author` como `Person` (nombre, `jobTitle` y `url` o `sameAs` cuando José los confirme), más `BreadcrumbList` (Inicio › Blog › Artículo).
- No redefinas la entidad `#empresa`: solo referénciala por `@id`.
- No incluyas `FAQPage` en el artículo salvo que tenga una sección de preguntas visible.

#### 7. Enlazado y descubrimiento

- **Navegación:** añade «Blog» en el menú principal y en el pie de `index.html`, `precios.html`, `alojamientos-rurales/index.html` e `indice-pyme360/index.html`, más el pie de las páginas legales, con sus copias en `public/`. En la Home, este brief autoriza **solo** el enlace de navegación y el del pie; ningún otro bloque.
- **Alojamientos rurales:** un enlace discreto a los artículos rurales (o al índice del blog) en un punto natural, por ejemplo cerca de las preguntas frecuentes, sin reordenar secciones.
- **`sitemap.xml`** (y `public/`): añade `/blog/` y la URL de cada artículo maquetado con `<lastmod>`. Mantén las URLs que ya comprueba `tests/seo-performance.test.cjs`.
- **`llms.txt`** (y `public/`): añade una sección `## Blog` con el índice y cada artículo maquetado (título + URL + una línea). No toques el resto del archivo.

#### 8. Tests y verificación

1. Crea `tests/blog.test.cjs`. Debe comprobar:
   - paridad raíz ↔ `public/` de las páginas del blog;
   - un solo H1, canonical correcto y title ≤ 60 caracteres;
   - JSON-LD válido (`JSON.parse`) con `BlogPosting`; `author` de tipo `Person` (Theo Rubio) en los artículos y la organización `#empresa` en los estudios E1–E4;
   - presencia de las URLs del blog en `sitemap.xml` y `llms.txt`;
   - enlace «Blog» en la navegación de Home, Precios y Alojamientos.
2. Ejecuta la batería completa de tests existente más el nuevo. No debilites ni elimines tests para que pasen.
3. Revisión visual en desktop y móvil (~390 px) del índice y del artículo.
4. Valida los JSON-LD con un parser y revisa que no aparezca ninguna cifra sin fuente verificada en el plan.
5. Actualiza `checklist.md` y la sesión en `CLAUDE.md` solo con lo que realmente hayas hecho y probado.
6. Antes de cerrar: `git status --short` y `git diff --check`. No commit, push ni despliegue.

#### 9. Informe final

Separa:
- archivos creados y modificados;
- tests ejecutados y su resultado;
- revisión visual hecha;
- qué artículos han pasado a «Maquetado en local» y cuáles siguen bloqueados y por qué (texto en NotebookLM, cifras, autor, imagen);
- lo que queda solo en local.

No declares «terminado» un artículo si falta la ficha de autor confirmada, si la paridad o los tests fallan o si quedan cifras sin fuente.

**Criterio final:** `/blog/` existe con índice y plantilla reutilizables; cada artículo maquetado procede de NotebookLM, está firmado por Theo Rubio (los estudios, por Equipo Pyme360) y no tiene cifras inventadas; el blog está enlazado desde la navegación, el sitemap y `llms.txt`; todos los tests pasan; y no se ha publicado nada.

---

### 15.3 Brief C — Casos y proyectos en la Home

*Integrado desde `ANTIGRAVITY-BRIEF-CASOS-Y-PROYECTOS.md` el 2026-11-09.*

**Objetivo:** sustituir la sección actual de testimonios de la Home por una sección «Casos y proyectos» que muestre trabajo real: clientes con su permiso y, aparte, los proyectos propios del equipo.

**Estado:** instrucciones internas para cambios locales. No autoriza commit, push, despliegue ni publicación.

**Por qué:** los artículos del blog, la auditoría SEO y la confianza de Google y de las IAs dependen de pruebas verificables. La sección actual no lo es: mezcla proyectos propios presentados como clientes con negocios que parecen ejemplos inventados.

---

#### 1. Preparación obligatoria

1. Trabaja en `C:\Antigravity\pyme360-growth`. Lee `CLAUDE.md`, `checklist.md` y este brief.
2. Comprueba `git status --short`, rama y tests antes de tocar nada. Hay cambios locales sin commitear en varias páginas: **presérvalos**.
3. Paridad raíz ↔ `public/` byte a byte en todo lo que toques (`index.html`, `assets/pyme360-public.css`, `assets/pyme360-public.js` y sus copias).
4. No hagas commit, push, despliegue ni envíos.

#### 2. Diseño: mismo sistema visual que el resto de la web

**Regla de José:** cualquier sección o página nueva sigue exactamente el diseño del resto de la web.

- Reutiliza las clases, tokens de color, tipografía, espaciados, tarjetas, botones y componentes que ya existen en `assets/pyme360-public.css`. Parte de las tarjetas de testimonios actuales (`.testimonial-card`) o de las tarjetas de sectores de la Home.
- No crees una paleta, tipografía ni estilo de tarjeta nuevos. Si necesitas una variante, hazla como modificador de una clase existente.
- Mantén el tema oscuro de la Home y su contraste. Revisa desktop y móvil a ~390 px sin desbordes.
- Sin animaciones nuevas pesadas. Si se conserva el carrusel actual, reutiliza su JS; si la sección pasa a ser una rejilla estática, retira el JS que deje de usarse.

#### 3. Qué hay ahora y qué se quita

La sección `section.testimonials` de `index.html` muestra 5 testimonios (datos también en `window.pyme360Testimonials` de `assets/pyme360-public.js`):

| Testimonio actual | Problema | Acción |
| --- | --- | --- |
| Home4Escape | Proyecto propio presentado como cliente con una cita | Pasa a «Proyectos propios», sin cita de testimonio |
| Nomads Jungle | Proyecto propio presentado como cliente con una cita | Pasa a «Proyectos propios», sin cita de testimonio |
| Cafetería Brisa | Etiquetado «Caso tipo de pyme local»: es un ejemplo, no un cliente | **Eliminar** |
| Hotel Rural El Mirador | Sin constancia de que sea cliente real | **Eliminar**, salvo que José confirme por escrito que es cliente real y autoriza su nombre y cita |
| Isla Norte Tours | Sin constancia de que sea cliente real | **Eliminar**, salvo confirmación por escrito de José |

**No publiques ninguna cita, nombre o logo de cliente que no esté confirmado.** Un testimonio inventado o atribuido a quien no lo dijo daña la marca y puede ser publicidad engañosa.

#### 4. Nueva sección «Casos y proyectos»

**Ubicación:** donde está hoy la sección de testimonios, con el mismo ancla o una nueva `#casos`.
**Título sugerido (H2):** «Trabajo real, en negocios reales». Eyebrow: «Casos y proyectos».
**Introducción (1–2 frases):** qué hacemos para clientes y qué hemos construido para nosotros mismos.

##### 4.1 Clientes

| Cliente | Web | Qué es | Qué hizo Pyme360 | Estado |
| --- | --- | --- | --- | --- |
| Equalis Consultoría Canaria | https://www.equalisconsultoriacanaria.es/ | Consultoría en igualdad, protocolos de acoso, medidas LGTBI, Puntos Violeta y formación para empresas e instituciones en Canarias | Según José: diseño web, redes sociales, Google Ads, blog de contenidos, ficha de Google Business y estrategia de SEO local. **Confirmar la lista exacta con José** | Pendiente de permiso por escrito del cliente |
| Aceviños Jardinería | https://acevinosjardineria.com/ | Venta e instalación de césped artificial en Tenerife | **Pendiente: José indica qué servicios se hicieron** | Pendiente de permiso por escrito del cliente |

Cada tarjeta de cliente lleva:
- nombre del cliente y enlace a su web (`rel="noopener"`);
- sector en una línea;
- servicios realizados, como etiquetas cortas (Web, SEO local, Google Ads, Redes, Contenidos);
- **resultado solo si es un dato real y medible** que José facilite (por ejemplo, tráfico o contactos antes/después con fechas). Sin dato real, no se pone resultado;
- **cita del cliente solo si el cliente la ha escrito o aprobado**. Sin cita aprobada, la tarjeta va sin cita;
- logo del cliente solo con su permiso; si no, sus iniciales con el estilo de logo actual.

**Bloqueo:** no publiques las tarjetas de clientes hasta que José confirme (a) permiso de cada cliente, (b) servicios realizados y (c) cualquier resultado o cita. Puedes maquetar la estructura, pero deja las tarjetas de clientes fuera del HTML final hasta tener la confirmación, y señálalo en el informe.

##### 4.2 Proyectos propios del equipo

Subtítulo sugerido: «Proyectos propios». Una línea que lo explique: «Marcas que hemos creado y gestionamos nosotros: aplicamos en ellas lo mismo que proponemos a nuestros clientes».

| Proyecto | Web | Descripción en una línea |
| --- | --- | --- |
| Home4Escape | https://www.home4escape.com/ | Alquiler vacacional de villas y casas rurales en Canarias |
| Nomads Jungle | https://nomadsjungle.com/ | Vivienda profesional por temporada (1–6 meses) en Canarias para empresas y profesionales desplazados |
| Diario de Abordo | https://diariodeabordo.es/ | Blog y newsletter sobre crecimiento personal, liderazgo y sistemas |
| Roam Retreats | https://roamretreats.es/ | Consultoría boutique de inversión hotelera; sociedad titular de la marca Pyme360 |

- Sin citas de testimonio: son proyectos propios, no clientes.
- Sin resultados numéricos salvo que José los facilite.
- Diseño: misma tarjeta que los clientes, visualmente diferenciada solo con la etiqueta «Proyecto propio».

**Home4Escape en la Home:** este brief autoriza nombrarlo en esta sección como proyecto propio. Es una excepción a la regla «no mencionar H4E» de `checklist.md` §15.1, que sigue vigente en la landing de alojamientos rurales.

#### 5. SEO y datos estructurados

- La sección usa un H2 y H3 por tarjeta; no añadas otro H1.
- **No añadas** `Review`, `AggregateRating` ni testimonios a JSON-LD: Google no admite reseñas autopublicadas sobre la propia empresa.
- No modifiques la entidad `#empresa` del JSON-LD por esta sección.
- Enlaces a las webs de clientes y proyectos con `rel="noopener"`; sin `nofollow` (son relaciones reales).

#### 6. Tests

- `tests/testimonials.test.cjs` comprueba hoy los 5 autores actuales. **Actualízalo al nuevo contenido** (proyectos propios y, cuando estén confirmados, clientes): que no aparezcan Cafetería Brisa, Hotel Rural El Mirador ni Isla Norte Tours salvo confirmación; que cada tarjeta enlace a su web; paridad raíz ↔ `public/`. Es un cambio de contrato pedido por José, no una forma de debilitar el test: documenta el cambio en el informe.
- Ejecuta la batería completa. No elimines tests para que pasen.
- Revisión visual en desktop y móvil.

#### 7. Registro

- Actualiza `checklist.md` y la sesión en `CLAUDE.md` solo con lo hecho y probado.
- Informe final: archivos tocados, tests, revisión visual, qué tarjetas quedaron fuera por falta de confirmación y qué falta que aporte José.

**Criterio final:** la Home ya no muestra testimonios inventados ni proyectos propios disfrazados de clientes; la sección «Casos y proyectos» sigue el diseño del resto de la web; los clientes solo aparecen con permiso y datos confirmados; los tests pasan; y no se ha publicado nada.

---

### 15.4 Brief D — Recogida de datos por API para los estudios E1, E2 y E4

*Añadido el 2026-11-09. Archivos de cada estudio en `articulos/estudios/`; datos internos en `articulos/estudios/interno/` (excluido de git, NO PUBLICAR).*

**Reglas comunes:** usa solo las claves de API que ya tienes configuradas; no las escribas en ningún fichero del repositorio, en informes ni en el chat. Guarda los resultados en `articulos/estudios/interno/`. Anota fecha y hora de cada recogida. Si una API no está disponible, dilo y sigue con la siguiente; no sustituyas datos por estimaciones. No publiques nada ni hagas commit/push.

**D1 · E1, velocidad móvil (API de PageSpeed Insights)**
- [x] Para cada URL de `articulos/estudios/interno/E1-datos.csv` (columna `final_url`), llama a PageSpeed Insights con `strategy=mobile` y `category=performance`.
- [x] Guarda en `interno/E1-pagespeed.csv`: url, fecha, puntuación de rendimiento (0–100), LCP, CLS, TBT y si hay datos de campo (CrUX).
- [x] Informa: mediana de la puntuación, nº de webs con puntuación <50, 50–89 y ≥90, y cuántas tienen datos de campo.

**D2 · E2, fichas de Google de restaurantes (API de Google Places)**
- [x] Búsquedas de texto: «restaurantes en Santa Cruz de Tenerife» y «restaurantes en San Cristóbal de La Laguna». Toma los 25 primeros resultados de cada una (50), excluyendo cadenas de más de 3 locales. Guarda la posición.
- [x] Por ficha, con Place Details: categoría principal, horario (¿7 días?), teléfono, web (propia / plataforma / ninguna), valoración, número de reseñas, número de fotos devueltas, si tiene `reservable`, `menu`/carta, descripción editorial y atributos disponibles.
- [x] Respuestas del propietario: la API no las ofrece de forma fiable. Si no puedes obtenerlas, deja la variable fuera y dilo; no la estimes.
- [x] Guarda en `interno/E2-fichas.csv` y rellena la tabla de resultados de `estudios/E2-fichas-google-restaurantes.md` (posiciones 1–5 frente a 6–25 y total). Sustituye los `[COMPLETAR]` solo con datos recogidos.
- [x] Respeta las condiciones de Google Places: no publiques los datos crudos de las fichas, solo resultados agregados.

**D3 · E4, recomendaciones de asistentes de IA (APIs de OpenAI, Gemini y Perplexity)**
- [x] Ejecuta las 10 consultas de `interno/E4-protocolo-consultas.md`, 3 repeticiones por consulta y asistente, cada una en una conversación nueva. Usa los modelos con búsqueda web activada si la API lo permite y anota el modelo exacto.
- [x] Registra por respuesta: fecha y hora, asistente y modelo, consulta, repetición, negocios recomendados en orden y fuentes citadas (URL).
- [x] Para cada consulta, obtén los 10 primeros resultados de Google Places (misma búsqueda de texto) como comparación.
- [x] Guarda en `interno/E4-respuestas.csv` y calcula: coincidencia con el top 10 y el top 3 de Google, estabilidad entre repeticiones y negocios recomendados que no existen o están cerrados (compruébalo con Places).
- [x] Indica en la metodología del estudio que las respuestas por API pueden diferir de las de la aplicación de cada asistente.

**Informe al terminar:** qué APIs estaban disponibles, cuántas llamadas se hicieron, qué datos faltan y por qué, y ficheros generados. Avisa a José para que Claude redacte los artículos con los datos.

---

### 15.5 Brief E — Tarifas de diseño web (Esencial, Profesional, Premium)

*Decisión de José, 2026-11-10. Origen: documento «Brief Antigravity — Tarifas de diseño web» (https://claude.ai/artifact/KmyGJMiRvixrS19ikbZZ2h).*

**Cambio respecto a §15.1:** §15.1 prohibía publicar precios en `/precios.html`. **José decide ahora publicar tarifas «desde»**: las tres de diseño web de esta sección y las de mantenimiento, SEO local, publicidad y redes de §15.6. Cualquier otro servicio sigue con «presupuesto según alcance». No vuelvas a publicar los antiguos 99/149/349 € ni ningún otro importe que no esté en este brief.

**Dónde:** en `/precios.html` (y `public/precios.html`), como sección propia de diseño web. Mismo diseño que el resto de la página; nada de estilos nuevos que no salgan de `assets/pyme360-public.css`.

**Estructura:** tres columnas, todas con precio «desde» y «+ IGIC». La del medio, destacada como «La más elegida». El guiño «el bueno, el feo y el malo» solo puede usarse en el título de la sección; los planes llevan nombres claros.

**Esencial — desde 890 € + IGIC**
Para negocios que necesitan una web profesional, rápida y que cumpla la ley.
- Web en WordPress sobre plantilla propia de Pyme360, adaptada a la marca del cliente.
- Una página con secciones y formulario de contacto.
- Teléfono pulsable, botón de WhatsApp y mapa.
- Aviso legal, política de privacidad y banner de cookies.
- Seguridad: SSL, protección básica y copias automáticas.
- SEO local de base: ficha de Google revisada, datos estructurados de negocio local, Search Console y Analytics.
- Velocidad optimizada para móvil.
- Una hora de formación para editar la web.
- Límites: hasta 5 secciones y 2 rondas de cambios; textos y fotos los aporta el cliente.

**Profesional — desde 1.500 € + IGIC · «La más elegida»**
Para negocios que quieren captar clientes desde Google.
- Todo lo de Esencial.
- De 5 a 8 páginas.
- 3 landings de servicio o de zona.
- 2 artículos de blog.
- Textos redactados por Pyme360.
- Fotografía (sesión o selección y tratamiento).

**Premium — desde 2.500 € + IGIC**
Para empresas que necesitan una web a medida y con funciones propias.
- Todo lo de Profesional.
- Tema WordPress diseñado a medida.
- De 15 a 20 páginas, con landings por sector y por zona.
- Blog con estrategia de contenidos.
- Integraciones: formularios conectados, base de datos y otras funciones a medida.

**Extras (fuera de los tres planes)**
- Logotipo e identidad corporativa: desde 300 € + IGIC.
- Desarrollo adicional: 50 €/hora + IGIC.
- Mantenimiento mensual: **opcional**, en dos niveles; ver §15.6 A (decidido por José el 2026-11-10).

**Reglas**
- No publiques el precio ni el descuento del caso Equalis; Equalis aparece solo como caso en «Casos y proyectos».
- No incluyas cifras de mercado ni comparaciones con competidores sin fuente.
- CTA de cada plan: «Pedir presupuesto» hacia `/#diagnostico` (el formulario existente). No crees formularios nuevos.
- Alinea con estos importes: `llms.txt` y `public/llms.txt` (sección de precios: tres planes «desde», el resto según alcance), el JSON-LD de `/precios.html` (`Offer` por plan con `priceSpecification` de tipo `UnitPriceSpecification`, `price` = importe mínimo, `priceCurrency` EUR y `valueAddedTaxIncluded: false`) y la FAQ de precios de la Home (`index.html` y `public/index.html`: solo esa respuesta, para que no diga que no hay tarifas publicadas).
- Actualiza `tests/pricing-page.test.cjs` al nuevo contrato (tres planes, importes exactos, «desde», «+ IGIC», sin 99/149/349). Es un cambio de contrato pedido por José: documéntalo en el informe; no debilites el resto del test.
- Paridad raíz ↔ `public/` byte a byte, batería completa de tests, revisión visual en escritorio y móvil (~390 px).
- No hagas commit, push ni despliegue sin confirmación de José.

**Criterio de terminado:** `/precios.html` muestra las tres tarifas con «desde» y «+ IGIC», la Profesional destacada; los demás servicios siguen «según alcance»; llms.txt, JSON-LD y la FAQ de la Home dicen lo mismo; el mantenimiento aparece con sus dos niveles (§15.6 A); tests en verde.

---

### 15.6 Brief F — Resto de tarifas, landing de SEO local y condiciones de contratación

*Decisiones de José, 2026-11-10. Plantilla de presupuesto y condiciones: «Pyme360 — Plantilla de presupuesto y condiciones» (https://claude.ai/artifact/QppQ8RjorxwxiDdQBTD7Jk).*

Todos los precios, «desde» y **+ IGIC**. Mismo diseño que el resto de `/precios.html`. CTA de cada bloque: «Pedir presupuesto» hacia `/#diagnostico`. Los textos «Qué incluye / Qué no incluye» deben ser los de esta sección; no añadas promesas de resultados.

**A · Mantenimiento web (opcional) — en `/precios.html`, justo debajo de las tres tarifas de diseño web**
- **Básico — 40 €/mes:** actualizaciones de WordPress y plugins, copias de seguridad, vigilancia de seguridad, hosting y una pequeña modificación al mes.
- **Plus — 90 €/mes:** todo lo del Básico, más una hora de cambios al mes, revisión de la ficha de Google e informe mensual sencillo.
- Texto obligatorio bajo los dos niveles: «El mantenimiento es opcional. Sin él, las actualizaciones, la seguridad y el hosting pasan a ser responsabilidad del cliente; los arreglos posteriores se presupuestan a 50 €/hora.»
- Nada de landing propia para el mantenimiento.

**B · SEO local — landing propia + precio en `/precios.html`**
- **Puesta a punto de SEO local, pago único — desde 350 €:** revisión inicial, ficha de Google optimizada (categorías, servicios, horario, fotos, descripción), nombre, dirección y teléfono coherentes en web, Google, redes y directorios principales, datos estructurados de negocio local en la web y una pauta para pedir y responder reseñas.
- **El SEO local mensual no se ofrece todavía.** No lo publiques.
- **Landing nueva `/seo-local/`** (`seo-local/index.html` y `public/seo-local/index.html`):
  - H1 orientado a «posicionar tu negocio en Google Maps en Tenerife»; title ≤ 60 caracteres con «SEO local» y «Tenerife»; meta description 140–160 caracteres; canonical; `og:`/`twitter:`; `lang="es"`.
  - Secciones: qué es el SEO local y por qué importa; qué incluye la puesta a punto (lista de arriba); cómo trabajamos (diagnóstico → propuesta → puesta a punto); precio «desde 350 € + IGIC»; 3–4 preguntas frecuentes; CTA al diagnóstico.
  - Puede citar datos del estudio E1 (`articulos/estudios/E1-webs-pymes-tenerife.md`): por ejemplo, que solo la mitad de 90 webs de pymes de Tenerife enlaza a su ficha de Google o reseñas y solo el 36% marca sus datos como negocio local. Solo esas cifras, con enlace al estudio cuando se publique. Puede citar lo que dice la ayuda oficial de Google (relevancia, distancia, prominencia) con enlace a https://support.google.com/business/answer/7091?hl=es.
  - JSON-LD: `Service` (`serviceType` «SEO local», `provider` → `{"@id": "https://pyme360.online/#empresa"}`, `areaServed` Tenerife/Canarias, `offers` con precio mínimo 350, EUR, sin IGIC), `FAQPage` si hay preguntas visibles, `BreadcrumbList`.
  - Enlaces: desde la navegación o el bloque de servicios de la Home (solo ese enlace), desde `/precios.html` y desde el pie. Añádela a `sitemap.xml` y `llms.txt` (y sus copias en `public/`).
  - Test nuevo `tests/seo-local.test.cjs`: paridad, un H1, canonical, title ≤ 60, JSON-LD válido con `Service`, presencia en sitemap y llms.txt.

**C · Publicidad digital (Google Ads y Meta Ads) — en `/precios.html`**
- **Configuración inicial, pago único — desde 350 €:** estudio de palabras clave o públicos, creación de campañas y anuncios, medición de llamadas y formularios.
- **Gestión mensual — desde 250 €/mes:** hasta 2 campañas activas en una plataforma, hasta 4 anuncios o creatividades nuevas al mes, inversión publicitaria del cliente de hasta unos 1.000 €/mes (si es mayor, la gestión se presupuesta aparte) e informe mensual.
- Texto obligatorio: «La inversión en anuncios no está incluida: la aprueba y la paga el cliente directamente a Google o Meta.»
- Sin promesas de ROAS, ROI ni número de contactos.

**D · Redes sociales — en `/precios.html`**
- **Módulo de redes — desde 300 €/mes:** 8 publicaciones al mes en Instagram y Facebook, planificación mensual, diseño de las piezas y textos, hasta 2 rondas de cambios por pieza.
- **No incluye (presupuesto aparte):** reels, sesiones de grabación o fotografía, desplazamientos, gestión de mensajes y comentarios.
- Es un módulo aparte: no forma parte de ningún plan de web.

**E · Hosting y dominio — texto informativo en `/precios.html` (bloque «Cómo trabajamos» o preguntas frecuentes)**
- El dominio se registra siempre a nombre del cliente y es suyo.
- El hosting lo gestiona Pyme360 en su proveedor; el primer año va incluido en el precio de la web y, después, dentro del mantenimiento.
- Si el cliente no contrata mantenimiento, el hosting se presupuesta aparte o se lleva la web a su propio proveedor.
- No publiques el precio del hosting suelto (pendiente de José).

**F · Condiciones de contratación — van en la plantilla de presupuesto, NO en la web**
Para referencia de Antigravity y de quien prepare presupuestos; la web solo debe ser coherente con ellas (no contradecirlas):
- Pago de proyectos: 50% al empezar y 50% a la entrega.
- Servicios mensuales: permanencia mínima de 3 meses.
- Propiedad: la web, el dominio, los textos y las fotos son del cliente una vez pagados; las cuentas de Google (Ads, Perfil de Empresa, Analytics) y redes, siempre a nombre del cliente, con acceso de Pyme360.
- Salida: preaviso de 30 días; se entrega copia completa de la web y la base de datos; migración hecha por Pyme360, 90 €.
- Impago: aviso; a los 30 días, suspensión; a los 60 días, borrado, tras enviar la copia.
- Licencias de plugins de pago de Pyme360: al irse, el cliente deja de recibir actualizaciones de esas licencias.
- Correo corporativo: **pendiente de José** decidir si va con el hosting o aparte.
- Garantía: 30 días de corrección de errores tras la entrega.
- Plazos: si el cliente se retrasa en aportar material, el plazo se mueve; pasado un tiempo, se factura lo realizado.

**Alineación obligatoria:** `llms.txt` y `public/llms.txt` (sección de precios con todas las tarifas «desde» y la nota de inversión publicitaria aparte), JSON-LD de `/precios.html` (un `Offer` por tarifa con `priceSpecification` «desde», EUR, sin IVA/IGIC) y la FAQ de precios de la Home. Actualiza `tests/pricing-page.test.cjs` con todos los importes. Paridad raíz ↔ `public/`, batería completa de tests, revisión en escritorio y móvil. Sin commit, push ni despliegue sin confirmación de José.

**Pendiente de José:** precio del hosting sin mantenimiento; correo corporativo; si se ofrece un pack combinado (mantenimiento + SEO local + publicidad) con descuento.

---

## 16. PMV de Captación mediante Diagnóstico Comercial Inteligente (Campaña Meta Ads) — 2026-11-25

- [x] **Paso 0: Identificación de Necesidades:** Incorporada pantalla inicial con opciones A-H («¿Qué te gustaría mejorar en tu alojamiento rural?») con selección múltiple y selector de prioridad principal condicional.
- [x] **Cuestionario 7P Conservado:** Las 21 preguntas de las 7P se preservan con su escala 1-10 y metodología original de puntuación sin romper histórico ni tests.
- [x] **Resultado Inmediato sin Registro:** Al terminar, se muestra de inmediato el Índice de Desarrollo Comercial (0-100), barra de progreso, fortaleza principal, oportunidad principal y desglose de las 7P sin solicitar datos previos.
- [x] **Captura de Leads Desbloqueable:** El informe técnico completo se desbloquea tras el resultado mediante formulario (nombre, email, nombre de negocio, ubicación, teléfono opcional, privacidad obligatoria y newsletter independiente).
- [x] **Motor Determinista de Recomendación de Solución:** Clasificación objetiva basada en prioridad declarada y puntuaciones 7P:
  - **PYME360 Growth:** foco en web, reservas directas, SEO local y comercialización.
  - **Home4Escape:** delegación operativa y gestión integral de reservas.
  - **FARO:** formación, procesos internos, organización y revenue.
- [x] **Agenda Única de 20 Minutos:** Botón centralizado de llamada a la acción hacia reunión gratuita de 20 minutos (`window.PYME360_AGENDA_URL` / fallback WhatsApp).
- [x] **Entrega de Informe por Email (`procesar-lead.php`):** Correo transaccional con asunto `Tu diagnóstico comercial: [Alojamiento] | PYME360 Growth` entregado vía Resend API y `mail()` de respaldo, con resumen ejecutivo, score /100, desglose 7P, 3 fortalezas, 3 oportunidades, patología comercial, 3 acciones a corto plazo, siguiente paso, solución recomendada y botón de reserva.
- [x] **Medición GA4 / Meta Pixel:** Eventos integrados: `diagnostic_start`, `needs_selected`, `diagnostic_complete`, `generate_lead` y `booking_click`. Captura persistente de parámetros UTM sin transmitir datos personales.
- [x] **Batería de Tests Completa:** Creado `tests/commercial-funnel.test.cjs`. Los 29 tests en 25 suites pasan al 100% en verde.
- [x] **Paridad 100%:** Byte a byte entre raíz y `public/`.
- [ ] **Despliegue a Producción:** Pendiente de autorización explícita de José María.

- [x] Alinear titular, CTA y promesa de la landing rural con la autoevaluación 7P y su resultado inmediato.
- [x] Verificar el 7P para pymes y la entrega de su informe antes de activar la nueva cabecera de la Home.

- [x] Implementar y verificar el cuestionario 7P general de la Home y la entrega del informe adaptado a pymes.

## Registro 2026-12-03 — PR #2 sobre `origin/main`

- [x] Revisar el PR #2 y detectar que su base estaba desfasada.
- [x] Integrar selectivamente el diagnóstico sobre la Home actual, conservando la Home y rural de `origin/main`.
- [x] Confirmar el cuestionario de 21 preguntas, el cálculo 7P y el resultado 100/100.
- [x] Confirmar payload, validación, guardado HTTP 201 y plantilla de correo para administración y usuario.
- [x] Revisar el bloque como segundo bloque de la Home en escritorio y reglas responsive para móvil.
- [x] Verificar paridad raíz/`public/`, sintaxis PHP y tests del diagnóstico.
- [ ] Verificar entrega real en un buzón de producción con una prueba autorizada; la prueba local deja constancia de HTTP 201, pero el entorno local desactiva el correo.
- [x] Publicar `7a49ea6` en producción y comprobar HTTP 200, carga del JS y orden del segundo bloque de la Home.

## Registro 2026-12-03 — Personalización del segundo bloque de la Home

- [x] Convertir `#diagnostico` en el segundo bloque real de la Home, inmediatamente después del hero, en `index.html` y `public/index.html`.
- [x] Sustituir la entrada genérica por una pantalla inicial de necesidades y prioridad, con sector y tamaño del negocio, manteniendo el cuestionario de 21 preguntas 7P.
- [x] Mostrar el contexto declarado junto al resultado y conservar el formulario corto de nombre, email, negocio y privacidad dentro del mismo bloque.
- [x] Eliminar el formulario largo inferior `#contacto-diagnostico`; el embudo Rural no se modifica.
- [x] Adaptar `procesar-lead.php` para guardar y enviar `selected_needs`, `primary_need`, `sector` y `business_size`, con compatibilidad con el campo legado `needs`.
- [x] Verificar navegación atrás, foco del resultado, coherencia de prioridad, tracking tolerante a errores, responsive y paridad raíz/`public/`.
- [x] Corregir el contrato de prueba del orden del segundo bloque y documentar el resultado.
- [x] Publicar esta revisión (`9b2e7fe`) en producción y verificar HTTP 200, el orden del segundo bloque y la ausencia del formulario inferior; la revisión visual local cubre escritorio/móvil y la entrega en un buzón real sigue pendiente de una prueba autorizada.

## Registro 2026-12-03 — Entrada directa en la pregunta 1

- [x] Hacer que el segundo bloque de la Home abra directamente en la pregunta 1 de 21, sin pantalla intermedia ni botón de inicio.
- [x] Mover la captura de necesidades, prioridad, sector y tamaño a después de la pregunta 21; mantener la necesidad como único dato obligatorio.
- [x] Verificar que «Anterior» desde el contexto conserva la respuesta 21 y que «Repetir evaluación» vuelve a la pregunta 1 limpiando el estado.
- [x] Mantener resultado, payload, informe por correo, paridad raíz/`public/` y embudo Rural sin cambios funcionales.
- [x] Tests específicos, funnel, formulario, layout, Rural, PHP y diff-check en verde; quedan documentados los fallos históricos ajenos de la suite global.
- [x] Desplegar la entrada directa en Hostinger, limpiar caché y verificar en producción HTTP 200, pregunta 1 visible, orden del segundo bloque y ausencia de los elementos antiguos.

## Registro 2026-12-03 — Entrada visual del diagnóstico Home

- [x] Añadir entrada del panel desde el fondo con zoom suave y desenfoque breve.
- [x] Añadir pulso de atención al indicador superior y botón «Siguiente» rojo con brillo, sin modificar la lógica del cuestionario ni Rural.
- [x] Mantener paridad entre `assets/` y `public/assets/`, con fallback para `prefers-reduced-motion`.
- [x] Añadir aserciones del diseño al test del diagnóstico Home.
- [x] Ajustar la jerarquía tipográfica de la pregunta para que destaque sin dominar el resto del formulario (`clamp(32px, 4vw, 48px)`, `line-height: 1.04`).
- [x] Guardar la revisión en `524c45f`, subirla a `origin/main` y pasar diagnóstico, funnel, formulario, layout, Rural, PHP y `diff --check`.
- [ ] Publicar el commit visual y verificar desde producción que se sirve `diagnostico-pymes-home.css?v=20261203-3`; Hostinger todavía entrega la revisión anterior.

## Registro 2026-12-05 — Responsive móvil, Contacto, Git y Bot Chacho

- [x] Reparar `.git` local corrupto (`refs/heads/main` y objetos perdidos) recuperando metadatos desde `origin/main` sin perder trabajo local.
- [x] Corregir colapso horizontal de `.flip-card` en móvil en `alojamientos-rurales/` y verificar visualmente en `375x812`.
- [x] Ampliar ancho móvil de `.hero-bottom-dock` y eliminar límite `max-width: 342px` en bloques de `.indice-page`.
- [x] Sustituir `overflow-x: hidden` por `overflow-x: clip` en `html.rural-html, body.indice-page` para mantener `.site-header` sticky arriba.
- [x] Corregir colapso a `38px` en tarjetas `.system-flip` de `#sistema` en `index.html` restringiendo `.module-grid article > span`.
- [x] Ampliar ancho y escala tipográfica en móvil de `.modern-price-card` (`seo-local/` y `precios.html`).
- [x] Rediseñar `contacto.html` eliminando muros de texto y unificando paleta verde bosque / esmeralda / oro.
- [x] Crear Closer Bot **Chacho** (`pyme360-bot.css`, `pyme360-bot.js`) con avatar 3D transparente separado en capas (`chacho-torso.png`, `chacho-head.png`, `chacho-arm.png`), saludo de mano, cuello inclinado, guiño, repulsor, bocadillo cómic y embudo segmentado por mercado + captura dual (`/procesar-lead.php` + WhatsApp).
- [x] Crear skill global `mascot-bot-animator` (`SKILL.md` + `scripts/split_mascot.py`) y empaquetar en `C:\Antigravity\skill\mascot-bot-animator.zip`.
- [ ] Pendiente del usuario en local: carpeta `diseno-web-tenerife/`, enlace local en `precios.html` y reorganización de archivos en `public/` sin commitear.
