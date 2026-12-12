# Historial de cambios

Todos los cambios relevantes de FlujoLibre IA se documentan en este archivo.

## [Sin publicar]

### Añadido

- Biblioteca inicial de plantillas revisadas en `plantillas/`: guion educativo, resumen de investigación, plan de estudio y automatización segura con permisos mínimos.
- Formato común para las plantillas, plantilla base para copiar y guía breve para proponer una plantilla nueva mediante pull request.
- Pruebas automatizadas que validan el formato y los recordatorios comunes de cada plantilla.

## [0.2.0] - 2026-12-11

### Añadido

- Ejemplos precargados por tipo de tarea: contenido, investigación, automatización y aprendizaje.
- Selector de tono: neutro, cercano, profesional o directo.
- Selector de nivel de detalle: breve, equilibrado o detallado.
- Contadores de caracteres para objetivo, contexto y restricciones.
- Plantillas de issues para errores y propuestas, plantilla de pull request y guía de contribución.
- Pruebas automatizadas con `node:test` para la lógica de generación de instrucciones.
- Workflow de GitHub Actions para ejecutar las pruebas en `push` y `pull_request`.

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
