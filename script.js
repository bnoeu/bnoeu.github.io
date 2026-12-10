// Animated greeting rotation
const greetings = ['Olá!', 'Hello!', 'Bonjour!', 'Hola!'];
const greetingEl = document.getElementById('greeting');
let greetingIdx = 0;

if (greetingEl) {
  setInterval(() => {
    greetingIdx = (greetingIdx + 1) % greetings.length;
    greetingEl.style.opacity = '0';
    setTimeout(() => {
      greetingEl.textContent = greetings[greetingIdx];
      greetingEl.style.opacity = '1';
    }, 180);
  }, 2600);
  greetingEl.style.transition = 'opacity 0.2s ease';
}

// Scramble reveal for hero JSON values
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';
document.querySelectorAll('.scramble').forEach((el, index) => {
  const target = el.dataset.text || el.textContent;
  let frame = 0;
  const totalFrames = 24 + index * 8;

  const timer = setInterval(() => {
    frame++;
    el.textContent = target
      .split('')
      .map((ch, i) => {
        if (ch === '"' || ch === ' ') return ch;
        if (frame / totalFrames > i / target.length) return ch;
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join('');

    if (frame >= totalFrames) {
      el.textContent = target;
      clearInterval(timer);
    }
  }, 32);
});

// Subtle scroll parallax for monochrome background logos + timeline progress beam
const bgLogos = Array.from(document.querySelectorAll('.bg-logo'));
const timeline = document.getElementById('timeline');
const timelineProgress = document.getElementById('timelineProgress');

function onScroll() {
  const scrollY = window.scrollY;

  bgLogos.forEach((logo, idx) => {
    const speed = (idx % 2 === 0 ? 1 : -1) * (0.04 + (idx % 3) * 0.015);
    const baseRot = idx % 2 === 0 ? -10 : 10;
    logo.style.transform = `translateY(${scrollY * speed}px) rotate(${baseRot}deg)`;
  });

  if (timeline && timelineProgress) {
    const rect = timeline.getBoundingClientRect();
    const viewH = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (viewH * 0.65 - rect.top) / rect.height));
    timelineProgress.style.height = `${(progress * 100).toFixed(1)}%`;
  }
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Projects carousel
const track = document.getElementById('projectsTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const cards = Array.from(document.querySelectorAll('.project-card'));
let currentIndex = 0;

function getVisibleCount() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 960) return 2;
  return 3;
}

function updateCarousel() {
  if (!track || cards.length === 0) return;
  const visible = getVisibleCount();
  const maxIndex = Math.max(0, cards.length - visible);
  currentIndex = Math.min(currentIndex, maxIndex);

  const cardWidth = cards[0].getBoundingClientRect().width;
  const gap = 20;
  track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;

  if (prevBtn) prevBtn.disabled = currentIndex === 0;
  if (nextBtn) nextBtn.disabled = currentIndex >= maxIndex;
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    currentIndex = Math.max(0, currentIndex - 1);
    updateCarousel();
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    const maxIndex = Math.max(0, cards.length - getVisibleCount());
    currentIndex = Math.min(maxIndex, currentIndex + 1);
    updateCarousel();
  });
}

window.addEventListener('resize', updateCarousel);
updateCarousel();

// Project details modal
const projectsData = [
  {
    image: 'assets/projects/alltrips-rpa.svg',
    imageAlt: 'Fluxo de referência AllTrips RPA — OCR e lançamento autônomo no ERP',
    tag: 'RPA · Computer Vision',
    title: 'AllTrips RPA — Lançamento Autônomo de Notas Fiscais',
    summary:
      'Solução ponta a ponta para automatizar o lançamento de notas fiscais de matéria-prima no ERP, conectando coleta em campo ao processamento inteligente.',
    highlights: [
      'Integração com aplicativo usado por <strong>+60 motoristas</strong> para leitura da chave da nota no carregamento.',
      'Extração de dados em imagens e documentos com <strong>OpenCV</strong> e <strong>PyTesseract</strong>.',
      '<strong>+100 mil notas fiscais</strong> processadas, com <strong>+90% concluídas sem intervenção manual</strong>.'
    ],
    stack: ['Python', 'OpenCV', 'PyTesseract', 'PyAutoGUI', 'Power Apps', 'ERP'],
    featuredStack: ['Python', 'OpenCV'],
    link: null,
    note: 'Projeto corporativo interno (sem vínculo público).'
  },
  {
    image: 'assets/projects/compras-spot.svg',
    imageAlt: 'Fluxo de referência Compras Spot e Cotação em ERP',
    tag: 'RPA · Enterprise',
    title: 'Automação de Compras Spot e Cotação em ERP',
    summary:
      'Robô corporativo para orquestrar o fluxo completo de compras spot dentro do módulo de compras do ERP.',
    highlights: [
      'Agrupamento e filtro de solicitações de compra e seleção automatizada de fornecedores.',
      'Envio de cotações, comparação de propostas e negociação baseada em histórico.',
      'Preenchimento automático do orçamento no ERP e seleção do vencedor via <strong>Automation Anywhere</strong>.'
    ],
    stack: ['Automation Anywhere', 'RPA', 'ERP', 'Regras de Negócio'],
    featuredStack: ['Automation Anywhere'],
    link: null,
    note: 'Projeto corporativo interno (sem vínculo público).'
  },
  {
    image: 'assets/projects/fornecedores-erp.svg',
    imageAlt: 'Fluxo de referência Gestão de Fornecedores em ERP via API REST',
    tag: 'RPA · API REST',
    title: 'Manutenção Autônoma de Fornecedores e Títulos em ERP',
    summary:
      'Automação para saneamento cadastral de fornecedores, conferência financeira e abertura automática de chamados.',
    highlights: [
      'Validação de empresa vinculada, contas bancárias, formas de pagamento e títulos pendentes.',
      'Integração via <strong>API REST</strong> para abertura automática de chamados quando faltam dados.',
      'Orquestração em <strong>Automation Anywhere</strong> com relatório gerencial consolidado.'
    ],
    stack: ['Automation Anywhere', 'SAP / ERP', 'API REST', 'Relatórios'],
    featuredStack: ['Automation Anywhere', 'API REST'],
    link: null,
    note: 'Projeto corporativo interno (sem vínculo público).'
  },
  {
    image: 'assets/projects/ai-taskbot.svg',
    imageAlt: 'Fluxo de referência AI TaskBot Analyzer & Editor',
    tag: 'AI Agents · Automation',
    title: 'AI TaskBot Analyzer & Editor',
    summary:
      'Conjunto de skills e fluxos com agentes de IA para inspecionar, documentar e editar robôs RPA diretamente via automação de navegador.',
    highlights: [
      'Leitura estruturada de fluxos de <strong>TaskBots</strong> para diagnóstico rápido e onboarding.',
      'Assistência por <strong>Agentes de IA</strong> para sugerir ajustes e acelerar manutenção em <strong>Automation Anywhere</strong>.'
    ],
    stack: ['AI Agents', 'Python', 'Automation Anywhere', 'Browser Automation'],
    featuredStack: ['AI Agents', 'Automation Anywhere'],
    link: null,
    note: 'Projeto privado.'
  },
  {
    image: 'assets/projects/resolve-ai.svg',
    imageAlt: 'Preview de referência Resolve Aí — Gestão de Ocorrências',
    tag: 'Full Stack · MVP',
    title: 'Resolve Aí — Plataforma de Gestão de Ocorrências',
    summary:
      'MVP Full Stack desenvolvido no Hackathon POSTECH (FIAP) para registro, acompanhamento e resolução de ocorrências com rastreabilidade completa.',
    highlights: [
      'Controle de acesso por papel (<strong>Solicitante</strong> e <strong>Gestor</strong>) com autenticação <strong>JWT</strong>.',
      'Ciclo de vida auditável, dashboard de indicadores e testes automatizados.',
      'Ambiente containerizado com <strong>Docker</strong> e <strong>Docker Compose</strong>.'
    ],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
    featuredStack: ['React', 'Prisma'],
    link: 'https://github.com/bnoeu/resolve-ai-fullstack',
    note: null
  },
  {
    image: 'assets/projects/plataforma-edu.svg',
    imageAlt: 'Preview de referência Plataforma Educacional Web & Mobile',
    tag: 'Full Stack · Mobile',
    title: 'Plataforma Educacional Full Stack & Mobile',
    summary:
      'API REST em TypeScript + MongoDB integrada a aplicativo mobile em React Native (Expo) para gestão de posts, professores e alunos.',
    highlights: [
      'Autenticação de professores com <strong>JWT</strong> e sessão persistida no aplicativo.',
      'CRUD completo e paginado com proteção de rotas em duas camadas.',
      'Projeto acadêmico da pós-graduação em Full Stack Development (<strong>FIAP</strong>).'
    ],
    stack: ['TypeScript', 'Node.js', 'MongoDB', 'React Native', 'Expo', 'Docker'],
    featuredStack: ['TypeScript', 'React Native'],
    link: 'https://github.com/bnoeu/tech-challenge-4-fiap',
    note: null
  }
];

const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalHighlights = document.getElementById('modalHighlights');
const modalStack = document.getElementById('modalStack');
const modalActions = document.getElementById('modalActions');

cards.forEach((card) => {
  card.addEventListener('click', () => {
    const idx = Number(card.dataset.project);
    const data = projectsData[idx];
    if (!data || !modal) return;

    if (modalImage) {
      modalImage.src = data.image;
      modalImage.alt = data.imageAlt;
    }
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join('');
    modalStack.innerHTML = data.stack
      .map((tech) => {
        const cls = data.featuredStack?.includes(tech) ? ' class="is-featured"' : '';
        return `<span${cls}>${tech}</span>`;
      })
      .join('');

    if (data.link) {
      modalActions.innerHTML = `<a class="modal-link" href="${data.link}" target="_blank" rel="noopener noreferrer">Ver no GitHub ↗</a>`;
    } else {
      modalActions.innerHTML = `<span class="modal-note">${data.note}</span>`;
    }

    modal.hidden = false;
  });
});

function closeModal() {
  if (modal) modal.hidden = true;
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
