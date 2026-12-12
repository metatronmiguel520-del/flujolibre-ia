# Automatización segura con permisos mínimos

> Plantilla de texto para revisar y editar. No ejecuta modelos de IA y no garantiza viralidad, ingresos ni resultados. Revisa siempre el texto final antes de usarlo.

Tipo de tarea sugerido: Automatización (`automation`)

## Objetivo

Diseñar un flujo sencillo y seguro para una tarea repetitiva, indicando qué permisos necesita cada paso y dónde debe revisar una persona antes de que algo se envíe o se modifique.

## Audiencia

Pequeños negocios, grupos comunitarios y personas hispanohablantes sin equipo técnico, que usan el móvil como dispositivo principal y hoy hacen la tarea a mano.

## Entradas necesarias

- Tarea repetitiva que se quiere ordenar y con qué frecuencia ocurre.
- Disparador: qué hecho da inicio al proceso (por ejemplo, una fecha que se acerca o un mensaje recibido).
- Datos que se manejan, descritos por tipo y sin datos reales (por ejemplo, `nombre`, `fecha de cita`, nunca los valores).
- Herramientas que la persona ya usa y puede pagar, si aplica.
- Quién revisa y aprueba cada paso importante, y cómo se detiene el proceso si algo sale mal.

## Restricciones

- Verificar hechos: comprueba límites, precios y condiciones de cada herramienta en su documentación antes de adoptarla. Si algo no consta, marcarlo como `[verificar]` y no afirmarlo.
- Respetar los derechos de autor: usa plantillas, mensajes e imágenes originales o con permiso. No copies textos comerciales, listas o diseños de otras personas o negocios.
- No compartir datos privados: no pegues contraseñas, tokens, claves, documentos ni datos reales de clientes o de otras personas. En el ejemplo se usan etiquetas inventadas como `Cliente A`.
- Permisos mínimos: pedir solo el acceso necesario para cada paso, nada más. Nada de acceso total a contactos, archivos o cuentas si no hace falta para esa tarea concreta.
- Revisión humana: ninguna acción visible para terceros (enviar, publicar, cobrar o borrar) debe hacerse sin que una persona la revise y apruebe antes.
- Debe existir una prueba previa con datos inventados y una forma simple de detener o revertir el flujo.

## Formato de salida

Propuesta paso a paso, fácil de leer en el móvil:

1. Resumen de la tarea y del resultado que se busca.
2. Entradas y salidas del flujo, descritas por tipo de dato, sin valores reales.
3. Pasos numerados en orden, con herramienta posible para cada paso.
4. Por cada paso: permiso mínimo necesario y quién lo revisa.
5. Prueba piloto con datos inventados y cómo detener o revertir el flujo.
6. Riesgos principales y decisiones que quedan pendientes de `[verificar]`.

## Ejemplo de entrada

```text
Objetivo: ordenar los recordatorios de citas de un taller barrial, usando mensajes que una persona revisa y aprueba antes de enviar.
Contexto: negocio pequeño sin equipo técnico. Hoy las citas se anotan en una libreta y en el móvil. Los datos se describen por tipo: nombre, fecha y hora. Sin datos reales en el ejemplo.
Restricciones: permisos mínimos, revisión humana antes de enviar cualquier mensaje, prueba previa con datos inventados como Cliente A, y una forma simple de detener los avisos.
```

## Resumen de la salida esperada

Se espera un flujo numerado con entradas y salidas descritas por tipo, permisos mínimos por paso, puntos claros de revisión humana antes de enviar, una prueba piloto con datos inventados y una forma de detener el proceso. Esta plantilla solo diseña el flujo: no lo ejecuta ni lo pone en marcha.
