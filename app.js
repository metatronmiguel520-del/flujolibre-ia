/*
 * FlujoLibre IA 0.2.0
 * Script clásico: funciona al abrir index.html directamente y en GitHub Pages.
 * No realiza solicitudes de red ni guarda datos.
 */
(function () {
  'use strict';

  var templates = {
    modes: {
      content: {
        label: 'Contenido',
        role: 'una persona experta en comunicación clara en español',
        instruction: 'Crea el contenido solicitado con una estructura fácil de leer y sin relleno.'
      },
      research: {
        label: 'Investigación',
        role: 'una persona investigadora cuidadosa y transparente con sus fuentes',
        instruction: 'Investiga el tema, separa hechos de opiniones y señala qué información no puedas verificar.'
      },
      automation: {
        label: 'Automatización',
        role: 'una persona experta en procesos y automatización práctica',
        instruction: 'Propón un flujo paso a paso, indicando entradas, salidas, herramientas posibles y puntos de revisión humana.'
      },
      learning: {
        label: 'Aprendizaje',
        role: 'una persona docente paciente que explica con ejemplos',
        instruction: 'Explica el tema de forma progresiva, con un ejemplo breve y una comprobación final de comprensión.'
      }
    },
    formats: {
      markdown: 'Markdown con encabezados breves y listas cuando ayuden a leer.',
      list: 'Una lista clara, con un punto por idea.',
      table: 'Una tabla Markdown sencilla, sin columnas innecesarias.',
      steps: 'Pasos numerados en orden de ejecución.',
      plain: 'Texto plano, sin Markdown ni tablas.'
    },
    tones: {
      neutral: {
        label: 'Neutro',
        instruction: 'Usa un tono neutro y claro.'
      },
      cercano: {
        label: 'Cercano',
        instruction: 'Usa un tono cercano y amable, sin perder precisión.'
      },
      profesional: {
        label: 'Profesional',
        instruction: 'Usa un tono profesional y preciso.'
      },
      directo: {
        label: 'Directo',
        instruction: 'Ve directo al grano y evita rodeos.'
      }
    },
    details: {
      breve: {
        label: 'Breve',
        instruction: 'Responde de forma breve, solo con lo esencial.'
      },
      equilibrado: {
        label: 'Equilibrado',
        instruction: 'Da el detalle necesario para actuar, sin extenderse de más.'
      },
      detallado: {
        label: 'Detallado',
        instruction: 'Explica con detalle, incluyendo supuestos, riesgos y alternativas relevantes.'
      }
    }
  };

  var presets = [
    {
      id: 'contenido-redes',
      title: 'Publicación para redes',
      mode: 'content',
      goal: 'Escribir una publicación breve para presentar un taller gratuito de alfabetización digital para personas adultas.',
      context: 'El taller será presencial, durará dos horas y está dirigido a personas que usan el móvil como dispositivo principal.',
      restrictions: 'No inventes fechas, lugares ni enlaces. Deja marcadores claros para los datos que falten.',
      format: 'markdown',
      tone: 'cercano',
      detail: 'breve'
    },
    {
      id: 'investigacion-tema',
      title: 'Investigar un tema',
      mode: 'research',
      goal: 'Resumir qué se sabe sobre formas seguras de guardar copias de fotos familiares desde un teléfono Android.',
      context: 'La explicación es para una persona sin experiencia técnica y con conexión a internet limitada.',
      restrictions: 'Distingue recomendaciones generales de datos verificados. No recomiendes servicios concretos si no puedes justificarlo.',
      format: 'list',
      tone: 'neutral',
      detail: 'equilibrado'
    },
    {
      id: 'automatizar-avisos',
      title: 'Automatizar avisos',
      mode: 'automation',
      goal: 'Diseñar un flujo sencillo para recordar citas a clientes usando mensajes ya aprobados por una persona.',
      context: 'Es un negocio pequeño, sin equipo técnico, que hoy anota las citas en una libreta y en el móvil.',
      restrictions: 'Incluye revisión humana antes de enviar cualquier mensaje y una forma simple de detener los avisos.',
      format: 'steps',
      tone: 'profesional',
      detail: 'detallado'
    },
    {
      id: 'aprender-concepto',
      title: 'Aprender un concepto',
      mode: 'learning',
      goal: 'Explicar qué es una copia de seguridad y cómo comprobar que funciona.',
      context: 'La persona aprende desde el móvil y prefiere ejemplos de la vida diaria.',
      restrictions: 'Evita tecnicismos o explícalos la primera vez que aparezcan.',
      format: 'markdown',
      tone: 'cercano',
      detail: 'equilibrado'
    }
  ];

  function cleanText(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function pick(collection, key, fallbackKey) {
    return collection[key] || collection[fallbackKey];
  }

  function buildPrompt(input) {
    var data = input || {};
    var goal = cleanText(data.goal);

    if (!goal) {
      return '';
    }

    var mode = pick(templates.modes, data.mode, 'content');
    var tone = pick(templates.tones, data.tone, 'neutral');
    var detail = pick(templates.details, data.detail, 'equilibrado');
    var format = templates.formats[data.format] || templates.formats.markdown;
    var context = cleanText(data.context) || 'Sin contexto adicional.';
    var restrictions = cleanText(data.restrictions) ||
      'No inventes datos; señala cualquier información importante que falte.';

    return [
      'Actúa como ' + mode.role + '.',
      '',
      '## Objetivo',
      goal,
      '',
      '## Contexto',
      context,
      '',
      '## Restricciones',
      restrictions,
      '',
      '## Tono y detalle',
      '- Tono: ' + tone.label + '. ' + tone.instruction,
      '- Nivel de detalle: ' + detail.label + '. ' + detail.instruction,
      '',
      '## Formato de entrega',
      format,
      '',
      '## Instrucción adicional',
      mode.instruction,
      '',
      'Antes de responder, comprueba que cumples el objetivo, el contexto y las restricciones.'
    ].join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      templates: templates,
      buildPrompt: buildPrompt,
      presets: presets
    };
  }

  if (typeof document === 'undefined') {
    return;
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function announce(el, message) {
    if (!el) {
      return;
    }
    if (el.textContent === message && message) {
      // Reanunciar el mismo mensaje: vaciar primero ayuda a que el lector
      // de pantalla lo vuelva a anunciar en lugar de ignorar el cambio.
      el.textContent = '';
      window.setTimeout(function () {
        el.textContent = message;
      }, 50);
    } else {
      el.textContent = message;
    }
  }

  function setStatus(message) {
    announce(byId('status'), message);
  }

  function setError(message) {
    var error = byId('form-error');
    var goal = byId('goal');
    announce(error, message);
    if (goal) {
      if (message) {
        goal.setAttribute('aria-invalid', 'true');
      } else {
        goal.removeAttribute('aria-invalid');
      }
    }
  }

  function readForm() {
    return {
      mode: byId('mode').value,
      goal: byId('goal').value,
      context: byId('context').value,
      restrictions: byId('restrictions').value,
      format: byId('format').value,
      tone: byId('tone').value,
      detail: byId('detail').value
    };
  }

  function generatePrompt(options) {
    var shouldFocusGoal = !options || options.focusGoal !== false;
    var prompt = buildPrompt(readForm());
    var output = byId('output');

    if (!prompt) {
      output.value = '';
      setError('Escribe primero tu objetivo. Sin objetivo no se puede generar una instrucción útil.');
      setStatus('Falta el objetivo.');
      if (shouldFocusGoal) {
        byId('goal').focus();
      }
      return '';
    }

    setError('');
    output.value = prompt;
    if (!options || options.announceStatus !== false) {
      setStatus('Instrucción generada. Revísala antes de pegarla en un asistente de IA.');
    }
    return prompt;
  }

  function updateCounter(field) {
    var counter = document.querySelector('[data-counter-for="' + field.id + '"]');
    if (!counter || !field.maxLength || field.maxLength < 0) {
      return;
    }
    counter.textContent = field.value.length + ' / ' + field.maxLength + ' caracteres';
  }

  function updateAllCounters() {
    ['goal', 'context', 'restrictions'].forEach(function (id) {
      updateCounter(byId(id));
    });
  }

  function fillPreset(preset) {
    byId('mode').value = preset.mode;
    byId('goal').value = preset.goal;
    byId('context').value = preset.context;
    byId('restrictions').value = preset.restrictions;
    byId('format').value = preset.format;
    byId('tone').value = preset.tone;
    byId('detail').value = preset.detail;
    updateAllCounters();
    generatePrompt({ focusGoal: false, announceStatus: false });
    setStatus('Ejemplo «' + preset.title + '» cargado. Puedes editarlo antes de usarlo.');
  }

  function renderPresets() {
    var list = byId('preset-list');
    if (!list) {
      return;
    }

    presets.forEach(function (preset) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'preset-button';
      button.textContent = preset.title;
      button.addEventListener('click', function () {
        fillPreset(preset);
      });
      list.appendChild(button);
    });
  }

  function selectOutputForManualCopy() {
    var output = byId('output');
    output.focus();
    output.select();
    if (typeof output.setSelectionRange === 'function') {
      output.setSelectionRange(0, output.value.length);
    }
  }

  function copyPrompt() {
    var prompt = byId('output').value || generatePrompt();
    if (!prompt) {
      return;
    }

    function manualFallback() {
      selectOutputForManualCopy();
      setStatus('No se pudo copiar automáticamente. El texto quedó seleccionado: cópialo manualmente con tu teclado o manteniendo pulsado en el móvil.');
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(prompt).then(function () {
        setStatus('Instrucción copiada.');
      }).catch(manualFallback);
    } else {
      manualFallback();
    }
  }

  function downloadPrompt() {
    var prompt = byId('output').value || generatePrompt();
    if (!prompt) {
      return;
    }

    var blob = new Blob([prompt + '\n'], { type: 'text/markdown;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'flujolibre-instruccion.md';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 0);
    setStatus('Archivo Markdown descargado.');
  }

  function init() {
    renderPresets();
    updateAllCounters();

    byId('prompt-form').addEventListener('submit', function (event) {
      event.preventDefault();
      generatePrompt();
    });

    ['goal', 'context', 'restrictions'].forEach(function (id) {
      byId(id).addEventListener('input', function (event) {
        updateCounter(event.target);
        if (id === 'goal' && event.target.value.trim()) {
          setError('');
        }
      });
    });

    byId('copy-button').addEventListener('click', copyPrompt);
    byId('download-button').addEventListener('click', downloadPrompt);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
