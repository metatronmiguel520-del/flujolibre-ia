# Biblioteca de plantillas revisadas

Esta carpeta reúne plantillas de texto en español para preparar instrucciones claras desde el móvil. Cada plantilla se revisa y se edita antes de pegarla en el asistente de IA que elijas.

FlujoLibre IA no ejecuta modelos de IA. Ninguna plantilla de esta biblioteca ejecuta IA por sí misma ni garantiza viralidad, ingresos ni ningún otro resultado. Son textos de ayuda: el resultado depende de lo que pidas, de las fuentes que aportes y de tu propia revisión.

## Plantillas iniciales

- [Guion educativo](guion-educativo.md): prepara el guion de una explicación breve para aprender un tema.
- [Resumen de investigación](resumen-investigacion.md): resume fuentes aportadas separando hechos, opiniones y dudas.
- [Plan de estudio](plan-de-estudio.md): organiza sesiones de aprendizaje cortas según el tiempo disponible.
- [Automatización segura con permisos mínimos](automatizacion-segura.md): diseña un flujo paso a paso con revisión humana y solo los permisos necesarios.

## Formato de cada plantilla

Todas las plantillas siguen el mismo formato simple, en este orden:

| Sección | Qué debe contener |
|---|---|
| Objetivo | Qué se quiere conseguir con la instrucción, en una o dos frases. |
| Audiencia | Para quién es útil y en qué situación se usará, pensado para quien usa el móvil como dispositivo principal. |
| Entradas necesarias | Lista de datos o textos que la persona debe preparar antes de pedir el resultado. |
| Restricciones | Límites que se deben repetir en la instrucción: verificar hechos, respetar los derechos de autor y no compartir datos privados, además de los límites propios de cada tema. |
| Formato de salida | Estructura y presentación del resultado esperado, fácil de leer en una pantalla móvil. |
| Ejemplo de entrada | Un ejemplo breve e inventado de cómo rellenar las entradas, sin datos reales de ninguna persona. |
| Resumen de la salida esperada | Descripción breve de cómo debería verse el resultado, sin presentarlo como un hecho ya ocurrido. |

Si añades el ejemplo a los presets de `app.js`, debe encajar con un tipo de tarea existente: Contenido (`content`), Investigación (`research`), Automatización (`automation`) o Aprendizaje (`learning`). Cada plantilla declara el tipo sugerido para que esa conexión sea revisable.

## Cómo usar una plantilla

1. Abre la plantilla que necesites y copia las secciones que te sirvan.
2. Rellena las entradas necesarias con tu caso. Si algo no lo sabes, deja un marcador como `[completar]` en lugar de inventarlo.
3. Reduce o elimina cualquier dato privado antes de pegarla en otro servicio.
4. Pega la instrucción en el asistente que elijas y revisa el resultado con calma.

## Recordatorios comunes

Estas tres reglas aparecen también en las restricciones de cada plantilla:

- **Verificar hechos**: fechas, nombres, cifras y afirmaciones importantes deben comprobarse en fuentes fiables. Si algo no se puede verificar, debe señalarse como duda, no presentarse como seguro.
- **Derechos de autor**: escribe textos originales o pide resúmenes y paráfrasis. No copies fragmentos extensos de libros, artículos, cursos o publicaciones de otras personas.
- **Datos privados**: no compartas contraseñas, tokens, documentos de identidad, datos bancarios ni información de otras personas. Usa ejemplos inventados o elimina los datos antes de pegar nada.

## Cómo proponer una plantilla nueva mediante pull request

Proponer una sola plantilla es una buena primera contribución. Sigue estos pasos:

1. Copia [PLANTILLA.md](PLANTILLA.md) con un nombre corto en minúsculas y guiones, por ejemplo `resumen-examen.md`, y guárdalo en esta carpeta `plantillas/`.
2. Rellena todas las secciones del formato en español claro. En Restricciones, incluye siempre el recordatorio de verificar hechos, respetar los derechos de autor y no compartir datos privados.
3. Escribe el ejemplo de entrada con un caso inventado y editable. No incluyas datos reales, ni inventes fechas, enlaces, precios, personas ni resultados.
4. Comprueba que la plantilla no afirma ejecutar IA ni garantiza viralidad, ingresos o resultados.
5. Si tu ejemplo también debería aparecer como preset en `app.js`, sigue además la sección de plantillas de [CONTRIBUTING.md](../CONTRIBUTING.md) y añade pruebas en `tests/prompt-builder.test.cjs`.
6. Ejecuta `npm test` y confirma que pasa.
7. Abre un solo pull request por plantilla explicando el problema que resuelve, para quién sería útil, qué secciones incluye y cómo la probaste.
