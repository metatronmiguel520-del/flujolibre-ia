# Contribuir a FlujoLibre IA

Gracias por tu interés en mejorar FlujoLibre IA. El proyecto busca ser sencillo, útil en español, cómodo desde el móvil y respetuoso con la privacidad.

## Antes de empezar

- Revisa si ya existe un issue parecido.
- Para cambios grandes, abre primero un issue y explica el problema que quieres resolver.
- No incluyas datos privados, contraseñas, tokens, documentos de identidad ni información de otras personas en issues, ejemplos o capturas.

## Probar en local

No necesitas instalar dependencias para usar la aplicación:

1. Descarga o clona el repositorio.
2. Abre `index.html` en un navegador moderno, manteniendo `app.js` en la misma carpeta.
3. Prueba al menos un ejemplo precargado y un caso escrito por ti.
4. Comprueba que copiar y descargar Markdown funcionan, o que aparece la alternativa manual de copia.

Si tu navegador bloquea alguna función al abrir el archivo localmente, indícalo en el reporte junto con el navegador y el dispositivo usados.

## Ejecutar las pruebas

La lógica pura de `app.js` se prueba con el runner integrado de Node.js:

```bash
npm test
```

Requisitos:

- Node.js LTS reciente.
- Sin dependencias externas: no hace falta ejecutar `npm install` para las pruebas actuales.

Si cambias `buildPrompt`, las plantillas o los ejemplos precargados, actualiza o añade pruebas en `tests/prompt-builder.test.cjs`.

## Reportar errores

Usa la plantilla de error e incluye:

- Qué intentabas hacer.
- Pasos para reproducirlo.
- Qué esperabas y qué ocurrió.
- Navegador y versión, si la conoces.
- Dispositivo y sistema operativo, por ejemplo Android con Chrome.
- Si ocurre al abrir `index.html` localmente o desde una página publicada.

Sustituye cualquier texto personal por un ejemplo inventado y seguro.

## Proponer mejoras o plantillas

Las propuestas más útiles explican:

- El problema concreto que resuelven.
- Para quién serían útiles.
- Un ejemplo breve de objetivo, contexto y restricciones.
- Si la mejora debe funcionar sin conexión y sin cuentas.

Para nuevas plantillas o ejemplos precargados:

- Escribe en español claro y evita tecnicismos innecesarios.
- No inventes fechas, enlaces, precios, usuarios ni resultados.
- Incluye restricciones prudentes cuando el tema pueda producir datos falsos.
- Mantén los ejemplos editables y genéricos; no uses casos reales con datos privados.
- Añade el ejemplo a `presets` en `app.js` solo si encaja con un tipo de tarea existente o si el issue propone también ese tipo nuevo.

### Biblioteca de plantillas revisadas

La carpeta `plantillas/` contiene la biblioteca inicial de plantillas revisables. Su [README](plantillas/README.md) define el formato común (objetivo, audiencia, entradas necesarias, restricciones, formato de salida, ejemplo de entrada y resumen de la salida esperada) y la guía breve para proponer una plantilla nueva mediante pull request.

Para proponer una plantilla de la biblioteca:

- Copia `plantillas/PLANTILLA.md`, rellena todas las secciones y abre un solo pull request por plantilla. Proponer una plantilla individual es una buena primera contribución.
- Incluye el recordatorio de verificar hechos, respetar los derechos de autor y no compartir datos privados en las restricciones.
- No afirmes que la plantilla ejecuta IA ni que garantiza viralidad, ingresos o resultados.
- Ejecuta `npm test` antes de abrir el pull request.

Para proponer una plantilla de la biblioteca (`libraryTemplates` en `app.js`), incluye:

- `id` único en minúsculas con guiones, `title` y `description` breves.
- `audience`: para quién es la plantilla.
- `inputs`: lista de datos que la persona debe aportar.
- `expectedOutput`: resumen de la salida esperada.
- `mode`, `goal`, `context`, `restrictions`, `format`, `tone` y `detail` válidos, con marcadores editables entre corchetes en el objetivo.
- Restricciones que recuerden verificar hechos, respetar derechos de autor y no incluir datos privados.
- Sin promesas de viralidad, ingresos o resultados, y sin afirmar que la herramienta ejecuta IA.
- Pruebas actualizadas: `npm test` debe seguir pasando.

## Estilo del proyecto

- Sin dependencias externas salvo que exista una razón muy clara y se discuta antes.
- JavaScript clásico en `app.js`, compatible con abrir `index.html` directamente y con GitHub Pages.
- Sin solicitudes de red, analítica, cuentas ni almacenamiento persistente en la aplicación.
- HTML semántico, etiquetas asociadas a los campos y foco visible.
- Textos en español claro; el resumen en inglés del README debe mantenerse honesto y breve.
- Cambios pequeños y revisables siempre que sea posible.

## Pull requests

En tu pull request:

- Explica qué cambia y por qué.
- Indica cómo lo probaste.
- Confirma que ejecutaste `npm test` o explica por qué no pudiste.
- Señala cualquier impacto en privacidad, accesibilidad o uso móvil.
- Actualiza `CHANGELOG.md` si el cambio es visible para las personas usuarias.

Gracias por ayudar a que más personas puedan usar la IA con instrucciones claras y seguras.
