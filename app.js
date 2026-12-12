/*
 * FlujoLibre IA 0.4.0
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
      title: 'Avisar de un taller',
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
      title: 'Entender un tema',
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
      title: 'Recordar citas a clientes',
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
      title: 'Aprender algo nuevo',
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

  /*
   * Marcadores de plantilla sin sustituir, p. ej. [tema] o [producto].
   * Devuelve la lista sin duplicados, en orden de aparición.
   */
  function findPlaceholders(text) {
    var found = [];
    var matches = cleanText(text).match(/\[[^\[\]\n]+\]/g) || [];
    matches.forEach(function (marker) {
      if (found.indexOf(marker) === -1) {
        found.push(marker);
      }
    });
    return found;
  }

  function buildShareData(prompt) {
    var text = cleanText(prompt);
    if (!text) {
      return null;
    }
    return {
      title: 'Texto preparado con FlujoLibre IA',
      text: text
    };
  }

  function pick(collection, key, fallbackKey) {
    return collection[key] || collection[fallbackKey];
  }

  /*
   * Texto corto (v0.4.0): un solo párrafo listo para pegar.
   * Es el tamaño por defecto en la pantalla; el completo conserva
   * la estructura por secciones de la v0.3.0.
   */
  var shortModes = {
    content: {
      task: 'Escribe un texto breve y claro para esto',
      quality: 'Que se pueda copiar y publicar tal cual, sin símbolos raros.'
    },
    research: {
      task: 'Explícame esto con claridad',
      quality: 'Di de dónde sale cada dato importante y avisa si puede estar desactualizado. Separa hechos de opiniones.'
    },
    automation: {
      task: 'Ayúdame a organizar esto paso a paso',
      quality: 'Usa solo herramientas que ya tengo en el móvil y dime si algo cuesta dinero. Que una persona revise antes de enviar nada.'
    },
    learning: {
      task: 'Enséñame esto de forma sencilla',
      quality: 'Con un ejemplo de la vida diaria y una pregunta al final para comprobar si lo entendí.'
    }
  };

  var shortTones = {
    neutral: 'Usa un tono claro y neutro.',
    cercano: 'Usa un tono amable y cercano.',
    profesional: 'Usa un tono profesional y preciso.',
    directo: 'Ve directo al grano, sin rodeos.'
  };

  var shortFormats = {
    list: 'Respóndeme con una lista, un punto por idea.',
    steps: 'Respóndeme en pasos numerados, en orden.',
    table: 'Respóndeme con una tabla sencilla.',
    markdown: 'Respóndeme en Markdown sencillo, con encabezados breves.'
    /* plain (texto normal) no añade frase: es lo esperado. */
  };

  var ASK_IF_MISSING = 'Si te falta un dato importante, pregúntame antes de responder.';
  var DEFAULT_SIZE = 'corto';

  function ensureSentence(text) {
    var value = cleanText(text);
    if (!value) {
      return '';
    }
    return /[.!?…]$/.test(value) ? value : value + '.';
  }

  function buildShortPrompt(data, goal) {
    var mode = pick(shortModes, data.mode, 'content');
    var sentences = [mode.task + ': ' + ensureSentence(escapeMarkdownHeadings(goal))];

    var context = cleanText(data.context);
    if (context) {
      sentences.push('Ten en cuenta: ' + ensureSentence(escapeMarkdownHeadings(context)));
    }

    var restrictions = cleanText(data.restrictions);
    sentences.push(restrictions
      ? ensureSentence(escapeMarkdownHeadings(restrictions))
      : 'No inventes datos que no te haya dado; deja un hueco entre corchetes.');

    if (shortFormats[data.format]) {
      sentences.push(shortFormats[data.format]);
    }

    sentences.push(pick(shortTones, data.tone, 'cercano'));
    sentences.push(mode.quality);

    if (data.askIfMissing) {
      sentences.push(ASK_IF_MISSING);
    }

    return sentences.join(' ');
  }

  function buildPrompt(input) {
    var data = input || {};
    var goal = cleanText(data.goal);

    if (!goal) {
      return '';
    }

    if (data.size === 'corto') {
      return buildShortPrompt(data, goal);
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
      'Antes de responder, comprueba que cumples el objetivo, el contexto y las restricciones.' +
        (data.askIfMissing ? ' ' + ASK_IF_MISSING : '')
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
      buildShareData: buildShareData,
      findPlaceholders: findPlaceholders,
      buildShortPrompt: buildShortPrompt,
      DEFAULT_SIZE: DEFAULT_SIZE,
      ASK_IF_MISSING: ASK_IF_MISSING
    };
  }

  if (typeof document === 'undefined') {
    return;
  }

  function byId(id) {
    return document.getElementById(id);
  }

  /*
   * Estado solo en memoria, durante esta visita: no se guarda nada.
   * - currentDetail: nivel de detalle de la versión completa; lo fijan
   *   los ejemplos y plantillas (la pantalla ya no lo pregunta).
   * - outputEdited: la persona editó el resultado a mano.
   * - formSnapshot: formulario tal como estaba al generar, para saber
   *   si cambió después de una edición manual.
   * - templateUsed: se cargó una plantilla (sugiere versión completa).
   * - askTouched: la persona tocó la casilla «que me pregunte».
   */
  var currentDetail = 'equilibrado';
  var outputEdited = false;
  var formSnapshot = '';
  var templateUsed = false;
  var askTouched = false;
  var exportNotice = '';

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

  function scrollToElement(element) {
    if (!element || typeof element.scrollIntoView !== 'function') {
      return;
    }
    var reduceMotion = typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function showPlaceholderNotice(markers) {
    var notice = byId('placeholder-notice');
    if (!notice) {
      return;
    }
    if (markers && markers.length) {
      notice.textContent = 'Todavía quedan textos entre corchetes por sustituir: ' +
        markers.join(', ') + '. Cámbialos por tus datos (sin información privada) antes de copiar.';
      notice.hidden = false;
    } else {
      notice.textContent = '';
      notice.hidden = true;
    }
  }

  function setStaleNotice(visible) {
    var notice = byId('stale-notice');
    if (notice) {
      notice.hidden = !visible;
    }
  }

  /*
   * Hallazgo 4: si el formulario cambió tras generar, el resultado
   * visible queda marcado como desactualizado en el momento.
   */
  function markStaleIfNeeded() {
    if (!formSnapshot) {
      setStaleNotice(false);
      return;
    }
    setStaleNotice(JSON.stringify(readForm()) !== formSnapshot);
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

  function readSize() {
    var checked = document.querySelector('input[name="size"]:checked');
    return checked ? checked.value : DEFAULT_SIZE;
  }

  function readForm() {
    return {
      mode: byId('mode').value,
      goal: byId('goal').value,
      context: byId('context').value,
      restrictions: byId('restrictions').value,
      format: byId('format').value,
      tone: byId('tone').value,
      detail: currentDetail,
      size: readSize(),
      askIfMissing: byId('ask-if-missing').checked
    };
  }

  function resizeOutput() {
    var output = byId('output');
    if (!output) {
      return;
    }
    var lines = output.value.split('\n').length;
    var wrapped = Math.ceil(output.value.length / 55);
    output.rows = Math.min(8, Math.max(4, lines, wrapped));
  }

  function updateSuggestComplete(form) {
    var box = byId('suggest-complete');
    if (!box) {
      return;
    }
    var longText = (form.goal.trim().length + form.context.trim().length) > 400;
    box.hidden = !(form.size === 'corto' && form.goal.trim() && (longText || templateUsed));
  }

  function generatePrompt(options) {
    var shouldFocusGoal = !options || options.focusGoal !== false;
    var form = readForm();
    var prompt = buildPrompt(form);
    var output = byId('output');

    if (!prompt) {
      output.value = '';
      outputEdited = false;
      formSnapshot = '';
      setStaleNotice(false);
      resizeOutput();
      updateSuggestComplete(form);
      setError('Escribe primero tu idea en una frase. Por ejemplo: «avisar de la reunión del sábado».');
      setStatus('Falta tu idea.');
      if (shouldFocusGoal) {
        byId('goal').focus();
      }
      return '';
    }

    setError('');
    output.value = prompt;
    outputEdited = false;
    formSnapshot = JSON.stringify(form);
    setStaleNotice(false);
    resizeOutput();
    updateSuggestComplete(form);
    if (!options || options.announceStatus !== false) {
      setStatus('Tu texto está listo. Revísalo antes de pegarlo en tu asistente.');
    }
    if (options && options.scrollToResult) {
      scrollToElement(output);
    }
    return prompt;
  }

  /*
   * Copiar, compartir y guardar como archivo:
   * - Si la persona editó el resultado a mano y el formulario no
   *   cambió desde que se generó, se usa su versión editada.
   * - Si el formulario cambió, se regenera y se avisa, para no
   *   entregar nunca un texto desactualizado en silencio.
   */
  /*
   * Hallazgo 1: antes de copiar/compartir/guardar, avisar si quedan
   * marcadores [..] en la idea o el contexto (las restricciones pueden
   * mencionar marcadores a propósito, p. ej. «deja [precio]», y no se
   * cuentan). Cancelar lleva el foco al primer campo con marcador.
   */
  function confirmPlaceholders(form) {
    var fields = [
      { id: 'goal', markers: findPlaceholders(form.goal) },
      { id: 'context', markers: findPlaceholders(form.context) }
    ];
    var all = [];
    fields.forEach(function (field) {
      field.markers.forEach(function (marker) {
        if (all.indexOf(marker) === -1) {
          all.push(marker);
        }
      });
    });
    showPlaceholderNotice(all);
    if (!all.length) {
      return true;
    }
    var proceed = typeof window === 'undefined' ||
      typeof window.confirm !== 'function' ||
      window.confirm('Todavía quedan textos entre corchetes sin sustituir: ' + all.join(', ') +
        '. Si sigues, tu asistente de IA recibirá esos corchetes tal cual.\n\n' +
        'Aceptar: seguir de todos modos. Cancelar: volver a editarlos.');
    if (!proceed) {
      var first = fields.filter(function (field) { return field.markers.length; })[0];
      if (first.id === 'context') {
        byId('details-box').open = true;
      }
      var target = byId(first.id);
      scrollToElement(target);
      target.focus();
      setStatus('Vuelve a editar los textos entre corchetes: ' + all.join(', ') + '.');
      return false;
    }
    return true;
  }

  function currentPromptForExport() {
    var form = readForm();
    var output = byId('output');
    exportNotice = '';

    if (!confirmPlaceholders(form)) {
      return '';
    }

    var formChanged = formSnapshot !== '' && formSnapshot !== JSON.stringify(form);

    if (outputEdited && formChanged) {
      /* No perder ediciones manuales en silencio (hallazgo 4). */
      var discard = typeof window === 'undefined' ||
        typeof window.confirm !== 'function' ||
        window.confirm('Cambiaste tu idea o los detalles después de editar el resultado a mano. ' +
          'Si sigues, se preparará un texto nuevo y se perderán tus ediciones manuales.\n\n' +
          'Aceptar: preparar el texto nuevo. Cancelar: quedarte con tu versión editada.');
      if (!discard) {
        scrollToElement(output);
        output.focus();
        setStatus('Se mantuvo tu versión editada. Pulsa «Preparar mi texto» cuando quieras actualizarla.');
        return '';
      }
    }

    if (outputEdited && formSnapshot === JSON.stringify(form)) {
      var edited = output.value.trim();
      if (!edited) {
        setStatus('Tu texto editado está vacío. Escribe algo o pulsa «Preparar mi texto».');
        output.focus();
        return '';
      }
      setError('');
      return output.value;
    }

    var prompt = buildPrompt(form);
    if (!prompt) {
      output.value = '';
      outputEdited = false;
      formSnapshot = '';
      resizeOutput();
      setError('Escribe primero tu idea en una frase. Por ejemplo: «avisar de la reunión del sábado».');
      setStatus('Falta tu idea.');
      byId('goal').focus();
      return '';
    }

    if (formChanged) {
      /* Regenerar nunca en silencio: se avisa en el estado (hallazgo 4). */
      exportNotice = 'Actualizamos tu texto con los cambios del formulario. ';
    }
    setError('');
    output.value = prompt;
    outputEdited = false;
    formSnapshot = JSON.stringify(form);
    setStaleNotice(false);
    resizeOutput();
    updateSuggestComplete(form);
    return prompt;
  }

  function updateCounter(field) {
    var counter = document.querySelector('[data-counter-for="' + field.id + '"]');
    if (!counter || !field.maxLength || field.maxLength < 0) {
      return;
    }
    var remaining = field.maxLength - field.value.length;
    if (field.value.length >= field.maxLength * 0.9) {
      counter.hidden = false;
      counter.textContent = 'Te quedan ' + remaining + ' caracteres';
    } else {
      counter.hidden = true;
      counter.textContent = '';
    }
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

  function fillFields(item, statusMessage, kind) {
    if (formHasUserText(item) &&
        typeof window !== 'undefined' &&
        typeof window.confirm === 'function' &&
        !window.confirm('Ya escribiste algo. ¿Quieres reemplazarlo con ' +
          (kind === 'plantilla' ? 'esta plantilla' : 'este ejemplo') + '?')) {
      setStatus('Se mantuvo tu texto. No se cargó «' + item.title + '».');
      return false;
    }
    byId('mode').value = item.mode;
    byId('goal').value = item.goal;
    byId('context').value = item.context;
    byId('restrictions').value = item.restrictions;
    byId('format').value = item.format;
    byId('tone').value = item.tone;
    currentDetail = item.detail;
    templateUsed = kind === 'plantilla';
    if (!askTouched) {
      byId('ask-if-missing').checked = !item.context.trim();
    }
    updateAllCounters();
    generatePrompt({ focusGoal: false, announceStatus: false });
    setStatus(statusMessage);
    showPlaceholderNotice(
      findPlaceholders(item.goal).concat(
        findPlaceholders(item.context).filter(function (marker) {
          return findPlaceholders(item.goal).indexOf(marker) === -1;
        })
      )
    );
    /* Llevar la vista al objetivo para editar los corchetes (hallazgo 3). */
    var goal = byId('goal');
    scrollToElement(goal);
    goal.focus();
    return true;
  }

  function fillPreset(preset) {
    fillFields(preset, 'Ejemplo «' + preset.title + '» cargado. Puedes editarlo antes de usarlo.', 'ejemplo');
  }

  function fillLibraryTemplate(template) {
    fillFields(
      template,
      'Plantilla «' + template.title + '» cargada. Sustituye los textos entre corchetes por tus datos, sin incluir información privada.',
      'plantilla'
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
        setStatus(exportNotice + 'Copiado. Ahora pégalo en ChatGPT, Gemini o tu asistente.');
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
      /* La hoja del sistema ya confirma; solo se avisa si hubo regeneración. */
      setStatus(exportNotice ? exportNotice.trim() : '');
    }).catch(function (error) {
      if (error && error.name === 'AbortError') {
        setStatus('Compartir cancelado. Tu texto sigue en pantalla.');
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
    link.download = 'flujolibre-texto.md';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 0);
    setStatus(exportNotice + 'Texto guardado como archivo. Revisa tu carpeta de descargas.');
  }

  function restart() {
    var hasText = ['goal', 'context', 'restrictions', 'output'].some(function (id) {
      return byId(id).value.trim() !== '';
    });
    if (hasText &&
        typeof window !== 'undefined' &&
        typeof window.confirm === 'function' &&
        !window.confirm('¿Borrar lo escrito y empezar de nuevo?')) {
      setStatus('No se borró nada.');
      return;
    }
    byId('goal').value = '';
    byId('context').value = '';
    byId('restrictions').value = '';
    byId('output').value = '';
    byId('mode').value = 'content';
    byId('format').value = 'plain';
    byId('tone').value = 'cercano';
    var corto = document.querySelector('input[name="size"][value="corto"]');
    if (corto) {
      corto.checked = true;
    }
    byId('ask-if-missing').checked = true;
    byId('details-box').open = false;
    currentDetail = 'equilibrado';
    outputEdited = false;
    formSnapshot = '';
    templateUsed = false;
    askTouched = false;
    setError('');
    showPlaceholderNotice([]);
    setStaleNotice(false);
    updateAllCounters();
    resizeOutput();
    updateSuggestComplete(readForm());
    setStatus('Empezamos de nuevo. Escribe tu idea en una frase.');
    byId('goal').focus();
  }

  function init() {
    renderPresets();
    renderLibraryTemplates();
    updateAllCounters();
    resizeOutput();

    byId('try-button').addEventListener('click', function () {
      byId('goal').focus();
    });

    byId('hide-example-button').addEventListener('click', function () {
      /* Solo se oculta en esta visita: no se guarda nada. */
      byId('before-after').hidden = true;
      byId('goal').focus();
    });

    byId('prompt-form').addEventListener('submit', function (event) {
      event.preventDefault();
      generatePrompt({ scrollToResult: true });
    });

    ['goal', 'context', 'restrictions'].forEach(function (id) {
      byId(id).addEventListener('input', function (event) {
        updateCounter(event.target);
        markStaleIfNeeded();
        if (id !== 'restrictions') {
          var form = readForm();
          showPlaceholderNotice(
            findPlaceholders(form.goal).concat(
              findPlaceholders(form.context).filter(function (marker) {
                return findPlaceholders(form.goal).indexOf(marker) === -1;
              })
            )
          );
        }
        if (id === 'goal' && event.target.value.trim()) {
          setError('');
        }
        if (id === 'context' && !askTouched) {
          byId('ask-if-missing').checked = !event.target.value.trim();
        }
      });
    });

    byId('ask-if-missing').addEventListener('change', function () {
      askTouched = true;
      markStaleIfNeeded();
    });

    ['mode', 'format', 'tone'].forEach(function (id) {
      byId(id).addEventListener('change', markStaleIfNeeded);
    });

    document.querySelectorAll('input[name="size"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (byId('goal').value.trim()) {
          generatePrompt({ focusGoal: false });
        } else {
          updateSuggestComplete(readForm());
        }
      });
    });

    byId('complete-button').addEventListener('click', function () {
      var completo = document.querySelector('input[name="size"][value="completo"]');
      if (completo) {
        completo.checked = true;
      }
      generatePrompt({ focusGoal: false, scrollToResult: true });
    });

    byId('output').addEventListener('input', function () {
      outputEdited = true;
      resizeOutput();
    });

    byId('copy-button').addEventListener('click', copyPrompt);
    byId('share-button').addEventListener('click', sharePrompt);
    byId('download-button').addEventListener('click', downloadPrompt);
    byId('restart-button').addEventListener('click', restart);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
