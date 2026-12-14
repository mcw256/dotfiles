// Rysuje katalog z window.SKILLS_CATALOG (data.js). Treść zmienia się w skills.json, nie tutaj.

const ICONS = {
  default: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.8 8.2l-2.1 5.5-5.5 2.1 2.1-5.5z"/>',
  'plus-square': '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M12 8v8M8 12h8"/>',
  package: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  cart: '<path d="M3 4h2.5l2.2 11h10l2-8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="16.5" cy="19" r="1.4"/>',
  cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.4-9A6 6 0 0 1 18 10.6a4 4 0 0 1-.5 7.9z"/>',
  megaphone: '<path d="M4 10v4h3l10 4.5v-13L7 10zM8 14.4l1 5h2.5l-.9-4M20 10.5v3"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3.1 8-7.5 9.5-4.4-1.5-7.5-5-7.5-9.5V6z"/><path d="M8.7 12l2.3 2.3 4.3-4.5"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4 3 2.5 4-4 4.5 4"/>',
  clipboard: '<rect x="5" y="5" width="14" height="16" rx="2.5"/><path d="M9 5V3.5h6V5M8.5 13l2.3 2.3 4.5-4.6"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  terminal: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/>',
  database: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18"/>',
  document: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  pencil: '<path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19zM13.5 7l3.5 3.5"/>',
  chart: '<path d="M4 4v16h16M8.5 16v-4M13 16V7M17.5 16v-6"/>',
  branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10c0 4-6 3-11 7.3"/>',
  chat: '<path d="M4 5h16v11H11l-5 4v-4H4z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.5c2.2.8 3.5 2.7 3.5 5.5"/>',
  home: '<path d="M4 11l8-7 8 7v9h-5.5v-6h-5v6H4z"/>',
  route: '<circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="5.5" r="2.5"/><path d="M8 18.5h8a3.2 3.2 0 0 0 0-6.5H8a3.2 3.2 0 0 1 0-6.5h8"/>',
  server: '<rect x="3.5" y="4" width="17" height="7" rx="2"/><rect x="3.5" y="13" width="17" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
  layers: '<path d="M12 3.5L20.5 8 12 12.5 3.5 8zM3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11V4.5a1.5 1.5 0 0 1 3 0V11V6a1.5 1.5 0 0 1 3 0v8.5a6 6 0 0 1-11 3.3L4 14.5a1.5 1.5 0 0 1 2.5-1.6L8 15"/>',
  minus: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
  copy: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5"/><path d="M15.5 8.5V6.5A2.5 2.5 0 0 0 13 4H6.5A2.5 2.5 0 0 0 4 6.5V13a2.5 2.5 0 0 0 2.5 2.5h2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M18.4 5.6l-1.1 1.1M6.7 17.3l-1.1 1.1"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
};

const catalog = window.SKILLS_CATALOG;
const links = document.getElementById('links');
const page = document.getElementById('page');
const toast = document.getElementById('toast');

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function svg(tag, attributes) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}

function icon(name) {
  const node = svg('svg', {
    class: 'icon', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': true,
  });
  node.innerHTML = Object.hasOwn(ICONS, name) ? ICONS[name] : ICONS.default;
  return node;
}

let toastTimer;

// Potwierdzenie pojawia się tam, gdzie kliknięto: ikona kopiowania zmienia się w znaczek
async function copyCommand(button, name) {
  const command = '/' + name;
  clearTimeout(toastTimer);
  try {
    await navigator.clipboard.writeText(command);
    toast.classList.remove('on');
    toast.textContent = 'Skopiowano ' + command;
    button.classList.add('copied');
    clearTimeout(button.copiedTimer);
    button.copiedTimer = setTimeout(() => button.classList.remove('copied'), 1600);
  } catch {
    toast.textContent = 'Nie udało się skopiować. Wpisz ' + command;
    toast.classList.add('on');
    toastTimer = setTimeout(() => toast.classList.remove('on'), 4000);
  }
}

function skillName(skill) {
  const button = el('button', 'name', el('span', '', skill.name), el('span', 'copy', icon('copy'), icon('check')));
  button.type = 'button';
  button.title = 'Kopiuj /' + skill.name;
  button.addEventListener('click', () => copyCommand(button, skill.name));
  return button;
}

// ---------- Kafelki ----------

function tile(skill) {
  const node = el('article', 'tile', icon(skill.icon), el('h3', '', skillName(skill)), el('p', '', skill.summary));
  if (skill.where) node.append(el('p', 'where', skill.where));
  return node;
}

function countSkills(group) {
  return (group.skills || []).length + (group.groups || []).reduce((sum, inner) => sum + countSkills(inner), 0);
}

// Grupa ma skille, podgrupy albo jedno i drugie. Z "collapsed" jest na początku zwinięta.
function groupView(group, level = 2) {
  const content = [];
  if (group.skills) content.push(el('div', 'tiles', ...group.skills.map(tile)));
  for (const inner of group.groups || []) content.push(groupView(inner, level + 1));

  if (group.collapsed) {
    const summary = el('summary', '', icon('chevron'), el('h' + level, '', group.name),
      el('span', 'count', String(countSkills(group))));
    return el('details', 'group', summary, ...content);
  }

  const section = el('section', 'group');
  if (group.name) section.append(el('h' + level, '', group.name));
  section.append(...content);
  return section;
}

function tilesView(tab) {
  return (tab.groups || []).map((group) => groupView(group));
}

// ---------- Journey ----------

// Logo miejsca, w którym robi się krok; drugie logo jest małym znaczkiem w rogu.
// Bez "logos" zostaje zwykła ikona.
function stepBadge(step) {
  const badge = el('div', 'badge');
  if (!step.logos) {
    badge.classList.add('plain');
    badge.append(icon(step.icon));
    return badge;
  }
  for (const name of step.logos.slice(0, 2)) {
    const image = el('img', '');
    image.src = `logos/${name}.svg`;
    image.alt = name;
    badge.append(image);
  }
  return badge;
}

// number: numer kroku; skill prowadzący i kamień milowy go nie mają
function stepView(step, number, className) {
  const title = el('h2', '');
  if (number) title.append(el('span', 'number', number + '.'));
  title.append(step.milestone ? step.name : skillName(step));

  const about = el('div');
  if (step.role) about.append(el('p', 'role', step.role));
  about.append(title, el('p', '', step.summary));
  if (step.note) about.append(el('p', '', step.note));
  if (step.you) about.append(el('p', 'you', el('b', '', 'Ty: '), step.you));

  const node = el('li', className, stepBadge(step), about);
  if (step.details) node.append(el('ul', 'details', ...step.details.map((text) => el('li', '', text))));
  return node;
}

function journeyView(tab) {
  const steps = el('ol', 'steps');
  if (tab.lead) steps.append(stepView(tab.lead, null, 'step lead'));
  let number = 0;
  for (const step of tab.stops) steps.append(stepView(step, step.milestone ? null : ++number, 'step'));
  return steps;
}

// ---------- Motyw ----------

const themeButton = document.getElementById('theme');
const systemDark = matchMedia('(prefers-color-scheme: dark)');

function isDark() {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === 'dark' : systemDark.matches;
}

// Przycisk pokazuje motyw, na który przełączy
function updateThemeButton() {
  const label = isDark() ? 'Włącz jasny motyw' : 'Włącz ciemny motyw';
  themeButton.replaceChildren(icon(isDark() ? 'sun' : 'moon'));
  themeButton.title = label;
  themeButton.setAttribute('aria-label', label);
}

function toggleTheme() {
  const theme = isDark() ? 'light' : 'dark';
  localStorage.setItem('skills-catalog-theme', theme);
  const apply = () => {
    document.documentElement.dataset.theme = theme;
    updateThemeButton();
  };
  // Łagodne przejście zamiast nagłego błysku
  if (document.startViewTransition) document.startViewTransition(apply);
  else apply();
}

themeButton.addEventListener('click', toggleTheme);
systemDark.addEventListener('change', updateThemeButton);
updateThemeButton();

// ---------- Strona ----------

const thumb = el('span', 'thumb');

// Ustawia podświetlenie pod aktywną zakładką
function placeThumb() {
  const current = links.querySelector('[aria-current]');
  if (!current) return;
  thumb.style.width = current.offsetWidth + 'px';
  thumb.style.transform = `translateX(${current.offsetLeft}px)`;
}

function showTab(tab) {
  for (const node of links.querySelectorAll('a')) {
    if (node.dataset.id === tab.id) node.setAttribute('aria-current', 'page');
    else node.removeAttribute('aria-current');
  }
  placeThumb();

  page.replaceChildren();
  page.append(el('h1', '', tab.name));
  if (tab.description) page.append(el('p', 'intro', tab.description));

  if (tab.type === 'journey') page.append(journeyView(tab));
  else page.append(...tilesView(tab));
}

function tabFromAddress() {
  return catalog.tabs.find((tab) => '#' + tab.id === location.hash) || catalog.tabs[0];
}

function start() {
  if (!catalog?.tabs?.length) {
    page.append(el('p', '', 'Brak danych. Uruchom kek-skills-catalog.ps1 i sprawdź, czy w skills.json jest choć jedna zakładka.'));
    return;
  }

  if (catalog.title) {
    document.title = catalog.title;
    document.getElementById('brand').textContent = catalog.title;
  }

  links.append(thumb);
  for (const tab of catalog.tabs) {
    const node = el('a', '', icon(tab.icon), el('span', '', tab.name));
    node.href = '#' + tab.id;
    node.dataset.id = tab.id;
    links.append(node);
  }

  window.addEventListener('hashchange', () => {
    showTab(tabFromAddress());
    window.scrollTo(0, 0);
  });
  showTab(tabFromAddress());

  // Pierwsze ustawienie bez ruchu, następne już płynnie
  requestAnimationFrame(() => requestAnimationFrame(() => thumb.classList.add('ready')));
  new ResizeObserver(placeThumb).observe(links);
}

start();
