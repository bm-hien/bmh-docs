import {
  groupTelegramMethods,
  runtimeManagedMethods,
  telegramMethods,
  telegramUpdateTypes,
  updateDescriptions,
} from '../data/telegram';
import {
  docsRoute,
  documentationServices,
  navigationByService,
  telegramPages,
  type DocumentationPage,
} from '../data/navigation';

const iconPaths: Record<string, string> = {
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/>',
  'arrow-left': '<path d="M19 12H5m5-5-5 5 5 5"/>',
  'arrow-right': '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  bot: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M9 12h.01M15 12h.01M9 16h6M12 7V4m-2 0h4"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.5 7.5 4 7.5-4M12 21v-9.5"/>',
  braces: '<path d="M8 3H6a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2m8-16h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  external: '<path d="M14 4h6v6m0-6-9 9"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
  files: '<path d="M14 2H6a2 2 0 0 0-2 2v12"/><path d="M14 2v6h6M8 6v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8l-6-6Z"/>',
  'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  folder: '<path d="M3 6h7l2 2h9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7.4A5.7 5.7 0 0 0 19.3 3 5.3 5.3 0 0 0 19.1 0S17.9-.4 15 1.5a13.4 13.4 0 0 0-7 0C5.1-.4 3.9 0 3.9 0a5.3 5.3 0 0 0-.2 3A5.7 5.7 0 0 0 2.2 7.1c0 5.8 3.5 7 6.8 7.4A4.8 4.8 0 0 0 8 18v4"/><path d="M8 19c-3 .9-3-1.5-4-2"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
  laptop: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M2 20h20"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  mouse: '<rect x="7" y="2" width="10" height="20" rx="5"/><path d="M12 6v4"/>',
  move: '<path d="m5 9-3 3 3 3m14-6 3 3-3 3M9 5l3-3 3 3m-6 14 3 3 3-3M2 12h20M12 2v20"/>',
  'panel-left': '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m7-11-3 3 3 3"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19 5a10 10 0 0 1 0 14M5 19A10 10 0 0 1 5 5"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6.1 9A7 7 0 0 1 18.5 6L20 8M4 16l1.5 2A7 7 0 0 0 17.9 15"/>',
  rocket: '<path d="M14 4c3.5-3.5 6-2 6-2s1.5 2.5-2 6l-5 5-4-4Z"/><path d="m9 9-5 1-2 3 6 1m5-1-1 5-3 2-1-6m-3 3 2 2"/><circle cx="16" cy="6" r="1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  typescript: '<path d="M4 4h16v16H4z"/><path d="M8 9h6m-3 0v7m4-1.2c.5.8 2.5 1 2.8-.2.4-1.6-2.8-1.1-2.5-3 .2-1.2 2.2-1.2 2.8-.5"/>',
  upload: '<path d="M12 16V4m-4 4 4-4 4 4"/><path d="M4 15v5h16v-5"/>',
  webhook: '<path d="M18 16.5a4 4 0 1 1-2 3.5H8a4 4 0 1 1-3.5-6M8.5 8A4 4 0 1 1 15 8l3.5 6"/><path d="m9 12-4.5 2M15 12l3.5 2"/>',
  workflow: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6.5 7.5l4.5 8.7m6.5-8.7L13 16.2"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9Z"/>',
};

function iconMarkup(name: string, className = '') {
  const paths = iconPaths[name] ?? iconPaths.alert;
  const fill = name === 'github' ? 'none' : 'none';
  return `<svg class="${className}" viewBox="0 0 24 24" width="16" height="16" fill="${fill}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function hydrateIcons(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-icon]').forEach((element) => {
    const name = element.dataset.icon;
    if (name) element.innerHTML = iconMarkup(name);
  });
}

function renderMethodCatalog(filter = '') {
  const catalog = document.querySelector<HTMLElement>('[data-method-catalog]');
  const count = document.querySelector<HTMLElement>('[data-method-count]');
  const empty = document.querySelector<HTMLElement>('[data-method-empty]');
  if (!catalog || !count || !empty) return;
  const query = filter.trim().toLowerCase();
  const filtered = telegramMethods.filter((method) => method.toLowerCase().includes(query));
  const groups = groupTelegramMethods(filtered);
  catalog.replaceChildren();

  for (const group of groups) {
    const section = document.createElement('section');
    const header = document.createElement('header');
    const heading = document.createElement('strong');
    const description = document.createElement('span');
    const amount = document.createElement('small');
    heading.textContent = group.title;
    description.textContent = group.description;
    amount.textContent = String(group.methods.length);
    header.append(heading, description, amount);
    const methods = document.createElement('div');
    for (const method of group.methods) {
      const code = document.createElement('code');
      code.textContent = method;
      code.title = runtimeManagedMethods.has(method) ? 'Managed by the hosted runtime' : `telegram.call("${method}", params)`;
      if (runtimeManagedMethods.has(method)) code.classList.add('runtime-managed');
      methods.append(code);
    }
    section.append(header, methods);
    catalog.append(section);
  }
  count.textContent = `${filtered.length} ${filtered.length === 1 ? 'method' : 'methods'}`;
  empty.hidden = filtered.length > 0;
}

function renderUpdateGrid() {
  const grid = document.querySelector<HTMLElement>('[data-update-grid]');
  if (!grid) return;
  grid.replaceChildren();
  for (const update of telegramUpdateTypes) {
    const article = document.createElement('article');
    const icon = document.createElement('span');
    icon.innerHTML = iconMarkup(update.includes('message') ? 'send' : update.includes('poll') ? 'radio' : 'zap');
    const copy = document.createElement('div');
    const code = document.createElement('code');
    const description = document.createElement('p');
    code.textContent = update;
    description.textContent = updateDescriptions[update];
    copy.append(code, description);
    article.append(icon, copy);
    grid.append(article);
  }
}

function updateThemeButton() {
  const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  const icon = document.querySelector<HTMLElement>('[data-theme-icon]');
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (icon) {
    icon.dataset.icon = theme === 'dark' ? 'sun' : 'moon';
    icon.innerHTML = iconMarkup(icon.dataset.icon);
  }
  if (button) button.setAttribute('aria-label', theme === 'dark' ? 'Use light theme' : 'Use dark theme');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#ffffff');
}

function closeMobileSidebar() {
  document.body.classList.remove('mobile-sidebar-open');
  document.querySelector<HTMLButtonElement>('[data-menu-toggle]')?.setAttribute('aria-expanded', 'false');
  const backdrop = document.querySelector<HTMLElement>('[data-sidebar-backdrop]');
  if (backdrop) backdrop.hidden = true;
}

type SearchEntry = { title: string; subtitle: string; route: string; keywords: string };

function createSearchIndex(): SearchEntry[] {
  const sections = [...document.querySelectorAll<HTMLElement>('.doc-section')].map((section) => ({
    title: section.dataset.searchTitle ?? section.querySelector('h2,h1')?.textContent ?? 'Documentation',
    subtitle: section.querySelector('.section-heading > span, .lead')?.textContent ?? 'BMH Bot SDK documentation',
    route: docsRoute('telegram', section.id),
    keywords: `${section.dataset.searchKeywords ?? ''} ${section.textContent ?? ''}`.toLowerCase(),
  }));
  const methods = telegramMethods.map((method) => ({
    title: method,
    subtitle: runtimeManagedMethods.has(method) ? 'Bot API method · hosted runtime managed' : 'Telegram Bot API method',
    route: docsRoute('telegram', 'methods', `method=${encodeURIComponent(method)}`),
    keywords: `${method} telegram api method`.toLowerCase(),
  }));
  const updates = telegramUpdateTypes.map((update) => ({
    title: update,
    subtitle: updateDescriptions[update],
    route: docsRoute('telegram', 'updates'),
    keywords: `${update} ${updateDescriptions[update]} telegram update event`.toLowerCase(),
  }));
  return [...sections, ...methods, ...updates];
}

function initializeSearch() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-search-dialog]');
  const input = document.querySelector<HTMLInputElement>('[data-search-input]');
  const results = document.querySelector<HTMLElement>('[data-search-results]');
  if (!dialog || !input || !results) return;
  const index = createSearchIndex();
  let selected = 0;

  const open = () => {
    if (!dialog.open) dialog.showModal();
    input.value = '';
    selected = 0;
    render();
    requestAnimationFrame(() => input.focus());
  };

  const navigate = (entry: SearchEntry) => {
    dialog.close();
    navigateTo(entry.route);
  };

  const render = () => {
    const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = index.filter((entry) => terms.every((term) => `${entry.title} ${entry.keywords}`.toLowerCase().includes(term))).slice(0, 10);
    selected = Math.min(selected, Math.max(0, matches.length - 1));
    results.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'search-empty';
      empty.textContent = 'No documentation matches your search.';
      results.append(empty);
      return;
    }
    matches.forEach((entry, indexValue) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = indexValue === selected ? 'selected' : '';
      const icon = document.createElement('span');
      icon.innerHTML = iconMarkup(entry.route.includes('/methods') ? 'braces' : entry.route.includes('/updates') ? 'radio' : 'file-text');
      const text = document.createElement('span');
      const title = document.createElement('strong');
      const subtitle = document.createElement('small');
      title.textContent = entry.title;
      subtitle.textContent = entry.subtitle;
      text.append(title, subtitle);
      const arrow = document.createElement('span');
      arrow.innerHTML = iconMarkup('arrow-right');
      button.append(icon, text, arrow);
      button.addEventListener('mouseenter', () => {
        selected = indexValue;
        results.querySelectorAll('button').forEach((item, itemIndex) => item.classList.toggle('selected', itemIndex === selected));
      });
      button.addEventListener('click', () => navigate(entry));
      results.append(button);
    });
  };

  document.querySelectorAll('[data-open-search]').forEach((button) => button.addEventListener('click', open));
  input.addEventListener('input', () => { selected = 0; render(); });
  input.addEventListener('keydown', (event) => {
    const buttons = [...results.querySelectorAll<HTMLButtonElement>('button')];
    if (event.key === 'ArrowDown') { event.preventDefault(); selected = Math.min(selected + 1, buttons.length - 1); render(); }
    if (event.key === 'ArrowUp') { event.preventDefault(); selected = Math.max(selected - 1, 0); render(); }
    if (event.key === 'Enter') { event.preventDefault(); buttons[selected]?.click(); }
  });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); open(); }
  });
}

function initializeCopyButtons() {
  const toast = document.querySelector<HTMLElement>('[data-toast]');
  let toastTimer = 0;
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const codeElement = button.closest('.code-block')?.querySelector('code');
      const code = codeElement?.textContent ?? '';
      let copied = true;
      try { await navigator.clipboard.writeText(code); }
      catch {
        copied = false;
        if (codeElement) {
          const range = document.createRange();
          range.selectNodeContents(codeElement);
          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
        }
      }
      button.innerHTML = copied ? `${iconMarkup('check')}Copied` : `${iconMarkup('copy')}Selected`;
      if (toast) {
        toast.textContent = copied ? 'Copied to clipboard' : 'Code selected — press Ctrl/Cmd+C';
        toast.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 1600);
      }
      window.setTimeout(() => { button.innerHTML = `${iconMarkup('copy')}Copy`; }, 1600);
    });
  });
}

type ParsedDocsRoute = {
  service: string;
  page: string;
  query: URLSearchParams;
};

const defaultRoute: ParsedDocsRoute = { service: 'telegram', page: 'overview', query: new URLSearchParams() };
let activeRouteKey = '';
let pageTocObserver: IntersectionObserver | undefined;

function pageFor(service: string, page: string) {
  return navigationByService[service]?.flatMap((group) => group.pages).find((entry) => entry.id === page);
}

function parseDocsRoute(): ParsedDocsRoute {
  let raw = location.hash.replace(/^#/, '');
  try { raw = decodeURIComponent(raw); } catch { return defaultRoute; }
  if (!raw) return defaultRoute;

  const [path, queryString = ''] = raw.split('?');
  const legacyPage = telegramPages.find((page) => page.id === path);
  if (legacyPage) return { service: 'telegram', page: legacyPage.id, query: new URLSearchParams(queryString) };

  const [service = '', page = ''] = path.replace(/^\/+/, '').split('/');
  const serviceEntry = documentationServices.find((entry) => entry.id === service && entry.available);
  if (!serviceEntry || !pageFor(service, page)) return defaultRoute;
  return { service, page, query: new URLSearchParams(queryString) };
}

function navigateTo(route: string) {
  if (location.hash === route) applyDocumentationRoute();
  else location.hash = route;
}

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function renderPageToc(section: HTMLElement, page: DocumentationPage) {
  const container = document.querySelector<HTMLElement>('[data-page-toc]');
  if (!container) return;
  pageTocObserver?.disconnect();
  container.replaceChildren();

  const headings = [section.querySelector<HTMLElement>('.section-heading h2, h1'), ...section.querySelectorAll<HTMLElement>('h3')]
    .filter((heading): heading is HTMLElement => Boolean(heading));
  const buttons: HTMLButtonElement[] = [];

  headings.forEach((heading, index) => {
    heading.id ||= `${page.id}--${slugify(heading.textContent ?? `section-${index}`)}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = index === 0 ? 'Page top' : heading.textContent;
    button.classList.toggle('active', index === 0);
    button.addEventListener('click', () => {
      heading.scrollIntoView({ behavior: 'smooth', block: index === 0 ? 'start' : 'center' });
      buttons.forEach((item) => item.classList.toggle('active', item === button));
    });
    buttons.push(button);
    container.append(button);
  });

  if (headings.length > 1) {
    pageTocObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top);
      const heading = visible[0]?.target;
      if (!heading) return;
      buttons.forEach((button, index) => button.classList.toggle('active', headings[index] === heading));
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 1] });
    headings.forEach((heading) => pageTocObserver?.observe(heading));
  }
}

function renderPagination(route: ParsedDocsRoute) {
  const pagination = document.querySelector<HTMLElement>('[data-page-pagination]');
  if (!pagination) return;
  const pages = navigationByService[route.service]?.flatMap((group) => group.pages) ?? [];
  const index = pages.findIndex((page) => page.id === route.page);
  const neighbors: Array<{ page: DocumentationPage; direction: 'Previous' | 'Next'; icon: 'arrow-left' | 'arrow-right' }> = [];
  if (pages[index - 1]) neighbors.push({ page: pages[index - 1], direction: 'Previous', icon: 'arrow-left' });
  if (pages[index + 1]) neighbors.push({ page: pages[index + 1], direction: 'Next', icon: 'arrow-right' });
  pagination.replaceChildren();

  for (const entry of neighbors) {
    const anchor = document.createElement('a');
    anchor.href = docsRoute(route.service, entry.page.id);
    anchor.className = entry.direction.toLowerCase();
    const copy = document.createElement('span');
    const direction = document.createElement('small');
    const label = document.createElement('strong');
    direction.textContent = entry.direction;
    label.textContent = entry.page.label;
    copy.append(direction, label);
    const icon = document.createElement('span');
    icon.innerHTML = iconMarkup(entry.icon);
    if (entry.direction === 'Previous') anchor.append(icon, copy);
    else anchor.append(copy, icon);
    pagination.append(anchor);
  }
}

function applyDocumentationRoute() {
  const route = parseDocsRoute();
  const canonical = docsRoute(route.service, route.page, route.query.toString());
  const rawHash = location.hash;
  if (rawHash !== canonical) history.replaceState(null, '', `${location.pathname}${location.search}${canonical}`);

  const routeKey = `${route.service}/${route.page}`;
  const section = document.getElementById(route.page);
  document.querySelectorAll<HTMLElement>('.doc-section[id]').forEach((entry) => {
    const active = entry === section;
    entry.hidden = !active;
    entry.classList.toggle('page-active', active);
  });

  document.querySelectorAll<HTMLAnchorElement>('[data-doc-page]').forEach((link) => {
    const active = link.dataset.docService === route.service && link.dataset.docPage === route.page;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelectorAll<HTMLElement>('[data-service-tab]').forEach((tab) => {
    const active = tab.dataset.serviceTab === route.service;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  const page = pageFor(route.service, route.page);
  const service = documentationServices.find((entry) => entry.id === route.service);
  if (section && page) {
    renderPageToc(section, page);
    renderPagination(route);
    document.title = `${page.label} · ${service?.label ?? 'BMH Docs'}`;
  }

  const methodInput = document.querySelector<HTMLInputElement>('[data-method-search]');
  if (methodInput) {
    const method = route.page === 'methods' ? route.query.get('method') ?? '' : '';
    methodInput.value = method;
    renderMethodCatalog(method);
  }

  closeMobileSidebar();
  if (routeKey !== activeRouteKey) {
    activeRouteKey = routeKey;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function initializeDocumentationRouter() {
  document.querySelectorAll<HTMLAnchorElement>('[data-doc-page], [data-service-tab]').forEach((link) => {
    link.addEventListener('click', closeMobileSidebar);
  });
  window.addEventListener('hashchange', applyDocumentationRoute);
  applyDocumentationRoute();
}

hydrateIcons();
renderMethodCatalog();
renderUpdateGrid();
updateThemeButton();
initializeSearch();
initializeCopyButtons();
initializeDocumentationRouter();

document.querySelector<HTMLInputElement>('[data-method-search]')?.addEventListener('input', (event) => {
  renderMethodCatalog((event.currentTarget as HTMLInputElement).value);
});

document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('bmh-docs-theme', next); } catch {}
  updateThemeButton();
});

document.querySelector('[data-menu-toggle]')?.addEventListener('click', () => {
  const open = !document.body.classList.contains('mobile-sidebar-open');
  document.body.classList.toggle('mobile-sidebar-open', open);
  document.querySelector<HTMLButtonElement>('[data-menu-toggle]')?.setAttribute('aria-expanded', String(open));
  const backdrop = document.querySelector<HTMLElement>('[data-sidebar-backdrop]');
  if (backdrop) backdrop.hidden = !open;
});
document.querySelector('[data-sidebar-backdrop]')?.addEventListener('click', closeMobileSidebar);

const sidebarCollapsed = (() => {
  try { return localStorage.getItem('bmh-docs-sidebar') === 'collapsed'; } catch { return false; }
})();
document.body.classList.toggle('sidebar-collapsed', sidebarCollapsed);
document.querySelector('[data-collapse-sidebar]')?.addEventListener('click', () => {
  const collapsed = document.body.classList.toggle('sidebar-collapsed');
  try { localStorage.setItem('bmh-docs-sidebar', collapsed ? 'collapsed' : 'expanded'); } catch {}
});

window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMobileSidebar(); });
