'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');

function luminance(hex) {
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrast(hexA, hexB) {
  const [hi, lo] = [luminance(hexA), luminance(hexB)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}

test('el viewport no bloquea el zoom del navegador', () => {
  assert.match(html, /name="viewport" content="[^"]*width=device-width/);
  assert.doesNotMatch(html, /maximum-scale|user-scalable\s*=\s*no/i);
});

test('cada campo tiene etiqueta y las ayudas enlazadas existen', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const fields = ['mode', 'format', 'tone', 'detail', 'goal', 'context', 'restrictions', 'output'];

  for (const field of fields) {
    assert.match(html, new RegExp(`<label for="${field}">`), `${field} debe tener etiqueta asociada`);
    const describedBy = html.match(new RegExp(`id="${field}"[^>]*aria-describedby="([^"]+)"`));
    assert.ok(describedBy, `${field} debe enlazar su ayuda con aria-describedby`);
    for (const helpId of describedBy[1].split(/\s+/)) {
      assert.ok(ids.has(helpId), `${field}: no existe el elemento ${helpId} referenciado`);
    }
  }
});

test('el objetivo se anuncia como obligatorio para lectores de pantalla', () => {
  assert.match(html, /id="goal"[^>]*\brequired\b[^>]*aria-required="true"/);
});

test('controles principales de al menos 48 px para uso con una mano', () => {
  const buttonRule = html.match(/\n    button \{([^}]+)\}/);
  assert.ok(buttonRule && /min-height:\s*3rem/.test(buttonRule[1]), 'los botones deben medir al menos 3rem de alto');
  assert.match(html, /select, textarea \{[^}]*min-height:\s*3rem/s);
});

test('las acciones principales ocupan todo el ancho en pantallas pequeñas', () => {
  assert.match(html, /@media \(max-width: 26rem\) \{[\s\S]*?\.actions button \{ flex-basis: 100%; \}/);
});

test('el foco visible usa un color oscuro con contraste suficiente sobre blanco', () => {
  const focusDark = html.match(/--focus-dark:\s*(#[0-9a-f]{6})/i);
  assert.ok(focusDark, 'debe definirse --focus-dark');
  assert.ok(contrast(focusDark[1], '#ffffff') >= 3, `--focus-dark debe tener contraste >= 3:1 sobre blanco (tiene ${contrast(focusDark[1], '#ffffff').toFixed(2)})`);
  assert.match(html, /:focus-visible \{[^}]*outline:[^}]*var\(--focus-dark\)/s);
});

test('éxito y error se anuncian con regiones en vivo atómicas', () => {
  assert.match(html, /id="status"[^>]*aria-live="polite"[^>]*aria-atomic="true"/);
  assert.match(html, /id="form-error"[^>]*role="alert"[^>]*aria-atomic="true"/);
});

test('los mensajes repetidos se reanuncian vaciando la región antes de reescribirla', () => {
  assert.match(appJs, /el\.textContent = '';/);
  assert.match(appJs, /window\.setTimeout/);
});

test('al cargar un ejemplo solo se anuncia un mensaje de estado', () => {
  assert.match(appJs, /announceStatus: false/);
  assert.match(appJs, /options\.announceStatus !== false/);
});

test('los textos largos no desbordan: overflow-wrap en textos y acciones', () => {
  assert.match(html, /overflow-wrap:\s*break-word/);
});

test('la plantilla de errores recoge zoom o lector de pantalla junto a dispositivo y navegador', () => {
  const template = fs.readFileSync(path.join(root, '.github', 'ISSUE_TEMPLATE', 'bug_report.yml'), 'utf8');
  assert.match(template, /id: dispositivo/);
  assert.match(template, /id: navegador/);
  assert.match(template, /id: accesibilidad/);
  assert.match(template, /id: pasos/);
});
