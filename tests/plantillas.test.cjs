'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { templates } = require('../app.js');

const rootDir = path.join(__dirname, '..');
const plantillasDir = path.join(rootDir, 'plantillas');

const requiredSections = [
  'Objetivo',
  'Audiencia',
  'Entradas necesarias',
  'Restricciones',
  'Formato de salida',
  'Ejemplo de entrada',
  'Resumen de la salida esperada'
];

const expectedTemplates = [
  { file: 'guion-educativo.md', mode: 'content' },
  { file: 'resumen-investigacion.md', mode: 'research' },
  { file: 'plan-de-estudio.md', mode: 'learning' },
  { file: 'automatizacion-segura.md', mode: 'automation' }
];

const commonReminders = [
  'verificar hechos',
  'derechos de autor',
  'datos privados'
];

function readPlantilla(file) {
  return fs.readFileSync(path.join(plantillasDir, file), 'utf8');
}

function sectionBody(content, section, nextSection) {
  const start = content.indexOf('## ' + section);
  assert.notEqual(start, -1, 'falta la sección ' + section);
  const bodyStart = content.indexOf('\n', start) + 1;
  const end = nextSection
    ? content.indexOf('## ' + nextSection, bodyStart)
    : content.length;
  assert.notEqual(end, -1, 'falta la sección siguiente a ' + section);
  return content.slice(bodyStart, end).trim();
}

function assertNoPositiveGuaranteeClaim(content, file) {
  for (const line of content.split('\n')) {
    const guarantee = /(garantiza|promete|asegura)[^.]{0,60}(viralidad|ingresos|resultados)/i.test(line);
    const negatedGuarantee = /\bno\s+(garantiza|promete|asegura)\b/i.test(line);
    assert.ok(!(guarantee && !negatedGuarantee), file + ': afirmación positiva de garantía en: ' + line.trim());

    const executesAi = /ejecuta(n)?\s+(modelos\s+de\s+)?IA\b/i.test(line);
    const negatedExecutesAi = /\bno\s+ejecuta/i.test(line);
    assert.ok(!(executesAi && !negatedExecutesAi), file + ': afirmación de ejecutar IA en: ' + line.trim());
  }
}

test('la biblioteca inicial incluye las cuatro plantillas propuestas', () => {
  for (const expected of expectedTemplates) {
    assert.ok(
      fs.existsSync(path.join(plantillasDir, expected.file)),
      'falta la plantilla ' + expected.file
    );
    assert.ok(templates.modes[expected.mode], expected.file + ': modo válido en app.js');
  }
});

test('cada plantilla declara objetivo, audiencia, entradas, restricciones y formato de salida', () => {
  for (const expected of expectedTemplates) {
    const content = readPlantilla(expected.file);

    // Las secciones obligatorias deben aparecer en el orden del formato definido.
    let lastIndex = -1;
    for (const section of requiredSections) {
      const index = content.indexOf('## ' + section);
      assert.ok(index > lastIndex, expected.file + ': la sección ' + section + ' falta o está fuera de orden');
      lastIndex = index;
    }

    // Cada sección debe tener contenido propio, no solo el encabezado.
    requiredSections.forEach((section, position) => {
      const nextSection = requiredSections[position + 1] || null;
      const body = sectionBody(content, section, nextSection);
      assert.notEqual(body, '', expected.file + ': la sección ' + section + ' está vacía');
    });

    // El tipo de tarea sugerido debe coincidir con un modo válido de app.js.
    assert.ok(
      content.includes('`' + expected.mode + '`)'),
      expected.file + ': debe declarar el tipo de tarea ' + expected.mode
    );
  }
});

test('cada plantilla recuerda verificar hechos, derechos de autor y datos privados', () => {
  for (const expected of expectedTemplates) {
    const content = readPlantilla(expected.file);
    const restrictions = sectionBody(content, 'Restricciones', 'Formato de salida').toLowerCase();

    for (const reminder of commonReminders) {
      assert.ok(
        restrictions.includes(reminder),
        expected.file + ': las restricciones deben mencionar "' + reminder + '"'
      );
    }
  }
});

test('ninguna plantilla afirma ejecutar IA ni garantizar viralidad, ingresos o resultados', () => {
  for (const expected of expectedTemplates) {
    assertNoPositiveGuaranteeClaim(readPlantilla(expected.file), expected.file);
  }
  assertNoPositiveGuaranteeClaim(readPlantilla('PLANTILLA.md'), 'PLANTILLA.md');
});

test('hay una plantilla base y una guía breve para proponer plantillas por pull request', () => {
  const base = readPlantilla('PLANTILLA.md');
  for (const section of requiredSections) {
    assert.ok(base.includes('## ' + section), 'PLANTILLA.md: falta la sección ' + section);
  }

  const index = readPlantilla('README.md');
  assert.match(index, /## Formato de cada plantilla/);
  assert.match(index, /## Cómo proponer una plantilla nueva mediante pull request/);
  assert.match(index, /PLANTILLA\.md/);
  assert.match(index, /npm test/);
  for (const expected of expectedTemplates) {
    assert.ok(index.includes(expected.file), 'README.md: falta el enlace a ' + expected.file);
  }

  const contributing = fs.readFileSync(path.join(rootDir, 'CONTRIBUTING.md'), 'utf8');
  assert.match(contributing, /plantillas\/README\.md|plantillas\/PLANTILLA\.md/);
});
