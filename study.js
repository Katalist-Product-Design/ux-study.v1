/*
 * Fluxo do estudo: boas-vindas, questionário inicial, 4 tarefas (uma por
 * versão, por ordem contrabalançada), ordenação final e agradecimento.
 * Todos os cliques e tempos são medidos aqui e enviados para o Google Sheets.
 */
(function () {
  const CFG = window.STUDY_CONFIG || {};
  const KT = window.KT;
  const params = new URLSearchParams(location.search);
  const IS_TEST = params.has('teste') || params.has('test');
  const LETTERS = ['A', 'B', 'C', 'D'];
  // quadrado latino equilibrado (Williams): cada versão aparece uma vez em cada
  // posição e cada versão vem logo a seguir a cada outra o mesmo número de vezes
  const ORDERS = [['A', 'B', 'D', 'C'], ['B', 'C', 'A', 'D'], ['C', 'D', 'B', 'A'], ['D', 'A', 'C', 'B']];

  /* ---------------- textos PT / EN ---------------- */
  const TEAMS = ['System Integrator', 'Customer Onboarding', 'Operational Support', 'Sales', 'Marketing', 'Produto / Design', 'Desenvolvimento', 'Outra'];
  const FREQ = ['Várias vezes por semana', 'Algumas vezes por mês', 'Raramente', 'Nunca'];
  const TENURE = ['Menos de 3 meses', '3 a 12 meses', 'Mais de 1 ano'];

  const T = {
    pt: {
      brand: 'Estudo do botão Overview',
      langSwitch: 'English',
      testMode: 'Modo de teste',
      welcomeEyebrow: 'Estudo de usabilidade',
      welcomeTitle: 'Ajuda-nos a escolher o melhor design',
      welcomeP1: 'Vais ver 4 versões de um ecrã da Katalist. Em cada uma pedimos-te uma tarefa simples. No fim, ordenas as versões pela tua preferência.',
      welcomeP2: 'Estamos a testar o design, não a ti. Não há respostas certas nem erradas.',
      welcomeTime: 'Demora cerca de 5 minutos. Usa o browser com a janela maximizada.',
      start: 'Começar',
      formEyebrow: 'Passo 1 de 3',
      formTitle: 'Antes de começar',
      name: 'Nome',
      team: 'Equipa',
      teams: ['System Integrator', 'Customer Onboarding', 'Operational Support', 'Sales', 'Marketing', 'Produto / Design', 'Desenvolvimento', 'Outra'],
      teamOther: 'Qual?',
      freq: 'Com que frequência crias ou editas data flows?',
      freqs: FREQ,
      tenure: 'Há quanto tempo usas a Katalist?',
      tenures: TENURE,
      next: 'Continuar',
      required: 'Responde a todas as perguntas para continuar.',
      introEyebrow: 'Passo 2 de 3',
      introTitle: 'Como funciona',
      introSteps: [
        'Vais ver o mesmo ecrã em 4 versões, uma de cada vez.',
        'Antes de cada versão aparece a tarefa. Lê com calma e carrega em "Começar".',
        'Depois clica onde achas que deves clicar, como farias no dia a dia.',
        'Se não encontrares, carrega em "Não encontro". Não há problema nenhum.',
      ],
      introGo: 'Ver a primeira versão',
      version: 'Versão',
      of: 'de',
      task: 'Estás a configurar o data flow Party To AS400. Precisas de voltar à página de informação do data flow. Onde clicarias?',
      taskShort: 'Tarefa',
      go: 'Começar',
      giveUp: 'Não encontro',
      found: 'Chegaste à página de informação do data flow.',
      gaveUp: 'Sem problema. Vamos à próxima versão.',
      timeout: 'O tempo para esta versão acabou. Vamos à próxima.',
      nextVersion: 'Próxima versão',
      toRanking: 'Continuar',
      rankEyebrow: 'Passo 3 de 3',
      rankTitle: 'Qual das versões preferes?',
      rankP: 'Ordena as versões da que mais gostarias de usar (em cima) para a que menos gostarias (em baixo). Arrasta os cartões ou usa as setas.',
      up: 'Subir', down: 'Descer',
      whyFirst: 'Porque é que a versão em 1.º lugar ficou em primeiro? (opcional)',
      whyLast: 'Porque é que a versão em último lugar ficou em último? (opcional)',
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
      brand: 'Overview button study',
      langSwitch: 'Português',
      testMode: 'Test mode',
      welcomeEyebrow: 'Usability study',
      welcomeTitle: 'Help us choose the best design',
      welcomeP1: 'You will see 4 versions of a Katalist screen. In each one we ask you to do a simple task. At the end, you rank the versions by preference.',
      welcomeP2: 'We are testing the design, not you. There are no right or wrong answers.',
      welcomeTime: 'It takes about 5 minutes. Please keep your browser window maximised.',
      start: 'Start',
      formEyebrow: 'Step 1 of 3',
      formTitle: 'Before we start',
      name: 'Name',
      team: 'Team',
      teams: ['System Integrator', 'Customer Onboarding', 'Operational Support', 'Sales', 'Marketing', 'Product / Design', 'Development', 'Other'],
      teamOther: 'Which one?',
      freq: 'How often do you create or edit data flows?',
      freqs: ['Several times a week', 'A few times a month', 'Rarely', 'Never'],
      tenure: 'How long have you been using Katalist?',
      tenures: ['Less than 3 months', '3 to 12 months', 'More than 1 year'],
      next: 'Continue',
      required: 'Please answer every question to continue.',
      introEyebrow: 'Step 2 of 3',
      introTitle: 'How it works',
      introSteps: [
        'You will see the same screen in 4 versions, one at a time.',
        'Before each version you will see the task. Read it and press "Start".',
        'Then click where you think you should, as you would in your daily work.',
        'If you cannot find it, press "I can\'t find it". That is perfectly fine.',
      ],
      introGo: 'See the first version',
      version: 'Version',
      of: 'of',
      task: 'You are setting up the data flow Party To AS400. You need to go back to the data flow information page. Where would you click?',
      taskShort: 'Task',
      go: 'Start',
      giveUp: 'I can\'t find it',
      found: 'You reached the data flow information page.',
      gaveUp: 'No problem. Let\'s move to the next version.',
      timeout: 'Time is up for this version. Let\'s move to the next one.',
      nextVersion: 'Next version',
      toRanking: 'Continue',
      rankEyebrow: 'Step 3 of 3',
      rankTitle: 'Which version do you prefer?',
      rankP: 'Order the versions from the one you would most like to use (top) to the one you would least like to use (bottom). Drag the cards or use the arrows.',
      up: 'Move up', down: 'Move down',
      whyFirst: 'Why is the version in 1st place first? (optional)',
      whyLast: 'Why is the version in last place last? (optional)',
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
    ranking: shuffle(LETTERS.slice()),
    whyFirst: '',
    whyLast: '',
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
        <main class="page"><div class="card ${opts.wide ? 'wide' : ''}">${inner}</div></main>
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

  const draft = { name: '', team: '', teamOther: '', freq: '', tenure: '' };

  function radios(name, labels, values, selected, cols = 2) {
    return `<div class="opts ${cols === 1 ? 'one' : ''}" role="radiogroup">` + labels.map((l, i) =>
      `<label class="rb"><input type="radio" name="${name}" value="${esc(values[i])}" ${selected === values[i] ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('') + '</div>';
  }

  function showForm() {
    current = showForm;
    page(`
      <p class="eyebrow">${t('formEyebrow')}</p>
      <h1>${t('formTitle')}</h1>
      <form id="f" novalidate>
        <div class="q"><label for="name">${t('name')} <span class="req">*</span></label><input class="fld-input" type="text" id="name" autocomplete="name" value="${esc(draft.name)}"></div>
        <div class="q"><span class="qlabel">${t('team')} <span class="req">*</span></span>${radios('team', t('teams'), TEAMS, draft.team)}
          <input type="text" id="teamOther" class="fld-input other-input" placeholder="${t('teamOther')}" value="${esc(draft.teamOther)}" style="display:${draft.team === 'Outra' ? 'block' : 'none'}"></div>
        <div class="q"><span class="qlabel">${t('freq')} <span class="req">*</span></span>${radios('freq', t('freqs'), FREQ, draft.freq)}</div>
        <div class="q"><span class="qlabel">${t('tenure')} <span class="req">*</span></span>${radios('tenure', t('tenures'), TENURE, draft.tenure, 1)}</div>
        <p class="err" id="err"></p>
        <div class="actions"><button class="button primary" type="submit">${t('next')}</button></div>
      </form>`);
    const f = document.getElementById('f');
    const other = document.getElementById('teamOther');
    const sync = () => {
      draft.name = f.querySelector('#name').value;
      draft.team = (f.querySelector('input[name=team]:checked') || {}).value || '';
      draft.teamOther = other.value;
      draft.freq = (f.querySelector('input[name=freq]:checked') || {}).value || '';
      draft.tenure = (f.querySelector('input[name=tenure]:checked') || {}).value || '';
      other.style.display = draft.team === 'Outra' ? 'block' : 'none';
      document.getElementById('err').textContent = '';
    };
    f.addEventListener('input', sync);
    f.addEventListener('change', sync);
    f.onsubmit = (e) => {
      e.preventDefault(); sync();
      const missing = !draft.name.trim() || !draft.team || !draft.freq || !draft.tenure || (draft.team === 'Outra' && !draft.teamOther.trim());
      if (missing) { document.getElementById('err').textContent = t('required'); return; }
      state.participant = {
        name: draft.name.trim(), team: draft.team, teamOther: draft.team === 'Outra' ? draft.teamOther.trim() : '',
        freq: draft.freq, tenure: draft.tenure,
      };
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

  function versionLabel() {
    const key = state.order[state.index];
    return `${t('version')} ${key} · ${state.index + 1} ${t('of')} 4`;
  }

  function showTask() {
    current = showTask;
    page(`
      <p class="eyebrow-row"><span class="badge">${versionLabel()}</span></p>
      <h2>${t('taskShort')}</h2>
      <div class="taskcard"><p>${t('task')}</p></div>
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
          <span class="badge">${versionLabel()}</span>
          <span class="task" title="${esc(t('task'))}"><b>${t('taskShort')}:</b> ${t('task')}</span>
          <button class="button ghost sm" id="giveup" type="button">${t('giveUp')}</button>
        </div>
        <div class="stage-wrap" id="wrap"><div class="stage-scaler" id="scaler">${KT.render(key, 'connector')}</div></div>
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
      const el = (e.target.closest && e.target.closest('[data-el]')) ? e.target.closest('[data-el]').dataset.el : 'background';
      const ok = el === 'target' || el === 'back';
      tr.clicks.push({
        n: tr.clicks.length + 1, t: r2(now()),
        x: Math.round((e.clientX - rect.left) / tr.scale), y: Math.round((e.clientY - rect.top) / tr.scale),
        el, ok,
      });
      if (ok) { e.preventDefault(); e.stopPropagation(); finish(el === 'target' ? 'encontrou_botao' : 'encontrou_voltar'); }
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

      const success = result.startsWith('encontrou');
      const first = tr.clicks[0];
      const data = {
        name: state.participant.name, team: state.participant.team,
        option: key, design: KT.OPTIONS[key].design, position: tr.position, first: tr.position === 1,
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
      const last = state.index === 3;
      const msg = success ? t('found') : result === 'desistiu' ? t('gaveUp') : t('timeout');
      wrap.insertAdjacentHTML('beforeend', `
        <div class="blocker"></div>
        <div class="result" role="status">
          <p class="mo-title">${success ? `<span class="ai ok">${AL_ICON.ok}</span>` : ''}${msg}</p>
          <div class="mo-actions"><button class="button primary" id="next" type="button">${last ? t('toRanking') : t('nextVersion')}</button></div>
        </div>`);
      const nb = document.getElementById('next');
      nb.focus();
      nb.onclick = () => {
        state.index++;
        if (state.index < 4) showTask(); else showRanking();
      };
    }
  }

  /* ---------------- ordenação ---------------- */
  const MINI = { x: 529, y: 84, w: 1060, h: 178, s: 0.6 }; // título, metadados e wizard

  function showRanking() {
    current = showRanking;
    const items = state.ranking.map((k, i) => `
      <li class="rank-item" draggable="true" data-key="${k}" tabindex="0">
        <span class="rank-pos">${i + 1}</span>
        <div class="rank-body">
          <span class="rank-name">${t('version')} ${k}</span>
          <div class="mini" style="width:${MINI.w * MINI.s}px;height:${MINI.h * MINI.s}px">
            <div style="position:absolute;left:0;top:0;transform:scale(${MINI.s}) translate(${-MINI.x}px,${-MINI.y}px);transform-origin:0 0">${KT.render(k, 'connector')}</div>
          </div>
        </div>
        <div class="rank-move">
          <button type="button" data-move="-1" aria-label="${t('up')}" title="${t('up')}" ${i === 0 ? 'disabled' : ''}>${CHEV('up')}</button>
          <button type="button" data-move="1" aria-label="${t('down')}" title="${t('down')}" ${i === 3 ? 'disabled' : ''}>${CHEV('down')}</button>
        </div>
      </li>`).join('');
    page(`
      <p class="eyebrow">${t('rankEyebrow')}</p>
      <h1>${t('rankTitle')}</h1>
      <p class="lead">${t('rankP')}</p>
      <ol class="rank-list" id="list">${items}</ol>
      <div class="q"><label for="wf">${t('whyFirst')}</label><textarea class="fld-input" id="wf">${esc(state.whyFirst)}</textarea></div>
      <div class="q"><label for="wl">${t('whyLast')}</label><textarea class="fld-input" id="wl">${esc(state.whyLast)}</textarea></div>
      <div class="actions"><button class="button primary" id="fin">${t('finish')}</button></div>`, { wide: true });

    const list = document.getElementById('list');
    const wf = document.getElementById('wf');
    const wl = document.getElementById('wl');
    wf.oninput = () => { state.whyFirst = wf.value; };
    wl.oninput = () => { state.whyLast = wl.value; };

    const move = (key, d) => {
      const i = state.ranking.indexOf(key); const j = i + d;
      if (j < 0 || j > 3) return;
      [state.ranking[i], state.ranking[j]] = [state.ranking[j], state.ranking[i]];
      showRanking();
      const btn = document.querySelector(`.rank-item[data-key="${key}"] [data-move="${d}"]`);
      (btn && !btn.disabled ? btn : document.querySelector(`.rank-item[data-key="${key}"]`)).focus();
    };
    list.querySelectorAll('[data-move]').forEach((b) => {
      b.onclick = () => move(b.closest('.rank-item').dataset.key, Number(b.dataset.move));
    });

    let dragKey = null;
    list.querySelectorAll('.rank-item').forEach((li) => {
      li.addEventListener('dragstart', (e) => { dragKey = li.dataset.key; li.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', dragKey); } catch (x) { /* ok */ } });
      li.addEventListener('dragend', () => { li.classList.remove('dragging'); list.querySelectorAll('.over').forEach((n) => n.classList.remove('over')); });
      li.addEventListener('dragover', (e) => { e.preventDefault(); li.classList.add('over'); });
      li.addEventListener('dragleave', () => li.classList.remove('over'));
      li.addEventListener('drop', (e) => {
        e.preventDefault();
        const to = li.dataset.key;
        if (!dragKey || dragKey === to) return;
        const arr = state.ranking.filter((k) => k !== dragKey);
        const idx = arr.indexOf(to);
        const fromIdx = state.ranking.indexOf(dragKey);
        const toIdx = state.ranking.indexOf(to);
        arr.splice(fromIdx < toIdx ? idx + 1 : idx, 0, dragKey);
        state.ranking = arr;
        showRanking();
      });
      li.addEventListener('keydown', (e) => {
        if (e.target !== li) return;
        if (e.key === 'ArrowUp') { e.preventDefault(); move(li.dataset.key, -1); }
        if (e.key === 'ArrowDown') { e.preventDefault(); move(li.dataset.key, 1); }
      });
    });

    document.getElementById('fin').onclick = () => {
      record('ranking', {
        name: state.participant.name, team: state.participant.team,
        ranking: state.ranking.slice(), why_first: state.whyFirst.trim(), why_last: state.whyLast.trim(),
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

  /* ---------------- pré-visualização de um ecrã: ?ecra=A ou ?ecra=A-overview ---------------- */
  function showPreview(spec) {
    const [k, pg] = spec.toUpperCase().split('-');
    const key = LETTERS.includes(k) ? k : 'A';
    const pageName = pg === 'OVERVIEW' ? 'overview' : 'connector';
    app.innerHTML = `<div class="preview"><div class="stage-scaler" id="scaler">${KT.render(key, pageName)}</div></div>`;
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
