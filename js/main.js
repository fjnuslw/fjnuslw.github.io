/* PC-98 十六色固定视窗 · 共享渐进增强交互（无 JS 完整可读可用） */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHomeStickyNavbar();
  initRailScrollSpy();
  initBlogFilter();
  initLocalClock();
  initActiveNavLink();
  initCompanion();
});

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!navbar || !toggle || !menu) return;

  if (!menu.id) menu.id = 'primary-navigation';
  toggle.setAttribute('aria-controls', menu.id);
  toggle.setAttribute('aria-expanded', 'false');

  let overlay = document.querySelector('.nav-overlay');
  if (!overlay) {
    overlay = document.createElement('button');
    overlay.type = 'button';
    overlay.className = 'nav-overlay';
    overlay.setAttribute('aria-label', '关闭菜单');
    overlay.hidden = true;
    navbar.appendChild(overlay);
  }

  let closeButton = menu.querySelector('.nav-close');
  if (!closeButton) {
    const closeItem = document.createElement('li');
    closeItem.className = 'nav-menu-close';
    closeItem.innerHTML = '<button class="nav-close" type="button" aria-label="关闭菜单"><span aria-hidden="true">×</span></button>';
    menu.prepend(closeItem);
    closeButton = closeItem.querySelector('.nav-close');
  }

  const mobileQuery = window.matchMedia('(max-width: 1040px)');
  let lastFocused = null;
  const isOpen = () => menu.classList.contains('active');

  function syncA11y(open) {
    if (mobileQuery.matches) {
      menu.setAttribute('aria-hidden', String(!open));
      if ('inert' in menu) menu.inert = !open;
    } else {
      menu.removeAttribute('aria-hidden');
      if ('inert' in menu) menu.inert = false;
    }
  }

  function openMenu() {
    if (!mobileQuery.matches) return;
    lastFocused = document.activeElement;
    menu.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', '关闭菜单');
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('active'));
    syncA11y(true);
    requestAnimationFrame(() => { if (isOpen()) closeButton.focus({ preventScroll: true }); });
  }

  function closeMenu(returnFocus = true) {
    menu.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '打开菜单');
    overlay.classList.remove('active');
    syncA11y(false);
    window.setTimeout(() => { if (!isOpen()) overlay.hidden = true; }, 190);
    if (returnFocus && lastFocused instanceof HTMLElement) lastFocused.focus();
  }

  toggle.addEventListener('click', () => (isOpen() ? closeMenu() : openMenu()));
  closeButton.addEventListener('click', () => closeMenu());
  overlay.addEventListener('click', () => closeMenu());
  menu.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => closeMenu(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && isOpen()) closeMenu(); });
  mobileQuery.addEventListener('change', () => { if (!mobileQuery.matches && isOpen()) closeMenu(false); else syncA11y(isOpen()); });
  syncA11y(false);
}

function initHomeStickyNavbar() {
  if (!document.body.classList.contains('home-page')) return;
  const hero = document.querySelector('.pc98-hero-canvas');
  if (!hero || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    const entry = entries[0];
    if (!entry) return;
    document.body.classList.toggle('is-scrolled', !entry.isIntersecting && window.scrollY > 120);
  }, { threshold: 0.05 });

  observer.observe(hero);
}

function initRailScrollSpy() {
  const links = [...document.querySelectorAll('[data-rail-link]')];
  if (!links.length || !('IntersectionObserver' in window)) return;

  const ids = [...new Set(links.map(link => link.dataset.railLink))];
  const sections = ids
    .map(id => ({ id, el: document.getElementById(id) }))
    .filter(item => item.el);

  const setCurrent = activeId => {
    links.forEach(link => {
      const active = link.dataset.railLink === activeId;
      link.classList.toggle('is-active', active);
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    if (visible.length) setCurrent(visible[0].target.id);
  }, { rootMargin: '-18% 0px -55% 0px', threshold: [0.1, 0.35] });

  sections.forEach(({ el }) => observer.observe(el));
}

function initBlogFilter() {
  const buttons = [...document.querySelectorAll('.filter-btn')];
  const cards = [...document.querySelectorAll('.writing-entry[data-tags]')];
  if (!buttons.length || !cards.length) return;

  const status = document.getElementById('blog-filter-status');

  function applyFilter(tag) {
    const wanted = tag.toLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const tags = (card.dataset.tags || '').toLowerCase().split(',').map(s => s.trim());
      const match = wanted === 'all' || tags.includes(wanted);
      card.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(btn => {
      const active = (btn.dataset.tag || '').toLowerCase() === wanted;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (status) {
      status.textContent = wanted === 'all' ? `显示全部 ${shown} 篇笔记` : `主题「${tag}」：${shown} 篇笔记`;
    }
  }

  buttons.forEach(btn => {
    btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
    btn.addEventListener('click', () => applyFilter(btn.dataset.tag || 'all'));
  });
}

function initLocalClock() {
  const nodes = [...document.querySelectorAll('[data-clock]')];
  if (!nodes.length) return;
  const fmt = new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', hour12: false });
  const render = () => {
    const text = `UTC+8 ${fmt.format(new Date())}`;
    nodes.forEach(node => { node.textContent = text; });
  };
  render();
  window.setInterval(render, 60000);
}

function initActiveNavLink() {
  const path = window.location.pathname.replace(/\/index\.html$/, '/');
  document.querySelectorAll('.navbar .nav-link').forEach(link => {
    const rawHref = link.getAttribute('href') || '';
    if (rawHref.startsWith('#')) return;
    const target = new URL(rawHref, window.location.href).pathname.replace(/\/index\.html$/, '/');
    const isMatch = path === target || (target.endsWith('/blog.html') && path.includes('/blog/')) || (target.endsWith('/projects.html') && path.includes('/projects/'));
    link.classList.toggle('active', isMatch);
    if (isMatch) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function initCompanion() {
  const brand = document.querySelector('.nav-inner .brand');
  const perch = document.querySelector('[data-companion-perch]');
  if (!brand || typeof window.HTMLDialogElement?.prototype.showModal !== 'function') return;

  const root = new URL('.', brand.href);
  const evaluation = new URL('projects/reposocratic.html#evaluation', root);
  const onProject = location.pathname === evaluation.pathname;
  const inNotebook = document.body.matches('.writing-page, .article-page');
  const readingBookmark = document.querySelector('.article-page .companion-bookmark');
  const directory = new URL('blog.html', root);
  const dialog = document.createElement('dialog');
  dialog.id = 'xiaozhi-dialog';
  dialog.className = 'companion-dialog';
  dialog.setAttribute('aria-labelledby', 'xiaozhi-name');
  dialog.innerHTML = `
    <header class="companion-titlebar">
      <h2 id="xiaozhi-name">小织<span>站内向导</span></h2>
      <button type="button" class="companion-close" aria-label="关闭小织的窗口">×</button>
    </header>
    <div class="companion-scene">
      <button type="button" class="companion-portrait" aria-label="摸摸小织的头" aria-describedby="xiaozhi-look" title="点点她，或向上轻轻拎起">
        <span class="companion-frame"><span class="companion-sprite" aria-hidden="true"></span></span>
        <span class="companion-pet-label">摸摸头</span>
      </button>
      <span id="xiaozhi-look" hidden>小织留着橙白双色刘海，戴着星芒发夹，白色编结系住一件蓝色鲸尾披风。</span>
      <div class="companion-speech" aria-live="polite" aria-atomic="true">
        <p></p>
        <a class="companion-destination" hidden></a>
      </div>
    </div>
    <div class="companion-actions">
      <button type="button" data-pick>挑篇笔记</button>
      <a data-guide></a>
    </div>`;
  document.body.append(dialog);

  const line = dialog.querySelector('.companion-speech p');
  const destination = dialog.querySelector('.companion-destination');
  const guide = dialog.querySelector('[data-guide]');
  guide.href = inNotebook ? directory.href : evaluation.href;
  guide.textContent = inNotebook ? '笔记目录' : '看项目评测';
  const greetings = [
    '你好呀，我叫小织。橙色星芒别在白发上，领口那枚白结是我自己编的。',
    '披风后面那对蓝色小鲸尾？走太快的时候，它会先我一步拐弯。',
    '要一起翻翻手帐吗？我把站里的技术笔记都收在里面了。'
  ];
  let nextGreeting = 0;
  let revision = 0;
  let catalog;
  let lastNote;

  function speak(pose, message, link) {
    dialog.dataset.pose = pose;
    line.textContent = message;
    destination.hidden = !link;
    if (link) {
      destination.href = link.href;
      destination.textContent = link.title;
    } else {
      destination.removeAttribute('href');
      destination.textContent = '';
    }
  }

  function openCompanion(event) {
    revision++;
    if (onProject) {
      speak('greet', '训练过程和评测表都在这一页。你想先翻哪一处？',
        { href: '#training-heading', title: '看训练过程' });
    } else if (readingBookmark) {
      const link = readingBookmark.querySelector('a');
      speak('read', readingBookmark.querySelector('span').textContent,
        { href: link.href, title: link.textContent });
    } else {
      speak('greet', inNotebook ? '一起读一会儿吧。想换个话题，我可以再挑一篇笔记。' : '嗨，我是小织。要我翻篇笔记给你吗？我连阅读时间也记下了。');
    }
    event.currentTarget.focus({ preventScroll: true });
    dialog.showModal();
  }

  function launcher(className, label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', dialog.id);
    button.setAttribute('aria-label', label);
    button.addEventListener('click', openCompanion);
    return button;
  }

  if (perch) {
    const homeButton = launcher('companion-perch', '打个招呼，打开小织的站内向导');
    homeButton.append(...perch.childNodes);
    homeButton.querySelector('.companion-caption').textContent = '打个招呼';
    perch.replaceWith(homeButton);
  }

  const navButton = launcher('companion-nav', '小织带读，打开小织的站内向导');
  navButton.innerHTML = '<span class="companion-sprite" aria-hidden="true"></span><span>小织带读</span>';
  brand.after(navButton);

  dialog.querySelector('.companion-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target.closest('a[href]')) {
      dialog.close();
    } else if (event.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    }
  });
  const portrait = dialog.querySelector('.companion-portrait');
  let grabbedAt = null;
  let lifted = false;
  portrait.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    grabbedAt = event.clientY;
    lifted = false;
    portrait.setPointerCapture(event.pointerId);
  });
  portrait.addEventListener('pointermove', event => {
    if (!event.isPrimary || grabbedAt === null) return;
    const height = Math.max(0, Math.min(12, grabbedAt - event.clientY));
    if (height > 4) lifted = true;
    portrait.style.setProperty('--lift', -height + 'px');
  });
  portrait.addEventListener('pointerup', event => {
    if (event.isPrimary && lifted) {
      revision++;
      speak('greet', '哎，靴子离地啦！等我的小鲸尾摆正，再带你去逛。');
    }
  });
  portrait.addEventListener('lostpointercapture', event => {
    if (!event.isPrimary) return;
    grabbedAt = null;
    portrait.style.removeProperty('--lift');
  });
  portrait.addEventListener('click', event => {
    if (event.detail && lifted) {
      lifted = false;
      return;
    }
    revision++;
    speak('greet', greetings[nextGreeting]);
    nextGreeting = (nextGreeting + 1) % greetings.length;
  });

  async function readCatalog() {
    const response = await fetch(new URL('blog/posts.json', root), { signal: window.AbortSignal?.timeout?.(7000) });
    if (!response.ok) throw new Error('笔记目录暂不可读');
    const posts = await response.json();
    return posts.filter(post => typeof post?.title === 'string' && post.title.trim()
      && /^blog\/[\w-]+\.html$/.test(post.url));
  }

  dialog.querySelector('[data-pick]').addEventListener('click', async () => {
    const request = ++revision;
    const fallback = { href: directory.href, title: '打开笔记目录' };
    speak('read', '让我翻翻手帐……');
    try {
      catalog ??= readCatalog().catch(error => { catalog = null; throw error; });
      const posts = await catalog;
      if (request !== revision || !dialog.open) return;
      const others = posts.filter(post => new URL(post.url, root).pathname !== location.pathname);
      if (!others.length) {
        catalog = null;
        speak('read', '手帐里暂时没有别的笔记。要去目录看看吗？', fallback);
        return;
      }
      const choices = others.length > 1 ? others.filter(post => post.url !== lastNote) : others;
      const note = choices[Math.floor(Math.random() * choices.length)];
      lastNote = note.url;
      const minutes = /^(\d+)\s*min$/i.exec(note.readTime)?.[1];
      const preview = typeof note.excerpt === 'string' && note.excerpt.trim() ? note.excerpt.trim() : '翻到了，今天读这篇怎么样？';
      speak('read', minutes ? `约 ${minutes} 分钟。${preview}` : preview, { href: new URL(note.url, root).href, title: note.title });
    } catch {
      if (request === revision && dialog.open) speak('read', '手帐一时没翻开。可以再挑一次，也可以直接去目录。', fallback);
    }
  });
}
