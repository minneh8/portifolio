/* ==========================================================================
   app.js — lógica do front-end (Vanilla JS ES6+)
   --------------------------------------------------------------------------
   COMO FUNCIONA
   1. Tenta buscar projetos, competências e perfil na API (backend/).
   2. Se a API estiver offline (ex.: você abriu só o index.html), usa o
      FALLBACK_* logo abaixo, então o site nunca fica vazio.

   COMO ADICIONAR UM PROJETO
   - Com o back-end: edite backend/src/data/index.ts.
   - Sem o back-end: copie um objeto de FALLBACK_PROJECTS e edite.
   - Para uma nova categoria de filtro: inclua o botão em index.html
     (data-filter="Nome") e use o mesmo nome em `categories` do projeto.
   ========================================================================== */
(() => {
  'use strict';

  /* Se o site é servido pelo Express (porta 3333), a API é relativa.
     Em qualquer outro caso (Live Server, file://), aponta para o back-end local.
     Em produção, troque pela URL da sua API, ex.: 'https://api.seudominio.com'. */
  const API_BASE = location.port === '3333' ? '' : 'http://localhost:3333';
  const EMAIL = 'lucasminneh270508@gmail.com';

  /* ---------------- Dados de fallback (espelham backend/src/data) ---------------- */
  const FALLBACK_PROJECTS = [
    {
      id: 'glaux', title: 'Glaux', subtitle: 'Plataforma de apoio aos estudos', status: 'Em andamento',
      description: 'Plataforma web full stack para organização da rotina universitária. Usa uma arquitetura de multiagentes de IA que analisam datas e conteúdos da plataforma da faculdade para gerar questões personalizadas de estudo.',
      architecture: 'Cada agente tem uma responsabilidade única. Um agente lê datas e prazos (provas, entregas) e define o que estudar primeiro. Outro lê os conteúdos publicados na plataforma da faculdade e extrai os tópicos. Um terceiro cruza as duas informações e gera questões sob medida para o aluno. As etapas se comunicam por APIs, e o front-end em JavaScript mostra o resultado na rotina de estudos.',
      highlights: ['Arquitetura de multiagentes de IA, um agente por tarefa', 'Questões personalizadas a partir de datas e conteúdos reais da faculdade', 'Aplicação full stack integrada por APIs'],
      stack: ['Python', 'JavaScript', 'HTML', 'CSS', 'Agentes de IA', 'APIs', 'Deep Learning', 'Redes Neurais'],
      categories: ['IA & ML', 'Python', 'Full Stack'],
    },
    {
      id: 'duat', title: 'DUAT', subtitle: 'Verificador de notícias com IA', status: 'Finalizado',
      description: 'Aplicação web full stack com um modelo de IA que avalia a veracidade de notícias por análise linguística, estimulando o pensamento crítico e guiando o usuário na tomada de decisão.',
      architecture: 'O usuário envia o texto de uma notícia pelo front-end. A API repassa o texto ao modelo, que analisa a linguagem (estilo, escolhas de palavras, padrões típicos de desinformação) e devolve uma avaliação de veracidade. O resultado vem acompanhado de pontos de atenção para o usuário refletir antes de decidir em que acreditar. O modelo combina técnicas de Machine Learning supervisionado e não supervisionado.',
      highlights: ['Análise linguística para avaliar a veracidade do texto', 'Machine Learning supervisionado e não supervisionado', 'Interface que incentiva o pensamento crítico'],
      stack: ['Python', 'JavaScript', 'HTML', 'CSS', 'Machine Learning', 'APIs'],
      categories: ['IA & ML', 'Python', 'Full Stack'],
    },
    {
      id: 'workflow', title: 'WorkFlow', subtitle: 'Aplicação web full stack', status: 'Finalizado',
      description: 'Sistema web completo com front-end, back-end e persistência estruturada em banco de dados, com controle de versão rigoroso no GitHub.',
      architecture: 'Back-end em Node.js com TypeScript expõe os dados, e o front-end em HTML, CSS e JavaScript consome essa API. As informações ficam em banco de dados com estrutura definida. O desenvolvimento seguiu um fluxo disciplinado de commits e branches no GitHub.',
      highlights: ['Front-end, back-end e banco de dados integrados', 'Back-end tipado com TypeScript', 'Histórico de versões organizado no GitHub'],
      stack: ['TypeScript', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'Banco de Dados'],
      categories: ['TypeScript/Node', 'Full Stack'],
    },
    {
      id: 'votacao', title: 'Sistema de Votação', subtitle: 'Back-end em Python com MySQL', status: 'Finalizado',
      description: 'Aplicação back-end em Python integrada a um banco de dados relacional MySQL, com versionamento no GitHub.',
      architecture: 'A aplicação em Python concentra as regras de votação e conversa com um banco MySQL por meio de consultas SQL. O esquema relacional garante a consistência dos dados, e o código é versionado com Git e GitHub.',
      highlights: ['Integração Python + MySQL', 'Modelagem relacional e consultas SQL', 'Versionamento com Git/GitHub'],
      stack: ['Python', 'MySQL', 'SQL', 'Git/GitHub'],
      categories: ['Python'],
    },
  ];

  const FALLBACK_SKILLS = [
    { category: 'IA & Dados', items: ['Machine Learning', 'Deep Learning', 'Agentes de IA', 'Análise Exploratória de Dados (EDA)', 'Bibliotecas Python'] },
    { category: 'Linguagens', items: ['Python', 'TypeScript', 'JavaScript', 'C'] },
    { category: 'Web & Back-end', items: ['Node.js', 'HTML5', 'CSS3', 'REST APIs'] },
    { category: 'Bancos de Dados', items: ['SQL', 'MySQL', 'Oracle'] },
    { category: 'Ferramentas', items: ['Git', 'GitHub', 'VS Code', 'Visual Studio'] },
  ];

  const FALLBACK_PROFILE = {
    languages: [{ name: 'Português', level: 'Nativo' }, { name: 'Inglês', level: 'C1 — Avançado' }],
    softSkills: ['Liderança', 'Trabalho em equipe', 'Flexibilidade', 'Organização', 'Proatividade', 'Comunicação clara', 'Escuta ativa'],
    education: [
      { id: 'eldorado', institution: 'Instituto Eldorado', course: 'Residência em Inteligência Artificial', kind: 'Residência', location: 'Campinas, SP', status: 'Cursando', endForecast: 'Abr/2027',
        description: 'Foco prático em Machine Learning, Deep Learning, Análise Exploratória de Dados (EDA) e arquitetura de agentes inteligentes.',
        focus: ['Machine Learning', 'Deep Learning', 'EDA', 'Agentes de IA'] },
      { id: 'puc', institution: 'PUC-Campinas', course: 'Bacharelado em Engenharia de Software', kind: 'Bacharelado', location: 'Campinas, SP', status: 'Cursando', endForecast: 'Dez/2029',
        description: 'Foco em arquitetura de software, desenvolvimento full stack, modelagem de bancos de dados e qualidade de código.',
        focus: ['Arquitetura de software', 'Full stack', 'Banco de dados', 'Qualidade de código'] },
    ],
  };

  /* ---------------- Utilidades ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tags = (list) => `<div class="tags">${list.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>`;

  async function fetchJSON(path, timeout = 4000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout);
    try {
      const res = await fetch(API_BASE + path, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  /* ---------------- Toast ---------------- */
  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ---------------- Tema claro/escuro (persistido no localStorage) ---------------- */
  $('#theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (_) { /* modo privado: ignora */ }
  });

  /* ---------------- Copiar e-mail ---------------- */
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch (_) {
      // Fallback para file:// ou navegadores antigos
      const ta = Object.assign(document.createElement('textarea'), { value: EMAIL });
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast('E-mail copiado para a área de transferência');
  }
  $$('.copy-email').forEach((b) => b.addEventListener('click', copyEmail));

  /* ---------------- Projetos ---------------- */
  const projectsGrid = $('#projects-grid');
  let allProjects = [];
  let activeFilter = 'Todos';

  const skeletonCards = (n) => Array.from({ length: n }, () => '<div class="card skeleton"><i></i><i></i><i></i><i></i></div>').join('');

  function renderProjects() {
    const list = activeFilter === 'Todos' ? allProjects : allProjects.filter((p) => p.categories.includes(activeFilter));
    if (!list.length) {
      projectsGrid.innerHTML = '<p class="empty">Nenhum projeto nesta categoria ainda.</p>';
      return;
    }
    projectsGrid.innerHTML = list.map((p) => `
      <article class="card project" tabindex="0" role="button" data-id="${esc(p.id)}" aria-label="Abrir detalhes de ${esc(p.title)}">
        <div class="project__top">
          <h3>${esc(p.title)}</h3>
          <span class="status ${p.status === 'Finalizado' ? 'status--done' : 'status--wip'}">${esc(p.status)}</span>
        </div>
        <p class="project__sub">${esc(p.subtitle)}</p>
        <p class="project__desc">${esc(p.description)}</p>
        ${tags(p.stack.slice(0, 5))}
        <span class="project__more">Ver detalhes</span>
      </article>`).join('');
  }

  $('#filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    $$('#filters .chip-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderProjects();
  });

  /* ---------------- Modal de detalhes ---------------- */
  const modal = $('#project-modal');
  const modalContent = $('#modal-content');

  function openProject(id) {
    const p = allProjects.find((x) => x.id === id);
    if (!p) return;
    modalContent.innerHTML = `
      <div class="modal__head">
        <div>
          <h3 id="modal-title">${esc(p.title)}</h3>
          <p>${esc(p.subtitle)}</p>
        </div>
        <span class="status ${p.status === 'Finalizado' ? 'status--done' : 'status--wip'}">${esc(p.status)}</span>
      </div>
      <p>${esc(p.description)}</p>
      <div><h4>Como funciona</h4><p>${esc(p.architecture)}</p></div>
      <div><h4>Destaques</h4><ul class="list">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div>
      <div><h4>Stack</h4>${tags(p.stack)}</div>
      <div class="hero__actions">
        ${p.repoUrl ? `<a class="btn btn--primary" href="${esc(p.repoUrl)}" target="_blank" rel="noopener">Ver repositório</a>` : ''}
        <a class="btn" href="https://github.com/minneh8" target="_blank" rel="noopener">Ver GitHub</a>
        <button class="btn btn--ghost" type="button" id="modal-close">Fechar</button>
      </div>`;
    modal.showModal();
  }

  projectsGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.project');
    if (card) openProject(card.dataset.id);
  });
  projectsGrid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.project');
    if (card) { e.preventDefault(); openProject(card.dataset.id); }
  });
  modal.addEventListener('click', (e) => {
    // Fecha ao clicar no botão "Fechar" ou fora da caixa (no backdrop).
    if (e.target.id === 'modal-close' || e.target === modal) modal.close();
  });

  /* ---------------- Formação e competências (Bento Grid) ---------------- */
  function renderEducation(list) {
    $('#education-grid').innerHTML = list.map((e) => `
      <article class="card edu">
        <span class="status status--wip">${esc(e.status)} · previsão ${esc(e.endForecast)}</span>
        <h3>${esc(e.course)}</h3>
        <div class="edu__inst">${esc(e.institution)}</div>
        <div class="edu__meta"><span>${esc(e.kind)}</span><span>${esc(e.location)}</span></div>
        <p>${esc(e.description)}</p>
        ${tags(e.focus)}
      </article>`).join('');
  }

  function renderSkills(skills, profile) {
    // Larguras no grid de 6 colunas: a 1ª categoria (IA & Dados) é a mais larga.
    const spans = ['span-4', 'span-2', 'span-2', 'span-2', 'span-2'];
    const cats = skills.map((s, i) => `
      <article class="card ${spans[i] || 'span-2'}">
        <h3 class="bento__title">${esc(s.category)}</h3>${tags(s.items)}
      </article>`).join('');
    const langs = `
      <article class="card span-2">
        <h3 class="bento__title">Idiomas</h3>
        ${profile.languages.map((l) => `<div class="kv"><span>${esc(l.name)}</span><span>${esc(l.level)}</span></div>`).join('')}
      </article>`;
    const soft = `
      <article class="card span-4">
        <h3 class="bento__title">Soft skills</h3>${tags(profile.softSkills)}
      </article>`;
    $('#skills-grid').innerHTML = cats + langs + soft;
  }

  /* ---------------- Carregamento inicial (API com fallback) ---------------- */
  async function load() {
    projectsGrid.innerHTML = skeletonCards(4);
    $('#education-grid').innerHTML = skeletonCards(2);
    $('#skills-grid').innerHTML = Array.from({ length: 4 }, () => '<div class="card skeleton span-3"><i></i><i></i><i></i></div>').join('');

    const [projects, skills, profile] = await Promise.all([
      fetchJSON('/api/projects').catch(() => null),
      fetchJSON('/api/skills').catch(() => null),
      fetchJSON('/api/profile').catch(() => null),
    ]);

    allProjects = projects || FALLBACK_PROJECTS;
    const profileData = profile || FALLBACK_PROFILE;
    renderProjects();
    renderEducation(profileData.education);
    renderSkills(skills || FALLBACK_SKILLS, profileData);
    if (profile && profile.objective) $('#objective').textContent = profile.objective;
  }

  /* ---------------- Formulário de contato ---------------- */
  const form = $('#contact-form');
  const statusEl = $('#form-status');
  const submitBtn = $('#submit-btn');
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* Mesmas regras do back-end (controllers/contact.controller.ts). */
  function validate(d) {
    const e = {};
    if (d.name.length < 2) e.name = 'Informe seu nome (mínimo 2 caracteres).';
    if (!EMAIL_RE.test(d.email)) e.email = 'Informe um e-mail válido.';
    if (d.subject.length < 3) e.subject = 'Informe um assunto (mínimo 3 caracteres).';
    if (d.message.length < 10) e.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
    return e;
  }
  function showErrors(errors) {
    ['name', 'email', 'subject', 'message'].forEach((k) => {
      $(`[data-error-for="${k}"]`).textContent = errors[k] || '';
      $(`#${k}`).closest('.field').classList.toggle('invalid', Boolean(errors[k]));
    });
  }
  function setStatus(text, type) {
    statusEl.textContent = text;
    statusEl.dataset.type = type || '';
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const data = Object.fromEntries(['name', 'email', 'subject', 'message'].map((k) => [k, form.elements[k].value.trim()]));
    const errors = validate(data);
    showErrors(errors);
    if (Object.keys(errors).length) { setStatus('Corrija os campos destacados.', 'error'); return; }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando…';
    setStatus('', '');
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (res.status === 201) {
        form.reset();
        setStatus(body.message || 'Mensagem enviada!', 'ok');
        toast('Mensagem enviada');
      } else if (res.status === 400) {
        showErrors(body.errors || {});
        setStatus(body.message || 'Dados inválidos.', 'error');
      } else {
        throw new Error(`HTTP ${res.status}`);
      }
    } catch (_) {
      setStatus(`Não foi possível enviar agora. Inicie a API ou escreva para ${EMAIL}.`, 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar mensagem';
    }
  });

  /* ---------------- Spotlight: brilho que segue o cursor nos cards ---------------- */
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  /* ---------------- Animação de entrada ao rolar ---------------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }), { threshold: 0.08 })
    : null;
  $$('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  /* ---------------- Indicador de status da API no rodapé ---------------- */
  const apiBox = $('#api-status');
  const apiText = $('#api-status-text');
  async function checkApi() {
    try {
      const h = await fetchJSON('/api/health', 3000);
      apiBox.dataset.state = 'online';
      apiText.textContent = h.status === 'ok' ? 'API online' : 'API instável';
    } catch (_) {
      apiBox.dataset.state = 'offline';
      apiText.textContent = 'API offline (usando dados locais)';
    }
  }
  checkApi();
  setInterval(checkApi, 15000);

  $('#year').textContent = new Date().getFullYear();
  load();
})();
