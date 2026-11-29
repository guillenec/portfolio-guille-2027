const projects = [
  { name: 'Clinic Hub', type: 'equipo', label: 'NO COUNTRY · EN EQUIPO', description: 'Una plataforma creada en equipo, donde empecé en frontend y también participé en backend.', tags: ['Frontend', 'Backend', 'Colaboración'], links: [['Frontend', 'guillenec/clinic-hub-frontend'], ['Backend', 'guillenec/clinic-hub-backend']], color: 'mint', icon: '✳' },
  {
    name: 'Hacelo Corto', type: 'equipo', label: 'NO COUNTRY · EN EQUIPO',
    description: 'Una app para convertir videos largos en clips, editarlos y exportarlos. Participé en el frontend y el backend. Usamos FastAPI, PostgreSQL y Redis, con un worker que procesa los videos en segundo plano.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Vitest'],
    links: [['Ver frontend', 'https://s02-26-equipo-04-web-app-developmen.vercel.app/'], ['Ver repositorio', 'No-Country-simulation/S02-26-Equipo-04-Web-App-Development']],
    color: 'peach', image: 'assets/hacelo-corto.jpg', imageAlt: 'Portada de Hacelo Corto en inglés, con la propuesta de convertir videos largos en clips listos para publicar'
  },
  {
    name: 'GreenEast', type: 'equipo', label: 'NO COUNTRY · EN EQUIPO',
    description: 'Trabajé en el frontend: usamos React Router para la navegación y Redux Toolkit para manejar el estado. El equipo de backend usó Node.js, Express, PostgreSQL, Sequelize y JSON Web Tokens. La demo de Netlify no está disponible.',
    tags: ['Vite', 'React', 'Tailwind CSS', 'Redux Toolkit', 'React Router'],
    links: [['Ver repositorio', 'No-Country-simulation/s10-19-n-csharp-react']], color: 'sage', icon: '✿'
  },
  { name: 'Cxperiment', type: 'equipo', label: 'CLIENTA REAL · EN EQUIPO', description: 'Página personal para una clienta real, creada junto a un equipo multidisciplinario de Coderhouse.', tags: ['Frontend', 'Cliente real', 'Equipo'], links: [['Ver repositorio', 'Katalba/cxperiment']], color: 'lavender', icon: '✦' },
  { name: 'Carpincho Security', type: 'equipo', label: 'DEVSPHERE · EN EQUIPO', description: 'Un proyecto realizado con compañeros de DevSphere, explorando soluciones en equipo.', tags: ['DevSphere', 'Colaboración'], links: [['Ver repositorio', 'Dev-Sphere-Hub/Dev-Sphere-Carpincho-Security']], color: 'butter', icon: '◈' },
  { name: 'Escuela Especial N.º 23', type: 'otros', label: 'WEB INSTITUCIONAL', description: 'Sitio de la escuela de Ingeniero Jacobacci con novedades, galería, contacto y un panel de administración para el equipo de la sede.', tags: ['Next.js', 'React', 'Tailwind CSS', 'Firebase'], links: [['Visitar sitio', 'https://www.escuelaespecial23.com/'], ['Ver repositorio', 'scuelaespecial23/web-ee23']], color: 'sky', image: 'assets/escuela-especial-23.jpg', imageAlt: 'Página de inicio de la Escuela Especial N.º 23 de Ingeniero Jacobacci' },
  { name: 'Blest · Diseño de tienda', type: 'formacion', label: 'UNCO · PROYECTO ACADÉMICO', description: 'Propuesta académica de tienda de merchandising: identidad visual, componentes y diseño adaptable. No es un encargo oficial de la marca.', tags: ['Diseño gráfico', 'UI', 'Penpot'], links: [['Guía de componentes', 'https://canva.link/dz6knge9gmj9w9g'], ['Manual de estilos', 'https://canva.link/lqqofiadmudouqe']], color: 'peach', image: 'assets/blest-componentes.jpg', imageAlt: 'Muestra de pantallas móviles y componentes de la propuesta académica Blest' },
  { name: 'Pingui Wallet', type: 'equipo', label: 'NO COUNTRY · EN EQUIPO', description: 'Proyecto colaborativo de wallet. Comparto las copias disponibles mientras buscamos el repositorio original.', tags: ['Frontend', 'Colaboración'], links: [['Wallet', 'guillenec/wallet'], ['Otra copia', 'guillenec/pinguiWallet']], color: 'mint', icon: '◒' },
  { name: 'Trueka', type: 'equipo', label: 'NO COUNTRY · EN EQUIPO', description: 'Plataforma de intercambio de productos desarrollada en equipo. Participé en frontend; el enlace apunta a una copia.', tags: ['Frontend', 'Colaboración', 'Web'], links: [['Ver copia', 'guillenec/trueka2']], color: 'peach', icon: '↗' },
  { name: 'PinguiShop', type: 'formacion', label: 'CODERHOUSE · REACT', description: 'Proyecto final del curso de React JS: una tienda para poner en práctica lo aprendido.', tags: ['React', 'E-commerce'], links: [['Ver repositorio', 'guillenec/pinguiShop']], color: 'lavender', icon: '✳' },
  { name: 'Funkoshop', type: 'formacion', label: 'CODERHOUSE · JAVASCRIPT', description: 'Tienda online desarrollada con JavaScript vanilla como proyecto final de curso.', tags: ['JavaScript', 'Vanilla', 'E-commerce'], links: [['Ver repositorio', 'guillenec/tienda_js_coder']], color: 'butter', icon: '★' },
  { name: 'Radio Procedilinux', type: 'formacion', label: 'UTN · HTML Y CSS', description: 'Proyecto final de HTML y CSS, parte de mis primeros pasos en desarrollo web.', tags: ['HTML', 'CSS', 'UTN'], links: [['Ver repositorio', 'guillenec/radio_procedilinux']], color: 'sky', icon: '♫' },
  { name: 'Merchandising', type: 'formacion', label: 'UTN · WEB ESTÁTICA', description: 'Uno de mis primeros proyectos finales: una web estática construida con Bootstrap.', tags: ['Bootstrap', 'HTML', 'CSS'], links: [['Ver repositorio', 'guillenec/merchandising']], color: 'sage', icon: '✦' },
  { name: 'PHP + MySQL', type: 'formacion', label: 'UTN · PROYECTO FINAL', description: 'Proyecto de formación para explorar el desarrollo web con PHP y bases de datos MySQL.', tags: ['PHP', 'MySQL', 'UTN'], links: [['Ver repositorio', 'guillenec/project-utn-php-mysql']], color: 'peach', icon: '⌘' },
  { name: 'Admin System', type: 'formacion', label: 'ADMINISTRACIÓN DE SISTEMAS', description: 'Trabajo final de Administración Avanzada, realizado antes de recibirme en Administración de Sistemas y Software Libre.', tags: ['Linux', 'Sistemas', 'Software libre'], links: [['Ver repositorio', 'guillenec/ProjectBas-AdminSystem']], color: 'mint', icon: '>_' },
  { name: 'Programación Web Avanzada', type: 'formacion', label: 'UNCOMA · EN APRENDIZAJE', description: 'Un proyecto de la universidad donde estoy explorando Flask y Vue.', tags: ['Flask', 'Vue', 'UNCo'], links: [['Ver repositorio', 'guillenec/pwa_uncoma_2026']], color: 'lavender', icon: '✧' },
  { name: 'React + SCSS Shop', type: 'formacion', label: 'CODERHOUSE · PRÁCTICA', description: 'Una práctica de frontend con React y SCSS.', tags: ['React', 'SCSS'], links: [['Ver repositorio', 'guillenec/react_scss_shop']], color: 'sky', icon: '◌' },
  { name: 'CRUD con Redux', type: 'otros', label: 'EXPERIMENTO · EN REVISIÓN', description: 'Una práctica con React y Redux cuyo estado de desarrollo está pendiente de revisar.', tags: ['React', 'Redux', 'CRUD'], links: [['Ver repositorio', 'guillenec/crud-react-redux']], color: 'butter', icon: '＋' },
  {
    name: 'Taller Auto', type: 'otros', label: 'PRÁCTICA · LANDING',
    description: 'Una web de práctica para un taller de chapa y pintura. Permite recorrer los servicios y la galería de trabajos en español o en inglés.',
    tags: ['React', 'Tailwind CSS', 'Vercel'],
    links: [['Visitar sitio', 'https://taller-auto.vercel.app/'], ['Ver repositorio', 'guillenec/taller-auto']],
    color: 'sage', image: 'assets/taller-auto.jpg', imageAlt: 'Portada en inglés de TallerPro con autos clásicos y accesos al presupuesto y la galería'
  },
  { name: 'Test Game App', type: 'equipo', label: 'DEVSPHERE · EN EQUIPO', description: 'Otro proyecto compartido junto a compañeros de DevSphere.', tags: ['DevSphere', 'Colaboración'], links: [['Ver repositorio', 'Dev-Sphere-Hub/test-game-app']], color: 'peach', icon: '✺' }
];

const grid = document.querySelector('#project-grid');
const count = document.querySelector('.project-count');
const filters = document.querySelectorAll('.filter');
const pagination = document.querySelector('.pagination');
const themeToggle = document.querySelector('.theme-toggle');
const pageSize = 6;
let currentFilter = 'todos';
let currentPage = 1;

function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const label = dark ? 'Activar modo claro' : 'Activar modo oscuro';
  themeToggle.setAttribute('aria-label', label);
  themeToggle.setAttribute('title', label);
  themeToggle.querySelector('span').textContent = dark ? '☀' : '☾';
}

updateThemeButton();
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
  updateThemeButton();
});

function renderProjects() {
  const filtered = currentFilter === 'todos' ? projects : projects.filter(project => project.type === currentFilter);
  const totalPages = Math.ceil(filtered.length / pageSize);
  currentPage = Math.min(currentPage, Math.max(totalPages, 1));
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  grid.innerHTML = visible.map((project, index) => `
    <article class="project-card">
      <div class="project-art ${project.color}${project.image ? ' project-art-image' : ''}">${project.image ? `<img src="${project.image}" alt="${project.imageAlt}" loading="lazy">` : `<span class="card-index">${String(projects.indexOf(project) + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}</span><span class="card-symbol" aria-hidden="true">${project.icon}</span><span class="card-art-label">UN PROYECTO CON HISTORIA ✳</span>`}</div>
      <div class="card-body"><p class="card-label">${project.label}</p><h3>${project.name}</h3><p class="card-description">${project.description}</p><div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</div><div class="card-links">${project.links.map(([label, url]) => `<a href="${url.startsWith('https://') ? url : `https://github.com/${url}`}" target="_blank" rel="noopener noreferrer">${label} <span>↗</span></a>`).join('')}</div></div>
    </article>`).join('');
  count.textContent = `${filtered.length} PROYECTOS${totalPages > 1 ? ` · PÁGINA ${currentPage} DE ${totalPages}` : ''}`;
  pagination.hidden = totalPages <= 1;
  pagination.innerHTML = totalPages <= 1 ? '' : `
    <button class="page-arrow" type="button" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''} aria-label="Página anterior">← <span>Anterior</span></button>
    <div class="page-numbers">${Array.from({ length: totalPages }, (_, index) => `<button class="page-number${currentPage === index + 1 ? ' active' : ''}" type="button" data-page="${index + 1}" aria-label="Página ${index + 1}"${currentPage === index + 1 ? ' aria-current="page"' : ''}>${index + 1}</button>`).join('')}</div>
    <button class="page-arrow" type="button" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''} aria-label="Página siguiente"><span>Siguiente</span> →</button>`;
}

filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => { item.classList.remove('active'); item.setAttribute('aria-pressed', 'false'); });
  button.classList.add('active');
  button.setAttribute('aria-pressed', 'true');
  currentFilter = button.dataset.filter;
  currentPage = 1;
  renderProjects();
}));
pagination.addEventListener('click', event => {
  const button = event.target.closest('button[data-page]');
  if (!button || button.disabled) return;
  currentPage = Number(button.dataset.page);
  renderProjects();
  document.querySelector('#proyectos').scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start'
  });
  pagination.querySelector('[aria-current="page"]')?.focus({ preventScroll: true });
});
renderProjects();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => { element.classList.add('will-reveal'); observer.observe(element); });

  const tagline = document.querySelector('.tagline');
  let wordIndex = 0;
  for (const line of Array.from(tagline.childNodes)) {
    if (line.nodeType !== Node.TEXT_NODE) continue;
    const words = line.textContent.split(' ').map(word => {
      const span = document.createElement('span');
      span.className = 'tagline-word';
      span.style.setProperty('--delay', `${wordIndex++ * 60}ms`);
      span.textContent = word;
      return span;
    });
    line.replaceWith(...words.flatMap((word, index) => index ? [' ', word] : [word]));
  }
  observer.observe(tagline);
}
