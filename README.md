# FlujoLibre IA

Generador local y gratuito de instrucciones para asistentes de IA, centrado en usuarios hispanohablantes con acceso móvil.

**Versión actual: 0.2.0**

FlujoLibre IA no ejecuta modelos de IA ni se conecta a ningún proveedor. Te ayuda a convertir una idea suelta en una instrucción clara —con objetivo, contexto, restricciones, tono, nivel de detalle y formato de entrega— para revisarla y pegarla en el asistente de IA que tú elijas.

## Para quién es

- Personas que usan el móvil como dispositivo principal.
- Quienes escriben en español y quieren pedir ayuda a una IA sin empezar desde una página en blanco.
- Docentes, pequeños negocios, grupos comunitarios y personas que preparan contenido, investigación, automatizaciones sencillas o materiales de aprendizaje.

## Cómo probarlo

### Abrirlo en tu dispositivo

1. Descarga este repositorio o, como mínimo, `index.html` y `app.js` en la misma carpeta.
2. Abre `index.html` en un navegador moderno.
3. Elige un ejemplo precargado o escribe tu propio objetivo.
4. Ajusta contexto, restricciones, formato, tono y nivel de detalle.
5. Pulsa **Generar instrucción**, revisa el texto y cópialo o descárgalo como Markdown.

### GitHub Pages

Cuando GitHub Pages esté activado para este repositorio, la misma aplicación podrá abrirse desde la URL pública del proyecto sin descargar archivos. Esta versión está preparada para ello, pero este README no afirma que la demo ya esté en línea.

## Ejemplo breve

Si eliges el ejemplo **Aprender un concepto**, el formulario se rellena con un objetivo sobre copias de seguridad, un contexto pensado para aprender desde el móvil y restricciones para evitar tecnicismos. Al generar, obtienes una instrucción estructurada con secciones de objetivo, contexto, restricciones, tono y detalle, y formato de entrega.

También puedes empezar desde cero: el único campo obligatorio es el objetivo. Si dejas vacío el contexto o las restricciones, FlujoLibre IA usa textos por defecto prudentes, como pedir que no se inventen datos.

## Novedades de la versión 0.2.0

- Ejemplos precargados por tipo de tarea: contenido, investigación, automatización y aprendizaje.
- Selector de tono: neutro, cercano, profesional o directo.
- Selector de nivel de detalle: breve, equilibrado o detallado.
- Validación clara cuando falta el objetivo.
- Contadores de caracteres en los campos principales.
- Mejoras de accesibilidad móvil: etiquetas y ayudas en todos los campos, controles de 48 px pensados para una mano, foco visible de alto contraste y mensajes de estado con `aria-live`.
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

Versión 0.2.0. Es un prototipo funcional en evolución. Todavía no hay métricas de adopción, usuarios verificados ni contribuciones comunitarias verificadas que este proyecto pueda afirmar. No está afiliado a ningún proveedor de IA.

Las prioridades actuales son probar en Android, mejorar accesibilidad, incorporar plantillas revisadas por la comunidad y ampliar las pruebas automatizadas.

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

FlujoLibre IA is a Spanish-first, local prompt builder for mobile users. Version 0.2.0 adds task presets, tone and detail controls, clearer validation, character counters, mobile accessibility improvements, clipboard fallback, Markdown download, and automated tests for the prompt-building logic. It runs in the browser without external dependencies, API keys, analytics, or persistent storage. It does not run an AI model. No adoption metrics or verified community contributions are claimed yet. Contributions and reproducible bug reports are welcome.
