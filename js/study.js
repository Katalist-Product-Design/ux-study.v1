/*
 * Fluxo do estudo: boas-vindas, questionário inicial, 2 tarefas (versões A e C,
 * cada uma com o seu cenário fixo, por ordem contrabalançada), ordenação final
 * das 5 versões com uma justificação opcional, e agradecimento.
 * A pergunta sobre voltar à informação do data flow está no questionário inicial.
 * Todos os cliques e tempos são medidos aqui e enviados para o Google Sheets.
 */
(function () {
  const CFG = window.STUDY_CONFIG || {};
  const KT = window.KT;
  const params = new URLSearchParams(location.search);
  const IS_TEST = params.has('teste') || params.has('test');
  const LETTERS = ['A', 'B', 'C', 'D', 'E']; // as 5 versões da ordenação final
  // ordem inicial da ordenação: A em 1.º, D em último, as outras sorteadas pelo meio
  const RANK_FIRST = 'A';
  const RANK_LAST = 'D';
  // só A e C são testadas nas tarefas; metade das pessoas vê A primeiro, a outra metade C
  const ORDERS = [['A', 'C'], ['C', 'A']];
  const N_TASKS = ORDERS[0].length;

  /* ---------------- textos PT / EN ---------------- */
  // valores gravados no Sheet (sempre em PT, qualquer que seja a língua da pessoa)
  const FREQ = ['Várias vezes por semana', 'Algumas vezes por mês', 'Raramente', 'Nunca'];
  const BACK = ['Muitas vezes', 'Às vezes', 'Nunca'];

  const T = {
    pt: {
      brand: 'Estudo de navegação Katalist',
      langSwitch: 'English',
      testMode: 'Modo de teste',
      welcomeEyebrow: 'Estudo de usabilidade',
      welcomeTitle: 'Ajuda-nos a escolher o melhor design',
      welcomeP1: 'Vais fazer 2 tarefas curtas em ecrãs da Katalist. Em cada tarefa o ecrã tem uma versão diferente do design. No fim, vês 5 versões do design e ordenas-as pela tua preferência.',
      welcomeP2: 'Estamos a testar o design, não a ti. Não há respostas certas nem erradas.',
      welcomeTime: 'Demora cerca de 4 minutos. Usa o browser com a janela maximizada.',
      start: 'Começar',
      formEyebrow: 'Passo 1 de 3',
      formTitle: 'Antes de começar',
      name: 'Nome',
      optional: 'opcional',
      role: 'Função',
      roleHint: 'Por exemplo: System Integrator',
      freq: 'Com que frequência configuras data flows na Katalist?',
      freqs: FREQ,
      next: 'Continuar',
      required: 'Responde às perguntas obrigatórias para continuar.',
      introEyebrow: 'Passo 2 de 3',
      introTitle: 'Como funciona',
      introSteps: [
        'Vais fazer 2 tarefas, uma de cada vez, em ecrãs diferentes da Katalist.',
        'Antes de cada tarefa aparece o que tens de fazer. Lê com calma e carrega em "Começar".',
        'Depois clica onde achas que deves clicar, como farias no dia a dia.',
        'Se não encontrares, carrega em "Não encontro". Não há problema nenhum.',
      ],
      introGo: 'Ver a primeira tarefa',
      taskN: (n) => `Tarefa ${n} de ${N_TASKS}`,
      taskDone: (n) => `Tarefa ${n} de ${N_TASKS} concluída.`,
      // uma frase por cenário (o passo em que a pessoa está quando o ecrã abre)
      tasks: {
        preexec: 'Estás a escrever o código de Pre-Execution do data flow Party To AS400. Precisas de voltar à página de informação do data flow. Onde clicarias?',
        filters: 'Estás a adicionar um filtro ao data flow Party To AS400. Precisas de voltar à página de informação do data flow. Onde clicarias?',
        rules: 'Estás a rever as regras de mapeamento do data flow Party From AS400. Precisas de voltar à página de informação do data flow. Onde clicarias?',
        scope: 'Estás a escolher as tabelas do Mapping Scope do data flow Party To AS400. Precisas de voltar à página de informação do data flow. Onde clicarias?',
      },
      taskShort: 'Tarefa',
      go: 'Começar',
      giveUp: 'Não encontro',
      found: 'Chegaste à página de informação do data flow.',
      gaveUp: 'Sem problema. Vamos à próxima tarefa.',
      timeout: 'O tempo para esta tarefa acabou.',
      nextTask: 'Próxima tarefa',
      toRanking: 'Continuar',
      rankEyebrow: 'Passo 3 de 3',
      rankTitle: 'Qual das versões preferes?',
      rankP: 'Estas são 5 versões do design. Duas delas são as que usaste nas tarefas. Ordena-as da que mais gostarias de usar para a que menos gostarias.',
      rankHint: 'Arrasta os cartões para cima ou para baixo, ou usa as setas à direita. Carrega numa imagem para ver o ecrã completo.',
      zoom: 'Ver ecrã completo',
      close: 'Fechar',
      rankTop: 'Preferida',
      version: 'Versão',
      up: 'Subir', down: 'Descer',
      back: 'Quando configuras um data flow, costumas voltar à informação do data flow?',
      backs: BACK,
      why: 'Justifica a ordem da tua escolha',
      finish: 'Terminar',
      thanksTitle: 'Obrigado!',
      thanksP: 'As tuas respostas ficaram registadas. Pedimos-te só que não comentes o estudo com colegas até todos terem participado.',
      sending: 'A enviar as respostas…',
      sent: 'Respostas enviadas.',
      sendFail: 'Não foi possível enviar as respostas. Verifica a ligação e tenta outra vez.',
      retry: 'Tentar outra vez',
      download: 'Descarregar respostas',
      noUrl: 'Modo de demonstração: o Google Sheets ainda não está ligado, por isso nada foi enviado.',
      smallTitle: 'Abre num computador',
      smallP: 'Este estudo precisa de um ecrã de computador. Abre o link num portátil ou desktop, com a janela do browser maximizada.',
    },
    en: {
      brand: 'Katalist navigation study',
      langSwitch: 'Português',
      testMode: 'Test mode',
      welcomeEyebrow: 'Usability study',
      welcomeTitle: 'Help us choose the best design',
      welcomeP1: 'You will do 2 short tasks on Katalist screens. In each task the screen has a different version of the design. At the end, you see 5 versions of the design and rank them by preference.',
      welcomeP2: 'We are testing the design, not you. There are no right or wrong answers.',
      welcomeTime: 'It takes about 4 minutes. Please keep your browser window maximised.',
      start: 'Start',
      formEyebrow: 'Step 1 of 3',
      formTitle: 'Before we start',
      name: 'Name',
      optional: 'optional',
      role: 'Role',
      roleHint: 'For example: System Integrator',
      freq: 'How often do you set up data flows in Katalist?',
      freqs: ['Several times a week', 'A few times a month', 'Rarely', 'Never'],
      next: 'Continue',
      required: 'Please answer the required questions to continue.',
      introEyebrow: 'Step 2 of 3',
      introTitle: 'How it works',
      introSteps: [
        'You will do 2 tasks, one at a time, on different Katalist screens.',
        'Before each task you will see what to do. Read it and press "Start".',
        'Then click where you think you should, as you would in your daily work.',
        'If you cannot find it, press "I can\'t find it". That is perfectly fine.',
      ],
      introGo: 'See the first task',
      taskN: (n) => `Task ${n} of ${N_TASKS}`,
      taskDone: (n) => `Task ${n} of ${N_TASKS} done.`,
      tasks: {
        preexec: 'You are writing the Pre-Execution code of the data flow Party To AS400. You need to go back to the data flow information page. Where would you click?',
        filters: 'You are adding a filter to the data flow Party To AS400. You need to go back to the data flow information page. Where would you click?',
        rules: 'You are reviewing the mapping rules of the data flow Party From AS400. You need to go back to the data flow information page. Where would you click?',
        scope: 'You are choosing the Mapping Scope tables of the data flow Party To AS400. You need to go back to the data flow information page. Where would you click?',
      },
      taskShort: 'Task',
      go: 'Start',
      giveUp: 'I can\'t find it',
      found: 'You reached the data flow information page.',
      gaveUp: 'No problem. Let\'s move to the next task.',
      timeout: 'Time is up for this task.',
      nextTask: 'Next task',
      toRanking: 'Continue',
      rankEyebrow: 'Step 3 of 3',
      rankTitle: 'Which version do you prefer?',
      rankP: 'These are 5 versions of the design. Two of them are the ones you used in the tasks. Order them from the one you would most like to use to the one you would least like to use.',
      rankHint: 'Drag the cards up or down, or use the arrows on the right. Click a picture to see the full screen.',
      zoom: 'View full screen',
      close: 'Close',
      rankTop: 'Favourite',
      version: 'Version',
      up: 'Move up', down: 'Move down',
      back: 'When you set up a data flow, do you usually go back to the data flow information?',
      backs: ['Often', 'Sometimes', 'Never'],
      why: 'Explain the order you chose',
      finish: 'Finish',
      thanksTitle: 'Thank you!',
      thanksP: 'Your answers have been recorded. Please do not discuss the study with colleagues until everyone has taken part.',
      sending: 'Sending your answers…',
      sent: 'Answers sent.',
      sendFail: 'We could not send your answers. Check your connection and try again.',
      retry: 'Try again',
      download: 'Download answers',
      noUrl: 'Demo mode: Google Sheets is not connected yet, so nothing was sent.',
      smallTitle: 'Please use a computer',
      smallP: 'This study needs a computer screen. Open the link on a laptop or desktop, with the browser window maximised.',
    },
  };

  /* ---------------- estado ---------------- */
  const startLang = params.get('lang') || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
  const state = {
    lang: T[startLang] ? startLang : 'pt',
    session: 'S' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase(),
    t0: Date.now(),
    participant: null,
    order: ORDERS[Math.floor(Math.random() * ORDERS.length)].slice(),
    index: 0,
    ranking: [RANK_FIRST].concat(shuffle(LETTERS.filter((k) => k !== RANK_FIRST && k !== RANK_LAST)), [RANK_LAST]),
    why: '',
    log: [],
  };
  const t = (k) => T[state.lang][k];
  const app = document.getElementById('app');
  let current = null; // função que desenha o ecrã atual (para mudar de língua)

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const r2 = (n) => (n == null ? null : Math.round(n * 100) / 100);

  // Que fonte viu esta pessoa: 'Segoe UI' (Windows, igual ao Figma), 'Selawik' (mesmas medidas,
  // usada fora do Windows) ou 'outra'. A Segoe verdadeira tem as mesmas larguras que a Selawik.
  let fontSeen = 'desconhecida';
  function detectFont() {
    try {
      const c = document.createElement('canvas').getContext('2d');
      const s = 'Overview Pre-Execution Mapping Scope 0123456789';
      const w = (f) => { c.font = '72px ' + f; return c.measureText(s).width; };
      const seg = w('"Segoe UI", monospace'), sel = w('"Selawik KT", monospace'), mono = w('monospace');
      if (seg === mono) return 'Selawik';
      return Math.abs(seg - sel) / sel < 0.02 ? 'Segoe UI' : 'outra';
    } catch (e) { return 'desconhecida'; }
  }
  if (document.fonts && document.fonts.load) {
    document.fonts.load('400 72px "Selawik KT"').then(() => { fontSeen = detectFont(); }, () => { fontSeen = detectFont(); });
  } else fontSeen = detectFont();
  function env() {
    const ua = navigator.userAgent;
    const os = /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Outro';
    const br = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Outro';
    return {
      os, browser: br,
      screen: screen.width + 'x' + screen.height,
      viewport: innerWidth + 'x' + innerHeight,
      dpr: window.devicePixelRatio || 1,
      font: fontSeen,
    };
  }

  /* ---------------- envio para o Google Sheets ---------------- */
  const QKEY = 'kt_overview_study_queue_v1';
  let queue = [];
  try { queue = JSON.parse(localStorage.getItem(QKEY) || '[]'); } catch (e) { queue = []; }
  let flushing = false;
  let lastFail = false;
  const saveQueue = () => { try { localStorage.setItem(QKEY, JSON.stringify(queue)); } catch (e) { /* sem storage */ } };

  function record(type, data) {
    const payload = Object.assign({
      id: state.session + '-' + type + '-' + (state.log.length + 1),
      type, session: state.session, test: IS_TEST, ts: new Date().toISOString(), lang: state.lang,
    }, data);
    state.log.push(payload);
    queue.push(payload);
    saveQueue();
    flush();
    if (IS_TEST) console.log('[estudo]', payload);
  }

  async function sendOne(p) {
    const body = JSON.stringify(p);
    try {
      const res = await fetch(CFG.SHEETS_URL, { method: 'POST', body });
      if (!res.ok) return false;
      try { const j = await res.json(); return j.ok !== false; } catch (e) { return true; }
    } catch (e) {
      // resposta ilegível (CORS): reenviar sem ler a resposta; o script ignora ids repetidos
      try { await fetch(CFG.SHEETS_URL, { method: 'POST', mode: 'no-cors', body }); return true; } catch (e2) { return false; }
    }
  }

  async function flush() {
    if (!CFG.SHEETS_URL || flushing) { updateStatus(); return; }
    flushing = true; lastFail = false; updateStatus();
    while (queue.length) {
      const ok = await sendOne(queue[0]);
      if (!ok) { lastFail = true; break; }
      queue.shift(); saveQueue();
    }
    flushing = false;
    updateStatus();
  }

  addEventListener('pagehide', () => {
    if (!CFG.SHEETS_URL || !queue.length || !navigator.sendBeacon) return;
    queue.forEach((p) => navigator.sendBeacon(CFG.SHEETS_URL, JSON.stringify(p)));
  });
  addEventListener('online', flush);

  /* ---------------- moldura das páginas (Katalist Design System) ---------------- */
  // ícones dos alertas do DS (16 px)
  const AL_ICON = {
    info: "<svg width=\"16\" height=\"16\" viewBox=\"0 0 14 14\" fill=\"none\" aria-hidden=\"true\"><path d=\"M6.99805 0.500244C10.5883 0.500244 13.498 3.40998 13.498 7.00024C13.498 10.5905 10.5883 13.5002 6.99805 13.5002C3.40778 13.5002 0.498047 10.5905 0.498047 7.00024C0.498047 3.40998 3.40778 0.500244 6.99805 0.500244Z\" stroke=\"currentColor\"/><path d=\"M5.99805 4.00024C5.99805 3.44712 6.44492 3.00024 6.99805 3.00024C7.55117 3.00024 7.99805 3.44712 7.99805 4.00024C7.99805 4.55337 7.55117 5.00024 6.99805 5.00024C6.44492 5.00024 5.99805 4.55337 5.99805 4.00024ZM5.74805 6.00024H7.24805C7.66367 6.00024 7.99805 6.33462 7.99805 6.75024V9.50024H8.24805C8.66367 9.50024 8.99805 9.83462 8.99805 10.2502C8.99805 10.6659 8.66367 11.0002 8.24805 11.0002H5.74805C5.33242 11.0002 4.99805 10.6659 4.99805 10.2502C4.99805 9.83462 5.33242 9.50024 5.74805 9.50024H6.49805V7.50024H5.74805C5.33242 7.50024 4.99805 7.16587 4.99805 6.75024C4.99805 6.33462 5.33242 6.00024 5.74805 6.00024Z\" fill=\"currentColor\"/></svg>",
    ok: "<svg width=\"16\" height=\"16\" viewBox=\"0 0 14 14\" fill=\"none\" aria-hidden=\"true\"><path d=\"M7 0.5C10.5903 0.5 13.5 3.40974 13.5 7C13.5 10.5903 10.5903 13.5 7 13.5C3.40974 13.5 0.5 10.5903 0.5 7C0.5 3.40974 3.40974 0.5 7 0.5Z\" stroke=\"currentColor\"/><path d=\"M10.2266 3.98404C9.93403 3.77076 9.52388 3.83638 9.3106 4.12896L6.04575 8.6188L4.62114 7.19419C4.36411 6.93716 3.94849 6.93716 3.69419 7.19419C3.43989 7.45122 3.43716 7.86685 3.69419 8.12115L5.66294 10.0899C5.79966 10.2266 5.9856 10.295 6.177 10.2813C6.36841 10.2676 6.54341 10.1692 6.65552 10.0133L10.3715 4.90005C10.5848 4.60747 10.5192 4.19732 10.2266 3.98404Z\" fill=\"currentColor\"/></svg>",
    warn: "<svg width=\"16\" height=\"16\" viewBox=\"0 0 14 14\" fill=\"none\" aria-hidden=\"true\"><path d=\"M7 1.5C7.23873 1.5 7.4375 1.62034 7.53223 1.7793L13.4375 11.7793C13.5238 11.9254 13.5212 12.0967 13.4277 12.2402C13.331 12.3889 13.1371 12.4998 12.9062 12.5H1.09375C0.862866 12.4998 0.669045 12.3889 0.572266 12.2402C0.490475 12.1146 0.478154 11.9675 0.53418 11.835L0.5625 11.7793L6.4668 1.7793L6.46777 1.78027C6.56233 1.62096 6.76091 1.5 7 1.5Z\" stroke=\"currentColor\"/><path d=\"M6.99994 9.8C6.58513 9.8 6.25 10.1575 6.25 10.6C6.25 11.0425 6.58513 11.4 6.99994 11.4C7.41475 11.4 7.74988 11.0425 7.74988 10.6C7.74988 10.1575 7.41475 9.8 6.99994 9.8ZM6.9976 5C6.57217 5.00142 6.23365 5.38833 6.26406 5.8425L6.43748 8.4425C6.45858 8.755 6.70465 9 6.9976 9C7.29288 9 7.53661 8.7575 7.55771 8.4425L7.73113 5.8425C7.76154 5.38833 7.42536 5.00142 6.9976 5Z\" fill=\"currentColor\"/></svg>",
    fail: "<svg width=\"16\" height=\"16\" viewBox=\"0 0 14 14\" fill=\"none\" aria-hidden=\"true\"><path d=\"M6.99805 0.500244C10.5883 0.500244 13.498 3.40998 13.498 7.00024C13.498 10.5905 10.5883 13.5002 6.99805 13.5002C3.40778 13.5002 0.498047 10.5905 0.498047 7.00024C0.498047 3.40998 3.40778 0.500244 6.99805 0.500244Z\" stroke=\"currentColor\"/><path d=\"M4.56631 4.56631C4.82334 4.30928 5.23896 4.30928 5.49326 4.56631L6.99717 6.07021L8.50107 4.56631C8.75811 4.30928 9.17373 4.30928 9.42803 4.56631C9.68232 4.82334 9.68506 5.23896 9.42803 5.49326L7.92412 6.99717L9.42803 8.50107C9.68506 8.75811 9.68506 9.17373 9.42803 9.42803C9.171 9.68232 8.75537 9.68506 8.50107 9.42803L6.99717 7.92412L5.49326 9.42803C5.23623 9.68506 4.82061 9.68506 4.56631 9.42803C4.31201 9.171 4.30928 8.75537 4.56631 8.50107L6.07021 6.99717L4.56631 5.49326C4.30928 5.23623 4.30928 4.82061 4.56631 4.56631Z\" fill=\"currentColor\"/></svg>",
  };
  const CHEV = (dir) => `<svg width="11" height="7" viewBox="0 0 11 7" fill="none" aria-hidden="true"${dir === 'up' ? ' style="transform:rotate(180deg)"' : ''}><path d="M10 1L5.5 5L1 1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  const LOGO = '<span class="st-logo"><img alt="" src="assets/logo-mark.svg" style="left:0;top:0;width:24.038px;height:24.998px"><img alt="" src="assets/logo-text.svg" style="left:30.774px;top:4.18px;width:75.226px;height:16.643px"></span>';
  // Nota: antes e durante as tarefas não se usa o ícone de informação, que é o mesmo do botão Overview e podia servir de pista.
  const alert = (kind, html) => `<div class="al al-${kind}"><span class="ai">${AL_ICON[kind]}</span><div class="al-body">${html}</div></div>`;

  function page(inner, opts = {}) {
    const test = IS_TEST ? `<span class="badge badge-warn">${t('testMode')}</span>` : '';
    app.innerHTML = `
      <div class="app">
        <header class="st-top">
          <div class="st-left">${LOGO}<span class="st-div"></span><span class="st-name">${t('brand')}</span>${test}</div>
          ${opts.noLang ? '' : `<button class="st-act" id="lang" type="button">${t('langSwitch')}</button>`}
        </header>
        <main class="page"><div class="card${opts.wide ? ' wide' : ''}${opts.cls ? ' ' + opts.cls : ''}">${inner}</div></main>
      </div>`;
    const lb = document.getElementById('lang');
    if (lb) lb.onclick = () => { state.lang = state.lang === 'pt' ? 'en' : 'pt'; document.documentElement.lang = state.lang; current && current(); };
    window.scrollTo(0, 0);
  }

  /* ---------------- ecrãs ---------------- */
  function showSmall() {
    current = showSmall;
    page(`<h1>${t('smallTitle')}</h1><p class="lead">${t('smallP')}</p>`);
  }

  function showWelcome() {
    current = showWelcome;
    page(`
      <p class="eyebrow">${t('welcomeEyebrow')}</p>
      <h1>${t('welcomeTitle')}</h1>
      <p class="lead">${t('welcomeP1')}</p>
      <p class="lead">${t('welcomeP2')}</p>
      <p class="note">${t('welcomeTime')}</p>
      <div class="actions"><button class="button primary" id="go">${t('start')}</button></div>`);
    document.getElementById('go').onclick = showForm;
  }

  const draft = { name: '', role: '', freq: '', goesBack: '' };

  function radios(name, labels, values, selected, cols = 2) {
    return `<div class="opts${cols === 1 ? ' one' : cols === 3 ? ' three' : ''}" role="radiogroup">` + labels.map((l, i) =>
      `<label class="rb"><input type="radio" name="${name}" value="${esc(values[i])}" ${selected === values[i] ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('') + '</div>';
  }

  function showForm() {
    current = showForm;
    page(`
      <p class="eyebrow">${t('formEyebrow')}</p>
      <h1>${t('formTitle')}</h1>
      <form id="f" novalidate>
        <div class="q"><label for="name">${t('name')} <span class="opt">(${t('optional')})</span></label><input class="fld-input" type="text" id="name" autocomplete="name" value="${esc(draft.name)}"></div>
        <div class="q"><label for="role">${t('role')} <span class="req">*</span></label><input class="fld-input" type="text" id="role" autocomplete="organization-title" placeholder="${t('roleHint')}" value="${esc(draft.role)}"></div>
        <div class="q"><span class="qlabel">${t('freq')} <span class="req">*</span></span>${radios('freq', t('freqs'), FREQ, draft.freq)}</div>
        <div class="q"><span class="qlabel">${t('back')} <span class="opt">(${t('optional')})</span></span>${radios('goesback', t('backs'), BACK, draft.goesBack, 3)}</div>
        <p class="err" id="err"></p>
        <div class="actions"><button class="button primary" type="submit">${t('next')}</button></div>
      </form>`);
    const f = document.getElementById('f');
    const sync = () => {
      draft.name = f.querySelector('#name').value;
      draft.role = f.querySelector('#role').value;
      draft.freq = (f.querySelector('input[name=freq]:checked') || {}).value || '';
      draft.goesBack = (f.querySelector('input[name=goesback]:checked') || {}).value || '';
      document.getElementById('err').textContent = '';
    };
    f.addEventListener('input', sync);
    f.addEventListener('change', sync);
    f.onsubmit = (e) => {
      e.preventDefault(); sync();
      // obrigatórias: função e frequência; o nome e a pergunta sobre voltar à informação são opcionais
      const missing = !draft.role.trim() || !draft.freq;
      if (missing) { document.getElementById('err').textContent = t('required'); return; }
      state.participant = { name: draft.name.trim(), role: draft.role.trim(), freq: draft.freq, goes_back: draft.goesBack };
      record('participant', Object.assign({}, state.participant, env(), { order: state.order.join('') }));
      showIntro();
    };
  }

  function showIntro() {
    current = showIntro;
    page(`
      <p class="eyebrow">${t('introEyebrow')}</p>
      <h1>${t('introTitle')}</h1>
      <ol class="steps">${t('introSteps').map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      <div class="actions"><button class="button primary" id="go">${t('introGo')}</button></div>`);
    document.getElementById('go').onclick = showTask;
  }

  // durante as tarefas só aparece o número da tarefa; as letras das versões só aparecem na ordenação final
  const taskLabel = () => t('taskN')(state.index + 1);
  const taskText = (key) => t('tasks')[KT.OPTIONS[key].scenario];

  function showTask() {
    current = showTask;
    const key = state.order[state.index];
    page(`
      <p class="eyebrow-row"><span class="badge">${taskLabel()}</span></p>
      <h2>${t('taskShort')}</h2>
      <div class="taskcard"><p>${taskText(key)}</p></div>
      <div class="actions"><button class="button primary" id="go">${t('go')}</button></div>`, { noLang: true });
    document.getElementById('go').onclick = startTrial;
  }

  /* ---------------- tarefa com tracking ---------------- */
  function startTrial() {
    current = null;
    const key = state.order[state.index];
    app.innerHTML = `
      <div class="trial">
        <div class="trial-bar">
          <span class="badge">${taskLabel()}</span>
          <span class="task" title="${esc(taskText(key))}">${taskText(key)}</span>
          <button class="button ghost sm" id="giveup" type="button">${t('giveUp')}</button>
        </div>
        <div class="stage-wrap" id="wrap"><div class="stage-scaler" id="scaler">${KT.render(key, 'task')}</div></div>
      </div>`;
    const wrap = document.getElementById('wrap');
    const scaler = document.getElementById('scaler');
    let stage = scaler.firstElementChild;
    KT.wire(stage);

    const tr = { option: key, position: state.index + 1, clicks: [], start: null, ended: false, hoverTarget: null, scale: 1 };

    const fit = () => {
      const W = wrap.clientWidth, H = wrap.clientHeight;
      const s = Math.min(W / 1600, H / 1024, 1.25);
      tr.scale = s;
      scaler.style.transform = `scale(${s})`;
      scaler.style.left = Math.round((W - 1600 * s) / 2) + 'px';
      scaler.style.top = Math.round((H - 1024 * s) / 2) + 'px';
    };
    fit();
    addEventListener('resize', fit);

    const now = () => (performance.now() - tr.start) / 1000;

    const onHover = (e) => {
      if (tr.start == null || tr.ended || tr.hoverTarget != null) return;
      const el = e.target.closest && e.target.closest('[data-el="target"]');
      if (el) tr.hoverTarget = now();
    };

    const onClick = (e) => {
      if (tr.start == null || tr.ended) { e.preventDefault(); e.stopPropagation(); return; }
      const rect = stage.getBoundingClientRect();
      const hit = e.target.closest && e.target.closest('[data-el]');
      const el = hit ? hit.dataset.el : 'background';
      const ok = el === 'target'; // o único caminho para a página de informação é o botão Overview
      tr.clicks.push({
        n: tr.clicks.length + 1, t: r2(now()),
        x: Math.round((e.clientX - rect.left) / tr.scale), y: Math.round((e.clientY - rect.top) / tr.scale),
        el, ok,
      });
      if (ok) { e.preventDefault(); e.stopPropagation(); finish('encontrou_botao'); }
    };

    scaler.addEventListener('click', onClick, true);
    scaler.addEventListener('mouseover', onHover, true);
    document.getElementById('giveup').onclick = () => finish('desistiu');

    let timer = null;
    // o tempo só começa quando o ecrã já está desenhado, com as fontes carregadas
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        tr.start = performance.now();
        timer = setTimeout(() => finish('tempo_esgotado'), (CFG.TIME_LIMIT_S || 60) * 1000);
      }));
    });

    function finish(result) {
      if (tr.ended || tr.start == null) return;
      tr.ended = true;
      const elapsed = now();
      clearTimeout(timer);
      removeEventListener('resize', fit);
      document.getElementById('giveup').disabled = true;

      const success = result === 'encontrou_botao';
      const first = tr.clicks[0];
      const data = {
        name: state.participant.name, role: state.participant.role,
        option: key, design: KT.OPTIONS[key].design, scenario: KT.OPTIONS[key].scenario,
        position: tr.position, first: tr.position === 1,
        result,
        t_overview: success ? tr.clicks[tr.clicks.length - 1].t : null,
        t_total: r2(elapsed),
        t_first_click: first ? first.t : null,
        first_click_el: first ? first.el : '',
        first_click_ok: first ? first.ok : false,
        clicks_total: tr.clicks.length,
        clicks_wrong: tr.clicks.filter((c) => !c.ok).length,
        t_first_hover_target: r2(tr.hoverTarget),
        scale: r2(tr.scale),
        viewport: innerWidth + 'x' + innerHeight,
        clicks: tr.clicks,
      };
      record('trial', data);

      if (success) {
        // mostra a página de informação dessa versão, como na aplicação real
        scaler.innerHTML = KT.render(key, 'overview');
        stage = scaler.firstElementChild;
      }
      const last = state.index === state.order.length - 1;
      const msg = success ? t('found') : result === 'desistiu' ? t('gaveUp') : t('timeout');
      // pop-up no centro, à frente de tudo, com o resto escurecido
      document.querySelector('.trial').insertAdjacentHTML('beforeend', `
        <div class="scrim"></div>
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="mo-t">
          <div class="mo-head">
            ${success ? `<span class="mo-ic ok">${AL_ICON.ok}</span>` : ''}
            <div><p class="mo-title" id="mo-t">${msg}</p><p class="mo-sub">${t('taskDone')(state.index + 1)}</p></div>
          </div>
          <div class="mo-actions"><button class="button primary" id="next" type="button">${last ? t('toRanking') : t('nextTask')}</button></div>
        </div>`);
      const nb = document.getElementById('next');
      nb.focus();
      nb.onclick = () => {
        state.index++;
        if (state.index < state.order.length) showTask(); else showRanking();
      };
    }
  }

  /* ---------------- ordenação ---------------- */
  // recorte do ecrã que aparece em cada cartão: título (com o X), metadados e wizard.
  // A escala acompanha a largura do cartão, até 0,9 do tamanho real.
  const MINI = { x: 529, y: 84, w: 1060, h: 178, max: 0.9 };
  // todos os cartões com o mesmo ecrã (Mapping Rules de um outbound, 4 passos feitos), para só o botão mudar
  const RANK_SCENARIO = 'review';
  const EXPAND = '<svg width="12" height="14" viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M32 32C14.3 32 0 46.3 0 64l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zM64 352c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM448 352c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96z"/></svg>';
  const XMARK = '<svg width="14" height="16" viewBox="0 0 384 512" aria-hidden="true"><path fill="currentColor" d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg>';

  // ecrã completo de uma versão, por cima de tudo, com o fundo escurecido
  function openZoom(key, opener) {
    const box = document.createElement('div');
    box.innerHTML = `
      <div class="scrim lb-scrim"></div>
      <div class="lightbox" role="dialog" aria-modal="true" aria-labelledby="lb-t">
        <div class="lb-head"><p class="lb-title" id="lb-t">${t('version')} ${key}</p>
          <button type="button" class="lb-close" aria-label="${t('close')}" title="${t('close')}">${XMARK}</button></div>
        <div class="lb-frame"><div class="lb-scaler">${KT.render(key, 'task', RANK_SCENARIO)}</div></div>
      </div>`;
    document.body.appendChild(box);
    const frame = box.querySelector('.lb-frame');
    const scaler = box.querySelector('.lb-scaler');
    const closeBtn = box.querySelector('.lb-close');
    const fit = () => {
      const s = Math.min((innerWidth - 82) / 1600, (innerHeight - 126) / 1024, 1);
      frame.style.width = Math.floor(1600 * s) + 'px';
      frame.style.height = Math.floor(1024 * s) + 'px';
      scaler.style.transform = `scale(${s})`;
    };
    const close = () => {
      removeEventListener('resize', fit);
      document.removeEventListener('keydown', onKey, true);
      document.documentElement.classList.remove('no-scroll');
      box.remove();
      if (opener && document.body.contains(opener)) opener.focus();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); } // o foco fica dentro da janela
    };
    fit();
    addEventListener('resize', fit);
    document.addEventListener('keydown', onKey, true);
    document.documentElement.classList.add('no-scroll');
    box.querySelector('.lb-scrim').onclick = close;
    closeBtn.onclick = close;
    closeBtn.focus();
  }
  const GRIP = '<svg width="10" height="16" viewBox="0 0 10 16" aria-hidden="true"><g fill="currentColor"><circle cx="2" cy="2" r="1.6"/><circle cx="8" cy="2" r="1.6"/><circle cx="2" cy="8" r="1.6"/><circle cx="8" cy="8" r="1.6"/><circle cx="2" cy="14" r="1.6"/><circle cx="8" cy="14" r="1.6"/></g></svg>';

  function showRanking() {
    current = showRanking;
    page(`
      <p class="eyebrow">${t('rankEyebrow')}</p>
      <h1>${t('rankTitle')}</h1>
      <p class="lead">${t('rankP')}</p>
      <p class="hint"><span class="hint-grip">${GRIP}</span>${t('rankHint')}</p>
      <p class="rank-end top">${CHEV('up')}${t('rankTop')}</p>
      <ol class="rank-list" id="list"></ol>
      <hr class="sep">
      <div class="q"><label for="why">${t('why')} <span class="opt">(${t('optional')})</span></label><textarea class="fld-input" id="why">${esc(state.why)}</textarea></div>
      <div class="actions"><button class="button primary" id="fin">${t('finish')}</button></div>`, { wide: true, cls: 'rank' });

    const list = document.getElementById('list');
    const why = document.getElementById('why');
    why.oninput = () => { state.why = why.value; };

    // só a lista é redesenhada quando a ordem muda, para a página não saltar
    function drawList(moved) {
      list.innerHTML = state.ranking.map((k, i) => `
        <li class="rank-item${k === moved ? ' moved' : ''}" draggable="true" data-key="${k}" tabindex="0">
          <span class="rank-grip">${GRIP}</span>
          <span class="rank-pos">${i + 1}</span>
          <div class="rank-body">
            <div class="rank-head"><span class="rank-name">${t('version')} ${k}</span>
              <button type="button" class="rank-zoom" data-zoom="${k}">${EXPAND}<span>${t('zoom')}</span></button></div>
            <div class="mini" data-zoom="${k}" title="${t('zoom')}"><div class="mini-in">${KT.render(k, 'task', RANK_SCENARIO)}</div></div>
          </div>
          <div class="rank-move">
            <button type="button" data-move="-1" aria-label="${t('up')}" title="${t('up')}" ${i === 0 ? 'disabled' : ''}>${CHEV('up')}</button>
            <button type="button" data-move="1" aria-label="${t('down')}" title="${t('down')}" ${i === state.ranking.length - 1 ? 'disabled' : ''}>${CHEV('down')}</button>
          </div>
        </li>`).join('');
      sizeMinis();
      bind();
    }

    // o recorte ocupa toda a largura livre do cartão
    function sizeMinis() {
      if (!document.body.contains(list)) { removeEventListener('resize', sizeMinis); return; }
      const first = list.querySelector('.rank-body');
      if (!first) return;
      const s = Math.min(MINI.max, (first.clientWidth - 2) / MINI.w);
      list.querySelectorAll('.mini').forEach((m) => {
        m.style.width = Math.round(MINI.w * s) + 2 + 'px';
        m.style.height = Math.round(MINI.h * s) + 2 + 'px';
        m.firstElementChild.style.transform = `scale(${s}) translate(${-MINI.x}px,${-MINI.y}px)`;
      });
    }
    addEventListener('resize', sizeMinis);

    const move = (key, d) => {
      const i = state.ranking.indexOf(key); const j = i + d;
      if (j < 0 || j > state.ranking.length - 1) return;
      [state.ranking[i], state.ranking[j]] = [state.ranking[j], state.ranking[i]];
      drawList(key);
      const btn = list.querySelector(`.rank-item[data-key="${key}"] [data-move="${d}"]`);
      (btn && !btn.disabled ? btn : list.querySelector(`.rank-item[data-key="${key}"]`)).focus();
    };

    let dragKey = null;
    const clearDrop = () => list.querySelectorAll('.drop-before, .drop-after').forEach((n) => n.classList.remove('drop-before', 'drop-after'));
    const isAfter = (li, e) => { const r = li.getBoundingClientRect(); return e.clientY > r.top + r.height / 2; };

    function bind() {
      list.querySelectorAll('[data-zoom]').forEach((z) => {
        z.onclick = (e) => { e.stopPropagation(); openZoom(z.dataset.zoom, z.closest('.rank-item').querySelector('.rank-zoom')); };
      });
      list.querySelectorAll('[data-move]').forEach((b) => {
        b.onclick = () => move(b.closest('.rank-item').dataset.key, Number(b.dataset.move));
      });
      list.querySelectorAll('.rank-item').forEach((li) => {
        li.addEventListener('dragstart', (e) => {
          dragKey = li.dataset.key;
          e.dataTransfer.effectAllowed = 'move';
          try { e.dataTransfer.setData('text/plain', dragKey); } catch (x) { /* ok */ }
          requestAnimationFrame(() => { li.classList.add('dragging'); list.classList.add('is-dragging'); });
        });
        li.addEventListener('dragend', () => { dragKey = null; li.classList.remove('dragging'); list.classList.remove('is-dragging'); clearDrop(); });
        // linha a mostrar onde o cartão vai cair: por cima ou por baixo deste
        li.addEventListener('dragover', (e) => {
          if (!dragKey) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          clearDrop();
          if (li.dataset.key !== dragKey) li.classList.add(isAfter(li, e) ? 'drop-after' : 'drop-before');
        });
        li.addEventListener('drop', (e) => {
          e.preventDefault();
          const to = li.dataset.key;
          const from = dragKey;
          clearDrop();
          if (!from || from === to) return;
          const arr = state.ranking.filter((k) => k !== from);
          arr.splice(arr.indexOf(to) + (isAfter(li, e) ? 1 : 0), 0, from);
          state.ranking = arr;
          drawList(from);
        });
        li.addEventListener('keydown', (e) => {
          if (e.target !== li) return;
          if (e.key === 'ArrowUp') { e.preventDefault(); move(li.dataset.key, -1); }
          if (e.key === 'ArrowDown') { e.preventDefault(); move(li.dataset.key, 1); }
        });
      });
    }
    list.addEventListener('dragleave', (e) => { if (!list.contains(e.relatedTarget)) clearDrop(); });
    drawList(null);

    document.getElementById('fin').onclick = () => {
      record('ranking', {
        name: state.participant.name, role: state.participant.role,
        ranking: state.ranking.slice(),
        why: state.why.trim(),
        total_s: Math.round((Date.now() - state.t0) / 1000),
      });
      showDone();
    };
  }

  /* ---------------- fim ---------------- */
  function showDone() {
    current = showDone;
    page(`
      <h1>${t('thanksTitle')}</h1>
      <p class="lead">${t('thanksP')}</p>
      <div id="status"></div>`);
    updateStatus();
  }

  function downloadLog() {
    const blob = new Blob([JSON.stringify(state.log, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `estudo-overview-${state.session}.json`;
    document.body.appendChild(a); a.click(); a.remove();
  }

  function updateStatus() {
    const box = document.getElementById('status');
    if (!box) return;
    let html;
    if (!CFG.SHEETS_URL) {
      html = `${alert('info', t('noUrl'))}<div class="actions"><button class="button ghost" id="dl" type="button">${t('download')}</button></div>`;
    } else if (!queue.length) {
      html = alert('ok', t('sent'));
    } else if (flushing) {
      html = alert('info', t('sending'));
    } else {
      html = `${alert('fail', t('sendFail'))}<div class="actions"><button class="button ghost" id="dl" type="button">${t('download')}</button><button class="button primary" id="retry" type="button">${t('retry')}</button></div>`;
    }
    box.innerHTML = html;
    const dl = document.getElementById('dl'); if (dl) dl.onclick = downloadLog;
    const rt = document.getElementById('retry'); if (rt) rt.onclick = flush;
  }

  /* ---------------- pré-visualização de um ecrã: ?ecra=A, ?ecra=A-overview ou ?ecra=A-final (ecrã da ordenação) ---------------- */
  function showPreview(spec) {
    const [k, pg] = spec.toUpperCase().split('-');
    const key = LETTERS.includes(k) ? k : 'A';
    const pageName = pg === 'OVERVIEW' ? 'overview' : 'task';
    app.innerHTML = `<div class="preview"><div class="stage-scaler" id="scaler">${KT.render(key, pageName, pg === 'FINAL' ? RANK_SCENARIO : null)}</div></div>`;
    const scaler = document.getElementById('scaler');
    KT.wire(scaler.firstElementChild);
    const fit = () => {
      const s = params.has('real') ? 1 : Math.min(innerWidth / 1600, innerHeight / 1024);
      scaler.style.transform = `scale(${s})`;
      scaler.style.left = Math.round((innerWidth - 1600 * s) / 2) + 'px';
      scaler.style.top = Math.round((innerHeight - 1024 * s) / 2) + 'px';
    };
    fit(); addEventListener('resize', fit);
  }

  /* ---------------- arranque ---------------- */
  document.documentElement.lang = state.lang;
  if (params.get('ecra')) { showPreview(params.get('ecra')); return; }
  const tooSmall = innerWidth < 1000 || (matchMedia && matchMedia('(pointer: coarse)').matches && !matchMedia('(pointer: fine)').matches);
  if (tooSmall) showSmall(); else showWelcome();
  if (queue.length) flush(); // respostas antigas por enviar neste browser
})();
