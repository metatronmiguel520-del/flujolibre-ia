# Historial de cambios

Todos los cambios relevantes de FlujoLibre IA se documentan en este archivo.

## [Sin publicar]

### Mejorado

- Accesibilidad y uso con una mano en Android: botones y desplegables de 48 px, acciones principales a ancho completo en pantallas pequeñas y ayuda breve en cada desplegable.
- Foco visible con ámbar oscuro de alto contraste, en lugar de solo amarillo claro sobre fondo blanco.
- Los mensajes de éxito y error se anuncian de forma fiable con lector de pantalla, también cuando se repiten o al cargar un ejemplo.
- Guía [ACCESIBILIDAD.md](ACCESIBILIDAD.md) con el flujo completo de prueba en Android y el formato para registrar problemas con dispositivo, navegador y pasos, sin datos privados.

## [0.4.0] - 2026-12-12

### Cambiado

- Pantalla «objetivo primero»: cabecera de beneficio con ejemplo
  antes/después, campo de objetivo grande como primera acción y botón
  **Preparar mi texto**.
- Ejemplos y biblioteca de plantillas bajan debajo del objetivo, como
  atajos. Los ejemplos se nombran por beneficio.
- Contexto, restricciones, tipo de tarea, formato y tono se pliegan en
  **Añadir detalles (opcional)**, con etiquetas en lenguaje llano.
- **Texto corto por defecto**: un solo párrafo listo para pegar, con línea
  de calidad según el tipo de tarea y protección contra datos inventados.
  La versión **Completo, por secciones** queda a un toque, y se sugiere
  cuando el texto es largo o se usa una plantilla.
- Casilla «Si falta un dato importante, que me pregunte antes de
  responder», marcada por defecto solo cuando no hay contexto.
- El resultado es **editable**: si lo editas a mano, Copiar/Compartir usan
  tu versión; si cambias el formulario, se regenera y se avisa.
- Botones Copiar/Compartir pegados bajo el resultado en pantallas
  pequeñas, **Guardar como archivo** como acción secundaria y botón
  **Empezar de nuevo** con confirmación.
- Contadores de caracteres solo cerca del límite.

### Corregido (Fase 1: corrección técnica)

- **Marcadores sin sustituir:** antes de copiar, compartir o guardar se
  detectan los textos entre corchetes que queden en la idea o el contexto
  (p. ej. `[tema]`) y se avisa con la lista concreta; se puede seguir de
  todos modos o volver a editarlos con el foco en el campo.
- **Privacidad sin JavaScript:** el formulario ya no puede enviar el texto
  a la URL si el JavaScript falla o aún no cargó (`method="dialog"`, campos
  sin `name`, `autocomplete="off"` y CSP con `form-action 'none'`).
- Al usar una plantilla o un ejemplo, la vista se desplaza al objetivo y
  el foco queda listo para editar los corchetes (respetando
  `prefers-reduced-motion`), con aviso visible de los marcadores.
- **Resultado desactualizado:** editar la idea o los detalles tras generar
  marca el resultado como no al día en el momento; al copiar se actualiza
  avisando, y las ediciones manuales del resultado nunca se pierden en
  silencio (se pide confirmación).
- Tests de flujo con DOM simulado (emulación en Node, no Android real) y
  comprobación de que cada id usado por el JS existe en el HTML: 29/29.

### Privacidad

- **Los guardados locales quedan fuera de esta versión a propósito.** La
  promesa actual es «no se guarda nada» y el diseño pide validarlos antes
  con personas reales (teléfono compartido, qué se guarda, cómo se borra).
  Hasta entonces: sin dependencias, sin red propia, sin analítica y sin
  almacenamiento persistente, igual que en la 0.3.0.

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
