'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { templates, buildPrompt, presets } = require('../app.js');

test('buildPrompt devuelve texto vacío si falta el objetivo', () => {
  assert.equal(buildPrompt({ goal: '' }), '');
  assert.equal(buildPrompt({ goal: '   ' }), '');
  assert.equal(buildPrompt({}), '');
  assert.equal(buildPrompt(), '');
});

test('buildPrompt usa valores por defecto para contexto y restricciones', () => {
  const prompt = buildPrompt({
    mode: 'content',
    goal: 'Escribir un aviso breve para una reunión comunitaria.'
  });

  assert.match(prompt, /## Objetivo\nEscribir un aviso breve/);
  assert.match(prompt, /## Contexto\nSin contexto adicional\./);
  assert.match(prompt, /## Restricciones\nNo inventes datos; señala cualquier información importante que falte\./);
});

test('buildPrompt incluye el tono y el nivel de detalle elegidos', () => {
  const prompt = buildPrompt({
    mode: 'learning',
    goal: 'Explicar qué es una copia de seguridad.',
    context: 'La persona aprende desde el móvil.',
    restrictions: 'Evita tecnicismos.',
    format: 'steps',
    tone: 'cercano',
    detail: 'detallado'
  });

  assert.match(prompt, /- Tono: Cercano\./);
  assert.match(prompt, /tono cercano y amable/);
  assert.match(prompt, /- Nivel de detalle: Detallado\./);
  assert.match(prompt, /Explica con detalle/);
  assert.match(prompt, /Pasos numerados en orden de ejecución\./);
});

test('buildPrompt respeta contexto y restricciones escritos por la persona usuaria', () => {
  const prompt = buildPrompt({
    mode: 'research',
    goal: 'Comparar opciones de copias de seguridad.',
    context: 'Conexión limitada y teléfono Android.',
    restrictions: 'No recomiendes servicios sin justificarlo.',
    tone: 'profesional',
    detail: 'breve'
  });

  assert.match(prompt, /Conexión limitada y teléfono Android\./);
  assert.match(prompt, /No recomiendes servicios sin justificarlo\./);
  assert.match(prompt, /- Tono: Profesional\./);
  assert.match(prompt, /- Nivel de detalle: Breve\./);
});

test('cada preset tiene campos completos y valores válidos', () => {
  assert.ok(Array.isArray(presets));
  assert.ok(presets.length >= 4);

  const requiredFields = [
    'id',
    'title',
    'mode',
    'goal',
    'context',
    'restrictions',
    'format',
    'tone',
    'detail'
  ];

  for (const preset of presets) {
    for (const field of requiredFields) {
      assert.equal(typeof preset[field], 'string', `${preset.id || 'preset'}: ${field} debe ser texto`);
      assert.notEqual(preset[field].trim(), '', `${preset.id}: ${field} no debe estar vacío`);
    }

    assert.ok(templates.modes[preset.mode], `${preset.id}: modo válido`);
    assert.ok(templates.formats[preset.format], `${preset.id}: formato válido`);
    assert.ok(templates.tones[preset.tone], `${preset.id}: tono válido`);
    assert.ok(templates.details[preset.detail], `${preset.id}: detalle válido`);
    assert.notEqual(buildPrompt(preset), '', `${preset.id}: debe generar una instrucción`);
  }
});

test('hay al menos un preset por tipo de tarea', () => {
  const modes = new Set(presets.map((preset) => preset.mode));

  for (const mode of Object.keys(templates.modes)) {
    assert.ok(modes.has(mode), `falta un preset para ${mode}`);
  }
});
