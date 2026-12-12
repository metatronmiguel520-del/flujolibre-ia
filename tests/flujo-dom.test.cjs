'use strict';

/*
 * Tests de flujo con DOM SIMULADO (emulación en Node, sin dependencias).
 * Esto NO es una prueba en Android real ni en un navegador real: ejecuta
 * init() y los manejadores de app.js contra un stub mínimo de
 * document/window/navigator para detectar ids rotos y regresiones del
 * recorrido escribir idea → generar → editar idea → copiar.
 * La comprobación en Android real sigue pendiente (issue #2).
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');

function makeElement(id) {
  return {
    id: id || '',
    value: '',
    textContent: '',
    className: '',
    type: '',
    hidden: false,
    checked: false,
    open: false,
    maxLength: -1,
    rows: 0,
    children: [],
    listeners: {},
    focused: false,
    scrolled: false,
    attributes: {},
    addEventListener(type, fn) {
      (this.listeners[type] = this.listeners[type] || []).push(fn);
    },
    dispatch(type, event) {
      const evt = Object.assign({ target: this, preventDefault() { this.defaultPrevented = true; } }, event || {});
      (this.listeners[type] || []).forEach((fn) => fn(evt));
      return evt;
    },
    appendChild(child) {
      this.children.push(child);
      if (this.id === 'library-template' && !this.value) {
        this.value = child.value; // como un <select> real: primera opción
      }
      return child;
    },
    focus() { this.focused = true; },
    select() {},
    setSelectionRange() {},
    scrollIntoView() { this.scrolled = true; },
    setAttribute(name, value) { this.attributes[name] = value; },
    removeAttribute(name) { delete this.attributes[name]; },
    remove() {}
  };
}

function loadApp() {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  const elements = {};
  for (const id of ids) {
    elements[id] = makeElement(id);
  }
  // Valores por defecto tal como están en index.html
  elements.mode.value = 'content';
  elements.format.value = 'plain';
  elements.tone.value = 'cercano';
  elements['ask-if-missing'].checked = true;
  elements.goal.maxLength = 500;
  elements.context.maxLength = 1000;
  elements.restrictions.maxLength = 500;
  elements['placeholder-notice'].hidden = true;
  elements['stale-notice'].hidden = true;
  elements['suggest-complete'].hidden = true;

  const counters = {};
  for (const id of ['goal', 'context', 'restrictions']) {
    counters[id] = makeElement('');
    counters[id].hidden = true;
  }
  const radioCorto = makeElement('');
  radioCorto.value = 'corto';
  radioCorto.checked = true;
  const radioCompleto = makeElement('');
  radioCompleto.value = 'completo';

  const clipboard = { texts: [] };
  const confirmState = { answer: true, messages: [] };

  global.document = {
    readyState: 'complete',
    body: makeElement('body'),
    getElementById: (id) => elements[id] || null,
    createElement: () => makeElement(''),
    addEventListener() {},
    querySelector(selector) {
      if (selector === 'input[name="size"]:checked') {
        return radioCorto.checked ? radioCorto : radioCompleto;
      }
      if (selector === 'input[name="size"][value="corto"]') return radioCorto;
      if (selector === 'input[name="size"][value="completo"]') return radioCompleto;
      const counter = selector.match(/\[data-counter-for="([^"]+)"\]/);
      if (counter) return counters[counter[1]];
      return null;
    },
    querySelectorAll(selector) {
      if (selector === 'input[name="size"]') return [radioCorto, radioCompleto];
      return [];
    }
  };
  global.window = {
    confirm(message) {
      confirmState.messages.push(message);
      return confirmState.answer;
    },
    matchMedia: () => ({ matches: true }), // prefers-reduced-motion
    setTimeout: (fn) => setTimeout(fn, 0)
  };
  Object.defineProperty(global, 'navigator', {
    configurable: true,
    value: {
      clipboard: {
        writeText(text) {
          clipboard.texts.push(text);
          return Promise.resolve();
        }
      }
    }
  });

  delete require.cache[require.resolve('../app.js')];
  const api = require('../app.js');
  return { elements, clipboard, confirmState, api, radioCorto, radioCompleto };
}

const tick = () => new Promise((resolve) => setImmediate(resolve));

test('cada id usado por el JS y cada label for existen en el HTML', () => {
  const htmlIds = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  const usedIds = new Set([...appSource.matchAll(/byId\('([^']+)'\)/g)].map((m) => m[1]));
  assert.ok(usedIds.size > 10, 'el JS debe usar ids');
  for (const id of usedIds) {
    assert.ok(htmlIds.has(id), `byId('${id}') no existe en index.html`);
  }
  for (const match of html.matchAll(/<label for="([^"]+)"/g)) {
    assert.ok(htmlIds.has(match[1]), `label for="${match[1]}" sin campo`);
  }
});

test('privacidad sin JS: el formulario no puede enviar el texto a la URL', () => {
  assert.match(html, /<form id="prompt-form" method="dialog" autocomplete="off"/);
  assert.doesNotMatch(html, /<form[^>]*method="get"/i);
  assert.doesNotMatch(html, /<form[^>]*action=/i);
  assert.match(html, /form-action 'none'/, 'CSP como segunda barrera');
  // Sin atributo name, ni un GET accidental serializaría el texto.
  for (const id of ['goal', 'context', 'restrictions', 'mode', 'format', 'tone', 'library-template']) {
    const tag = html.match(new RegExp(`<(?:textarea|select) id="${id}"[^>]*>`));
    assert.ok(tag, `campo ${id} presente`);
    assert.doesNotMatch(tag[0], / name=/, `${id} sin name: no viaja en la URL`);
  }
  for (const id of ['goal', 'context', 'restrictions', 'output']) {
    const tag = html.match(new RegExp(`<textarea id="${id}"[^>]*>`));
    assert.match(tag[0], /autocomplete="off"/, `${id} con autocomplete off`);
  }
});

test('findPlaceholders detecta marcadores sin duplicados', () => {
  const { api } = loadApp();
  assert.deepEqual(api.findPlaceholders('sobre [tema] para [público] y [tema]'), ['[tema]', '[público]']);
  assert.deepEqual(api.findPlaceholders('sin marcadores'), []);
  assert.deepEqual(api.findPlaceholders(''), []);
  assert.deepEqual(api.findPlaceholders(), []);
});

test('recorrido emulado: escribir idea → generar → editar idea → copiar actualizado', async () => {
  const { elements, clipboard } = loadApp();

  elements.goal.value = 'avisar de la reunión del sábado';
  elements['prompt-form'].dispatch('submit');
  assert.match(elements.output.value, /avisar de la reunión del sábado/);
  assert.equal(elements['stale-notice'].hidden, true);

  // Editar la idea marca el resultado como desactualizado en el momento.
  elements.goal.value = 'avisar de la reunión del domingo';
  elements.goal.dispatch('input');
  assert.equal(elements['stale-notice'].hidden, false, 'aviso visible de desactualizado');

  // Copiar entrega el texto nuevo (no el viejo) y lo anuncia.
  elements['copy-button'].dispatch('click');
  await tick();
  assert.equal(clipboard.texts.length, 1);
  assert.match(clipboard.texts[0], /reunión del domingo/);
  assert.doesNotMatch(clipboard.texts[0], /reunión del sábado/);
  assert.match(elements.status.textContent, /Actualizamos tu texto/);
  assert.equal(elements['stale-notice'].hidden, true);
});

test('plantilla: vista y foco al objetivo, aviso de marcadores y confirmación al copiar', async () => {
  const { elements, clipboard, confirmState } = loadApp();

  elements['library-template'].value = 'guion-educativo';
  elements['library-apply'].dispatch('click');

  assert.match(elements.goal.value, /\[tema\]/);
  assert.equal(elements.goal.focused, true, 'foco en el objetivo');
  assert.equal(elements.goal.scrolled, true, 'vista desplazada al objetivo');
  assert.equal(elements['placeholder-notice'].hidden, false);
  assert.match(elements['placeholder-notice'].textContent, /\[tema\]/);
  assert.match(elements['placeholder-notice'].textContent, /\[público\]/);

  // Cancelar en el aviso: no se copia y el foco vuelve al campo.
  confirmState.answer = false;
  elements.goal.focused = false;
  elements['copy-button'].dispatch('click');
  await tick();
  assert.equal(clipboard.texts.length, 0, 'no se copió con marcadores sin confirmar');
  assert.match(confirmState.messages[confirmState.messages.length - 1], /\[tema\]/);
  assert.equal(elements.goal.focused, true);

  // Aceptar: se copia de todos modos, con los corchetes visibles.
  confirmState.answer = true;
  elements['copy-button'].dispatch('click');
  await tick();
  assert.equal(clipboard.texts.length, 1);
  assert.match(clipboard.texts[0], /\[tema\]/);
});

test('resultado editado a mano se respeta y no se pierde en silencio', async () => {
  const { elements, clipboard, confirmState } = loadApp();

  elements.goal.value = 'avisar de la reunión del sábado';
  elements['prompt-form'].dispatch('submit');
  elements.output.value = 'Mi versión editada a mano.';
  elements.output.dispatch('input');

  elements['copy-button'].dispatch('click');
  await tick();
  assert.deepEqual(clipboard.texts, ['Mi versión editada a mano.']);

  // Cambiar el formulario y copiar: pide confirmación antes de descartar.
  elements.goal.value = 'otra idea distinta';
  elements.goal.dispatch('input');
  confirmState.answer = false;
  elements['copy-button'].dispatch('click');
  await tick();
  assert.equal(clipboard.texts.length, 1, 'no se copió nada nuevo al cancelar');
  assert.equal(elements.output.value, 'Mi versión editada a mano.', 'la edición se conserva');

  confirmState.answer = true;
  elements['copy-button'].dispatch('click');
  await tick();
  assert.equal(clipboard.texts.length, 2);
  assert.match(clipboard.texts[1], /otra idea distinta/);
  assert.match(elements.status.textContent, /Actualizamos tu texto/);
});
