# Historial de cambios

Todos los cambios relevantes de FlujoLibre IA se documentan en este archivo.

## [Sin publicar]

### Mejorado

- Accesibilidad y uso con una mano en Android: botones y desplegables de 48 px, acciones principales a ancho completo en pantallas pequeñas y ayuda breve en cada desplegable.
- Foco visible con ámbar oscuro de alto contraste, en lugar de solo amarillo claro sobre fondo blanco.
- Los mensajes de éxito y error se anuncian de forma fiable con lector de pantalla, también cuando se repiten o al cargar un ejemplo.
- Guía [ACCESIBILIDAD.md](ACCESIBILIDAD.md) con el flujo completo de prueba en Android y el formato para registrar problemas con dispositivo, navegador y pasos, sin datos privados.

## [0.3.0] - 2026-12-11

### Añadido

- Biblioteca inicial de plantillas revisadas (issue #3) con selector en la página: guion educativo, resumen de investigación, plan de estudio, automatización segura, publicación para pequeño negocio y explicación paso a paso.
- Cada plantilla declara descripción, audiencia, entradas necesarias y resultado esperado, y rellena los campos existentes con marcadores editables entre corchetes.
- Botón **Compartir** con `navigator.share` cuando el navegador lo soporta, manteniendo **Copiar** como alternativa.
- Al pulsar **Generar instrucción**, la vista se desplaza al resultado (respetando `prefers-reduced-motion`).

### Corregido

- Copiar, compartir y descargar regeneran siempre desde el formulario actual: ya no se entrega en silencio un texto desactualizado si el formulario cambió tras generar.
- Cargar una plantilla o un ejemplo pide confirmación si ya hay texto escrito distinto, para no sobrescribirlo sin aviso.
- Contraste del indicador de foco y del borde de los campos elevado por encima de 3:1.
- Los encabezados Markdown escritos por la persona usuaria se neutralizan al generar, para que no creen secciones falsas en la instrucción.

### Privacidad

- La biblioteca y los arreglos siguen sin dependencias, sin solicitudes de red propias, sin analítica y sin almacenamiento persistente. Compartir usa el menú del propio navegador y solo cuando la persona pulsa el botón.

## [0.2.0] - 2026-12-11

### Añadido

- Ejemplos precargados por tipo de tarea: contenido, investigación, automatización y aprendizaje.
- Selector de tono: neutro, cercano, profesional o directo.
- Selector de nivel de detalle: breve, equilibrado o detallado.
- Contadores de caracteres para objetivo, contexto y restricciones.
- Plantillas de issues para errores y propuestas, plantilla de pull request y guía de contribución.
- Pruebas automatizadas con `node:test` para la lógica de generación de instrucciones, ejecutables en local con `npm test`.

### Mejorado

- Validación clara cuando falta el objetivo, con mensaje de error y foco en el campo.
- Accesibilidad móvil: etiquetas asociadas, foco visible, mensajes de estado con `aria-live` y controles cómodos al tacto.
- Copia al portapapeles con alternativa manual si el navegador la bloquea.
- README con instrucciones de uso, ejemplo breve, estado honesto del proyecto y resumen en inglés actualizado.

### Privacidad

- La aplicación sigue sin dependencias externas, sin solicitudes de red propias, sin analítica y sin almacenamiento persistente.

## [0.1.0] - Inicial

### Añadido

- Primera versión funcional de FlujoLibre IA.
- Generador local de instrucciones para asistentes de IA en español.
- Tipos de tarea: contenido, investigación, automatización y aprendizaje.
- Campos de objetivo, contexto, restricciones y formato de entrega.
- Copia de la instrucción generada y descarga como Markdown.
- Licencia MIT.
