/*
 * FlujoLibre IA 0.3.0 (en preparación)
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

  /*
   * Biblioteca inicial de plantillas revisadas (issue #3).
   * Cada plantilla rellena los campos existentes del formulario.
   * Los textos entre corchetes son marcadores para sustituir por datos
   * propios; nunca deben pegarse datos privados en un asistente de IA.
   */
  var libraryTemplates = [
    {
      id: 'guion-educativo',
      title: 'Guion educativo',
      description: 'Guion breve para enseñar un tema en vídeo, audio o clase, pensado para leerse desde el móvil.',
      audience: 'Docentes, divulgadoras y personas que crean contenido educativo en español.',
      inputs: ['Tema', 'Público y edad aproximada', 'Duración deseada'],
      expectedOutput: 'Guion con apertura, idea principal, ejemplo cotidiano, cierre y una pregunta de repaso.',
      mode: 'content',
      goal: 'Escribir un guion educativo breve sobre [tema] para [público], con una duración aproximada de [duración].',
      context: 'El guion se leerá o grabará desde el móvil. El público puede no tener conocimientos previos del tema.',
      restrictions: 'Verifica los hechos antes de afirmarlos y señala lo que no puedas comprobar. No copies textos con derechos de autor: explícalo con palabras propias. No incluyas datos privados ni promesas de resultados.',
      format: 'markdown',
      tone: 'cercano',
      detail: 'equilibrado'
    },
    {
      id: 'resumen-investigacion',
      title: 'Resumen de investigación',
      description: 'Resumen ordenado de un tema separando hechos, opiniones y dudas por verificar.',
      audience: 'Estudiantes y personas que necesitan entender un tema antes de decidir.',
      inputs: ['Tema o pregunta', 'Para qué se usará el resumen', 'Nivel de conocimiento previo'],
      expectedOutput: 'Resumen con hechos comprobables, puntos en debate, vacíos de información y siguientes pasos de verificación.',
      mode: 'research',
      goal: 'Resumir qué se sabe sobre [tema] y responder a esta pregunta: [pregunta].',
      context: 'El resumen se usará para [uso]. Mi nivel previo es [nivel] y leo desde el móvil, así que necesito ideas claras y breves.',
      restrictions: 'Separa hechos verificables de opiniones. No inventes fuentes, cifras ni enlaces; si algo no se puede verificar, dilo. Respeta los derechos de autor y no reproduzcas textos largos de otras personas. No incluyas datos privados.',
      format: 'markdown',
      tone: 'neutral',
      detail: 'detallado'
    },
    {
      id: 'plan-estudio',
      title: 'Plan de estudio',
      description: 'Plan realista por días para aprender algo nuevo con sesiones cortas desde el móvil.',
      audience: 'Personas que estudian por su cuenta con poco tiempo diario.',
      inputs: ['Qué quieres aprender', 'Minutos al día disponibles', 'Fecha o plazo orientativo'],
      expectedOutput: 'Plan por días o semanas con sesiones cortas, práctica activa y una forma sencilla de comprobar el avance.',
      mode: 'learning',
      goal: 'Crear un plan de estudio para aprender [tema] dedicando [minutos] minutos al día durante [plazo].',
      context: 'Estudio principalmente desde el móvil, a veces con conexión limitada. Mi nivel actual es [nivel].',
      restrictions: 'No prometas resultados ni plazos garantizados. Propón materiales gratuitos o de bajo coste sin inventar enlaces. Incluye descansos y una alternativa para los días con menos tiempo. No pidas datos privados.',
      format: 'table',
      tone: 'cercano',
      detail: 'equilibrado'
    },
    {
      id: 'automatizacion-segura',
      title: 'Automatización segura',
      description: 'Flujo paso a paso para automatizar una tarea repetitiva con permisos mínimos y revisión humana.',
      audience: 'Pequeños negocios y equipos sin personal técnico.',
      inputs: ['Tarea repetitiva', 'Herramientas que ya usas', 'Quién revisa antes de enviar o publicar'],
      expectedOutput: 'Flujo con entradas, pasos, revisión humana, forma de detenerlo y riesgos a vigilar.',
      mode: 'automation',
      goal: 'Diseñar una automatización sencilla y segura para [tarea repetitiva].',
      context: 'Hoy hacemos esta tarea a mano usando [herramientas actuales]. No tenemos equipo técnico y trabajamos mucho desde el móvil.',
      restrictions: 'Aplica permisos mínimos: nada de contraseñas, tokens ni datos privados en la instrucción. Incluye revisión humana antes de enviar mensajes o publicar, registro de lo hecho y una forma simple de detener el flujo. No afirmes que la automatización ya está funcionando.',
      format: 'steps',
      tone: 'profesional',
      detail: 'detallado'
    },
    {
      id: 'publicacion-negocio',
      title: 'Publicación para pequeño negocio',
      description: 'Texto breve y honesto para anunciar un producto o servicio sin inventar datos.',
      audience: 'Pequeños negocios y emprendimientos que publican desde el móvil.',
      inputs: ['Producto o servicio', 'Beneficio principal real', 'Cómo contactar o comprar'],
      expectedOutput: 'Publicación corta con gancho, beneficio, llamada a la acción y marcadores para los datos que falten.',
      mode: 'content',
      goal: 'Escribir una publicación breve para anunciar [producto o servicio] destacando [beneficio principal].',
      context: 'Es un negocio pequeño que vende a clientes de [zona o público]. La publicación se hará desde el móvil en [red social o canal].',
      restrictions: 'No inventes precios, fechas, descuentos, testimonios ni resultados. Deja marcadores como [precio] para los datos que falten. No copies textos de otras marcas ni uses datos privados de clientes.',
      format: 'plain',
      tone: 'cercano',
      detail: 'breve'
    },
    {
      id: 'explicacion-paso-a-paso',
      title: 'Explicación paso a paso',
      description: 'Explicación clara de cómo hacer algo, un paso cada vez y con avisos de seguridad.',
      audience: 'Personas que aprenden tareas prácticas desde el móvil.',
      inputs: ['Tarea que quieres hacer', 'Dispositivo o herramientas disponibles', 'Tu nivel de experiencia'],
      expectedOutput: 'Pasos numerados en orden, con qué comprobar en cada paso y qué hacer si algo sale mal.',
      mode: 'learning',
      goal: 'Explicar paso a paso cómo [tarea] usando [dispositivo o herramientas].',
      context: 'Mi nivel es [nivel] y seguiré los pasos desde el móvil, así que cada paso debe ser corto y fácil de comprobar.',
      restrictions: 'Un paso cada vez, sin saltos. Avisa antes de cualquier paso irreversible o que afecte a datos importantes. No pidas contraseñas ni datos privados y no des por hecho que tengo herramientas de pago.',
      format: 'steps',
      tone: 'directo',
      detail: 'equilibrado'
    }
  ];

  function getLibraryTemplate(id) {
    for (var i = 0; i < libraryTemplates.length; i += 1) {
      if (libraryTemplates[i].id === id) {
        return libraryTemplates[i];
      }
    }
    return null;
  }

  function cleanText(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  /*
   * Neutraliza encabezados Markdown escritos por la persona usuaria
   * para que su texto no cree secciones falsas en la instrucción.
   * Cubre encabezados ATX (# ...) y setext (=== / ---).
   */
  function escapeMarkdownHeadings(text) {
    return text.split('\n').map(function (line) {
      if (/^\s{0,3}#{1,6}(\s|$)/.test(line)) {
        return line.replace('#', '\\#');
      }
      if (/^\s{0,3}(=+|-+)\s*$/.test(line)) {
        return line.replace(/(\S)/, '\\$1');
      }
      return line;
    }).join('\n');
  }

  function buildShareData(prompt) {
    var text = cleanText(prompt);
    if (!text) {
      return null;
    }
    return {
      title: 'Instrucción de FlujoLibre IA',
      text: text
    };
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
    var context = escapeMarkdownHeadings(cleanText(data.context)) || 'Sin contexto adicional.';
    var restrictions = escapeMarkdownHeadings(cleanText(data.restrictions)) ||
      'No inventes datos; señala cualquier información importante que falte.';
    goal = escapeMarkdownHeadings(goal);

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
      presets: presets,
      libraryTemplates: libraryTemplates,
      getLibraryTemplate: getLibraryTemplate,
      escapeMarkdownHeadings: escapeMarkdownHeadings,
      buildShareData: buildShareData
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
    if (options && options.scrollToResult && typeof output.scrollIntoView === 'function') {
      var reduceMotion = typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      output.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
    return prompt;
  }

  /*
   * Copiar, compartir y descargar regeneran siempre desde el formulario
   * actual, para no entregar nunca un texto desactualizado en silencio.
   */
  function currentPromptForExport() {
    var prompt = buildPrompt(readForm());
    var output = byId('output');

    if (!prompt) {
      output.value = '';
      setError('Escribe primero tu objetivo. Sin objetivo no se puede generar una instrucción útil.');
      setStatus('Falta el objetivo.');
      byId('goal').focus();
      return '';
    }

    setError('');
    output.value = prompt;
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

  function formHasUserText(item) {
    return ['goal', 'context', 'restrictions'].some(function (id) {
      var current = byId(id).value.trim();
      return current !== '' && current !== item[id].trim();
    });
  }

  function fillFields(item, statusMessage) {
    if (formHasUserText(item) &&
        typeof window !== 'undefined' &&
        typeof window.confirm === 'function' &&
        !window.confirm('Ya tienes texto escrito en el formulario. ¿Quieres sustituirlo por «' + item.title + '»?')) {
      setStatus('Se mantuvo tu texto. No se cargó «' + item.title + '».');
      return;
    }
    byId('mode').value = item.mode;
    byId('goal').value = item.goal;
    byId('context').value = item.context;
    byId('restrictions').value = item.restrictions;
    byId('format').value = item.format;
    byId('tone').value = item.tone;
    byId('detail').value = item.detail;
    updateAllCounters();
    generatePrompt({ focusGoal: false, announceStatus: false });
    setStatus(statusMessage);
  }

  function fillPreset(preset) {
    fillFields(preset, 'Ejemplo «' + preset.title + '» cargado. Puedes editarlo antes de usarlo.');
  }

  function fillLibraryTemplate(template) {
    fillFields(
      template,
      'Plantilla «' + template.title + '» cargada. Sustituye los textos entre corchetes por tus datos, sin incluir información privada.'
    );
  }

  function describeLibraryTemplate(template) {
    var description = byId('library-description');
    if (!description || !template) {
      return;
    }
    description.textContent =
      template.description +
      ' Para quién: ' + template.audience +
      ' Necesitarás: ' + template.inputs.join(', ') + '.' +
      ' Resultado esperado: ' + template.expectedOutput;
  }

  function renderLibraryTemplates() {
    var select = byId('library-template');
    var applyButton = byId('library-apply');
    if (!select || !applyButton) {
      return;
    }

    libraryTemplates.forEach(function (template) {
      var option = document.createElement('option');
      option.value = template.id;
      option.textContent = template.title;
      select.appendChild(option);
    });

    describeLibraryTemplate(getLibraryTemplate(select.value));

    select.addEventListener('change', function () {
      describeLibraryTemplate(getLibraryTemplate(select.value));
    });

    applyButton.addEventListener('click', function () {
      var template = getLibraryTemplate(select.value);
      if (template) {
        fillLibraryTemplate(template);
      }
    });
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
    var prompt = currentPromptForExport();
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

  function sharePrompt() {
    var prompt = currentPromptForExport();
    if (!prompt) {
      return;
    }

    var shareData = buildShareData(prompt);
    if (!shareData || !navigator.share ||
        (typeof navigator.canShare === 'function' && !navigator.canShare(shareData))) {
      setStatus('Tu navegador no permite compartir desde aquí. Usa el botón Copiar.');
      return;
    }

    navigator.share(shareData).then(function () {
      setStatus('Instrucción compartida.');
    }).catch(function (error) {
      if (error && error.name === 'AbortError') {
        setStatus('Compartir cancelado. Tu instrucción sigue en pantalla.');
      } else {
        setStatus('No se pudo compartir. Usa el botón Copiar.');
      }
    });
  }

  function downloadPrompt() {
    var prompt = currentPromptForExport();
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
    renderLibraryTemplates();
    updateAllCounters();

    byId('prompt-form').addEventListener('submit', function (event) {
      event.preventDefault();
      generatePrompt({ scrollToResult: true });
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
    byId('share-button').addEventListener('click', sharePrompt);
    byId('download-button').addEventListener('click', downloadPrompt);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
