# Seguimiento rural 7P

El formulario solo incorpora un identificador aleatorio, sin datos personales en sessionStorage. Se conserva al reintentar y se borra al confirmar una respuesta. El backend guarda el lead y su referencia en una misma transacción; solo la petición ganadora continúa con el correo. Las demás fuentes no escriben en esta cola.

El worker accede únicamente a la colección autorizada. Notion recibe alojamiento, email, puntuación, referencia, responsable, fecha (siguiente día laborable de calendario lunes a viernes de Canarias, sin festivos) y estado. No recibe respuestas, teléfono, informes completos, UTM ni datos de marketing. n8n solo recibe contadores y no guarda el historial de ejecuciones de este flujo.

## Requisitos para desplegar

1. Verificar columna AUTO_INCREMENT `leads.id`, tablas InnoDB, versión de PHP 8, PDO MySQL y cURL. Copia reciente de la base web y ensayo de restauración. Aplicar `db/pyme360-rural-followup.sql` únicamente sobre la base de la web. No importar el histórico.
2. Elegir la base de seguimiento privada y verificar el acceso de personas e integraciones; no usar la QA con datos reales. Propiedades: Alojamiento (título), ID solicitud (texto), Email (email), Puntuación (número), Responsable (texto), Seguimiento (fecha), Estado (selección con Pendiente).
3. En los ajustes privados del servidor, fuera de la raíz pública, fijar `PYME360_RURAL_NOTION_SOURCE`, `PYME360_RURAL_NOTION_TOKEN` (integración de lectura y escritura acotada a esa base), `PYME360_RURAL_OWNER` y `PYME360_RURAL_WORKER_KEY` (aleatoria de al menos 32 caracteres). No guardar valores en este repositorio, historial de n8n ni chat. Mantener `PYME360_RURAL_FOLLOWUP_ENABLED` desactivado hasta verificar la preparación.
4. Importar la plantilla en n8n sin publicar. Apuntar primero al entorno de pruebas y configurar una credencial Header Auth de nombre `X-Pyme360-Worker-Key`. Verificar duplicados simultáneos, reintento tras desconexión y fallo del destino. Nada de correos ni tráfico real en ese entorno.
5. Para el corte, desplegar frontend y backend juntos, precalentar la nueva versión y activar la opción de seguimiento. No reactivar anuncios. Una vez aprobada y completada la prueba con un contacto de prueba, configurar el disparador habitual de n8n para procesar la cola; no instalar cron en la VPS. Comprobar una sola fila en la base web y una sola ficha en Notion. Un cliente de la versión antigua continúa guardándose en la base web y enviando aviso, pero no se registra en la cola automáticamente.

## Recuperación y marcha atrás

Si una creación en Notion tiene respuesta incierta, la fila queda en `uncertain`: las ejecuciones posteriores solo consultan el ID tras un intervalo; no repiten la creación. Cuando el operador confirme que no existe ninguna ficha y no hay una llamada pendiente, puede revisar y rearmar esa fila manualmente. Si aparecen dos fichas, queda en `conflict`; revisar y unificar antes de marcar entregada. Vigilar las filas en espera y el último procesamiento.

Si hay un problema al publicar, pausar el disparador y desactivar `PYME360_RURAL_FOLLOWUP_ENABLED`. El formulario vuelve a su ruta anterior y se puede revertir el despliegue. Conservar la cola y la base de leads; no borrar filas ni tablas para revertir.
