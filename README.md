# FlujoLibre IA

Generador local y gratuito de instrucciones para asistentes de IA, centrado en usuarios hispanohablantes con acceso móvil.

**Versión actual: 0.4.0**

FlujoLibre IA no ejecuta modelos de IA ni se conecta a ningún proveedor. Escribes tu idea en una frase y te prepara un texto claro y corto —o completo, por secciones, si lo prefieres— para revisarlo y pegarlo en el asistente de IA que tú elijas.

## Para quién es

- Personas que usan el móvil como dispositivo principal.
- Quienes escriben en español y quieren pedir ayuda a una IA sin empezar desde una página en blanco.
- Docentes, pequeños negocios, grupos comunitarios y personas que preparan contenido, investigación, automatizaciones sencillas o materiales de aprendizaje.

## Cómo probarlo

### Abrirlo en tu dispositivo

1. Descarga este repositorio o, como mínimo, `index.html` y `app.js` en la misma carpeta.
2. Abre `index.html` en un navegador moderno.
3. Escribe tu idea en una frase en «¿Qué quieres conseguir?». Es lo único obligatorio. Si no sabes por dónde empezar, toca un ejemplo o usa una plantilla preparada (sustituye los textos entre corchetes por tus datos).
4. Si quieres, abre **Añadir detalles (opcional)** para dar contexto, decir qué debe evitar o cambiar el tipo de tarea, el formato, el tono o el tamaño del texto.
5. Pulsa **Preparar mi texto** (la vista se desplaza al resultado). El resultado es editable: revísalo, quita cualquier dato privado y cópialo, compártelo o guárdalo como archivo.

### Demo en línea

Puedes probarla sin descargar nada en la [demo pública de FlujoLibre IA](https://metatronmiguel520-del.github.io/flujolibre-ia/), publicada con GitHub Pages.

## Ejemplo breve

Si escribes «avisar de la reunión del sábado» y pulsas **Preparar mi texto**, obtienes un párrafo corto listo para pegar que pide un aviso breve y amable, deja un hueco entre corchetes para la hora y el lugar, y pide que no se inventen datos. Si prefieres la estructura por secciones de antes, elige **Completo** en «Tamaño del texto preparado» dentro de los detalles opcionales.

También puedes empezar desde un ejemplo o una plantilla: el único campo obligatorio es tu idea. Si dejas vacíos el contexto o las restricciones, FlujoLibre IA usa protecciones por defecto prudentes, como pedir que no se inventen datos y que te pregunte si falta algo importante.

## Novedades de la 0.4.0

- **Objetivo primero:** cabecera que explica el beneficio con un ejemplo antes/después, tu idea como primera acción y los ajustes plegados en «Añadir detalles (opcional)».
- **Texto corto por defecto:** un solo párrafo listo para pegar, con una línea de calidad según el tipo de tarea. La versión completa por secciones queda a un toque y se sugiere cuando tu texto es largo o usas una plantilla.
- **Resultado editable** con botones Copiar/Compartir pegados en pantallas pequeñas, «Guardar como archivo» como acción secundaria y «Empezar de nuevo» con confirmación.
- Ejemplos renombrados por beneficio y contadores de caracteres solo cerca del límite.
- **Corrección técnica (Fase 1):** aviso con la lista de marcadores
  `[..]` sin sustituir antes de copiar/compartir/guardar, formulario que no
  puede filtrar tu texto a la URL ni sin JavaScript, salto al objetivo al
  cargar una plantilla y aviso visible si el resultado quedó desactualizado
  tras editar. Tests 29/29, incluidos tests de flujo con DOM simulado
  (emulación; la prueba en Android real sigue pendiente).
- **Sin guardados locales en esta versión, a propósito:** la promesa sigue siendo «no se guarda nada». Guardar en el móvil solo se añadirá si se valida antes con personas reales, con activación explícita y borrado fácil.

## Plantillas revisadas

La carpeta [`plantillas/`](plantillas/README.md) reúne una biblioteca inicial de plantillas de texto revisables, pensadas para personas hispanohablantes que usan el móvil como dispositivo principal:

- [Guion educativo](plantillas/guion-educativo.md)
- [Resumen de investigación](plantillas/resumen-investigacion.md)
- [Plan de estudio](plantillas/plan-de-estudio.md)
- [Automatización segura con permisos mínimos](plantillas/automatizacion-segura.md)

Cada plantilla declara objetivo, audiencia, entradas necesarias, restricciones y formato de salida, e incluye un ejemplo de entrada y un resumen de la salida esperada. Todas recuerdan verificar hechos, respetar los derechos de autor y no compartir datos privados. Ninguna ejecuta IA ni garantiza viralidad, ingresos o resultados: son textos para editar y revisar antes de usarlos.

En esa misma carpeta está la guía breve para proponer una plantilla nueva mediante pull request, junto con una plantilla base para copiar.

## Biblioteca de plantillas (0.3.0)

La versión 0.3.0 añade una biblioteca inicial de seis plantillas revisadas para el móvil: guion educativo, resumen de investigación, plan de estudio, automatización segura, publicación para pequeño negocio y explicación paso a paso. Cada plantilla declara para quién es, qué datos necesitas y qué resultado esperar, y rellena el formulario con marcadores editables entre corchetes. Las restricciones de cada plantilla recuerdan verificar hechos, respetar derechos de autor y no incluir datos privados.

También incluye: desplazamiento al resultado al generar, botón **Compartir** cuando el navegador lo permite (con **Copiar** como alternativa), regeneración desde el formulario actual al copiar/compartir/descargar para no entregar texto desactualizado, aviso antes de sobrescribir texto ya escrito al cargar una plantilla o ejemplo, contraste reforzado de foco y bordes, y neutralización de encabezados Markdown en el texto del usuario para que no cree secciones falsas.

## Novedades de la versión 0.2.0

- Ejemplos precargados por tipo de tarea: contenido, investigación, automatización y aprendizaje.
- Selector de tono: neutro, cercano, profesional o directo.
- Selector de nivel de detalle: breve, equilibrado o detallado.
- Validación clara cuando falta el objetivo.
- Contadores de caracteres en los campos principales.
- Mejoras de accesibilidad móvil: etiquetas asociadas, foco visible y mensajes de estado con `aria-live`.
- Copia al portapapeles con alternativa manual si el navegador la bloquea.
- Descarga de la instrucción como archivo Markdown.
- Pruebas automatizadas de la lógica de generación con `node:test`.

Consulta [CHANGELOG.md](CHANGELOG.md) para el historial de versiones.

## Privacidad y límites

- La aplicación usa HTML, CSS y JavaScript sin bibliotecas ni dependencias externas.
- El código de la aplicación no realiza solicitudes de red.
- No hay cuentas, analítica, cookies propias ni almacenamiento persistente.
- El texto se procesa localmente en tu navegador.
- El servicio que aloje la página, si se publica en línea, puede registrar visitas según sus propias políticas.
- La función de copiar requiere compatibilidad del navegador y puede necesitar HTTPS; si falla, el texto queda seleccionado para copiarlo manualmente.
- FlujoLibre IA no garantiza que la respuesta de un asistente de IA sea correcta. Revisa siempre el resultado, especialmente si incluye datos, fechas, enlaces o recomendaciones importantes.
- No pegues contraseñas, documentos de identidad, datos bancarios ni información privada de otras personas en asistentes de IA.

## Estado del proyecto

Versión 0.4.0 publicada y en la demo. Es un prototipo funcional en evolución. Todavía no hay métricas de adopción, usuarios verificados ni contribuciones comunitarias verificadas que este proyecto pueda afirmar. No está afiliado a ningún proveedor de IA.

Las prioridades actuales son probar en Android, mejorar accesibilidad, ampliar la biblioteca inicial de plantillas revisadas, ampliar las pruebas automatizadas y recoger feedback real de primeras personas usuarias.

## Contribuir

Las contribuciones son bienvenidas: reportes de errores reproducibles, mejoras de accesibilidad, ejemplos útiles en español y correcciones de texto.

Lee [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir un issue o un pull request. No incluyas datos privados en reportes ni ejemplos.

## Desarrollo

La lógica pura de generación vive en `app.js` y puede probarse en Node sin navegador:

```bash
npm test
```

No hay dependencias que instalar para ejecutar las pruebas; solo se necesita una versión LTS reciente de Node.js.

## Licencia

MIT. Consulta el archivo `LICENSE` del repositorio.

## English summary

FlujoLibre IA is a Spanish-first, local prompt builder for mobile users. Version 0.4.0 is published and live in the demo: a goal-first screen with a benefit header, a short ready-to-paste text by default with the full sectioned version one tap away, and an editable result. Local saves are intentionally excluded from this version to keep the “nothing is stored” promise until validated with real users. Version 0.3.0 added an initial library of six reviewed Spanish templates, scroll-to-result, a Share button with Copy fallback, and several safety and accessibility fixes. Version 0.2.0 added task presets, tone and detail controls, clearer validation, character counters, mobile accessibility improvements, clipboard fallback, Markdown download, and automated tests. It runs in the browser without external dependencies, API keys, analytics, or persistent storage. It does not run an AI model. No adoption metrics or verified community contributions are claimed yet. Contributions and reproducible bug reports are welcome.
