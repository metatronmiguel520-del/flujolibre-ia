# Accesibilidad y uso con una mano en Android

Esta guía sirve para probar el flujo completo de FlujoLibre IA en Android con pantalla pequeña y para registrar cualquier problema sin incluir datos privados.

## Flujo completo para probar

1. Abre la aplicación en Android con pantalla pequeña (por ejemplo, unos 360 px de ancho) o en una ventana del navegador con ese ancho.
2. Pulsa el botón de un ejemplo precargado.
3. Completa o edita objetivo, contexto y restricciones.
4. Elige tono y nivel de detalle, y también tipo de tarea y formato de entrega.
5. Pulsa **Generar instrucción** y lee el resultado.
6. Pulsa **Copiar** y comprueba que el texto se copia, o que queda seleccionado para copiarlo manualmente.
7. Pulsa **Descargar Markdown** y comprueba que se descarga un archivo `.md`.

Repite el flujo probando también estos casos:

- Generar sin objetivo: debe aparecer un error claro y el foco debe ir al campo de objetivo.
- Zoom del navegador del 200 % y del 400 %.
- Textos largos en español en objetivo, contexto y restricciones.
- Lector de pantalla de Android (TalkBack), si está disponible: éxito y error deben anunciarse sin necesidad de buscar el mensaje en la página.
- Todo el flujo con una sola mano, sin pulsar botones pequeños ni precisos.

## Qué revisar

- Etiquetas y ayudas comprensibles en cada campo, incluidos los desplegables de tipo de tarea, formato, tono y nivel de detalle.
- Tamaño y separación de los botones principales: al menos 48 px de alto y ancho completo en pantallas pequeñas para las acciones principales.
- Foco visible con contraste suficiente al navegar con teclado, interruptor o lector de pantalla.
- Mensajes de éxito y de error en regiones `aria-live`: el estado usa `role="status"` y el error usa `role="alert"`.
- Diseño que no se rompe con zoom ni con textos largos: el contenido se reorganiza en una columna y las palabras largas se parten en lugar de desbordar.

## Registrar un problema encontrado

Usa la plantilla de error del repositorio e incluye siempre estos datos, sin información privada:

- Dispositivo y sistema operativo (por ejemplo, teléfono Android).
- Navegador y versión, si se conoce.
- Si abriste `index.html` en local o desde una página publicada.
- Zoom usado, tamaño de pantalla aproximado y si usaste TalkBack.
- Pasos para reproducirlo, en orden.
- Qué esperabas que ocurriera y qué ocurrió en su lugar.
- Capturas solo si no muestran datos privados; sustituye cualquier texto personal por un ejemplo inventado.

## Registro de la revisión del código

La siguiente tabla resume una revisión del código (`index.html` y `app.js`) y de las pruebas automatizadas. No sustituye a la prueba en un dispositivo Android real: ese paso queda indicado como pendiente.

| Problema encontrado | Pasos para reproducirlo | Corrección |
| --- | --- | --- |
| Los botones medían 44 px de alto y las acciones principales podían quedar en botones estrechos en pantalla pequeña | Abrir la página en una ventana de unos 360 px y observar **Copiar** y **Descargar Markdown** | Botones y desplegables de 48 px; acciones principales a ancho completo por debajo de 26 rem |
| Los desplegables no tenían texto de ayuda | Escuchar con un lector de pantalla los campos de tono o nivel de detalle: solo se anunciaba la etiqueta | Ayuda breve en cada desplegable, enlazada con `aria-describedby` |
| El foco visible era amarillo claro sobre fondo blanco, con contraste insuficiente (1,82:1) | Navegar con teclado hasta cualquier botón o campo | Doble anillo de foco con ámbar oscuro (5,54:1 sobre blanco) y halo amarillo |
| Al cargar un ejemplo se escribían dos mensajes de estado en el mismo instante, por lo que el lector de pantalla podía no anunciar ninguno | Pulsar un ejemplo con TalkBack activo | Un solo anuncio al cargar el ejemplo; los mensajes repetidos se vacían y se vuelven a escribir para que se anuncien de nuevo |
| El texto de ejemplo (placeholder) dependía del color del navegador | Inspeccionar cualquier campo vacío en un navegador con placeholder claro | Color de placeholder fijo con contraste suficiente |
| Sin prueba registrada en dispositivo Android real con TalkBack | No aplicable: no se dispone de un dispositivo físico en esta revisión | Pendiente: completar el flujo descrito arriba en un Android real y registrar el resultado con dispositivo, navegador y pasos, sin datos privados |

Criterios de aceptación y su estado tras esta revisión:

- [x] Controles principales de al menos 48 px y acciones a ancho completo en pantalla pequeña, pensados para uso con una mano.
- [x] Éxito y error anunciados con regiones `aria-live` (`role="status"` y `role="alert"`), incluidos los mensajes repetidos y la carga de ejemplos.
- [x] Sin `maximum-scale` en la etiqueta viewport, con reorganización en una columna, `overflow-wrap` para textos largos y botones que crecen a ancho completo con zoom.
- [x] Plantilla y esta guía piden dispositivo, navegador, zoom o lector de pantalla y pasos para reproducir cada problema, sin datos privados.
- [ ] Prueba manual pendiente en un dispositivo Android real con Chrome y TalkBack: debe registrarse con el formato de esta guía antes de dar el criterio por verificado en campo.
