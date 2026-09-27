const header = document.querySelector<HTMLElement>('.site-header');
const menu = document.querySelector<HTMLElement>('#menu-principal');
const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const label = document.querySelector<HTMLElement>('[data-menu-label]');
if (header && menu && toggle && label) {
  header.classList.add('enhanced');
  toggle.hidden = false;
  const setMenu = (open: boolean, restoreFocus = false) => {
    toggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
    label.textContent = open ? 'Fechar' : 'Menu';
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', event => {
    const target = event.target as Element;
    const link = target.closest<HTMLAnchorElement>('a');
    if (!link) return;
    setMenu(false);
    if (link.hash && link.origin === location.origin) {
      const destination = document.querySelector<HTMLElement>(link.hash);
      if (destination) { destination.setAttribute('tabindex', '-1'); destination.focus({ preventScroll: true }); }
    }
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setMenu(false, true); });
  document.addEventListener('click', event => { if (!header.contains(event.target as Node)) setMenu(false); });
  document.addEventListener('focusin', event => { if (!header.contains(event.target as Node)) setMenu(false); });
  window.matchMedia('(min-width: 1100px)').addEventListener('change', () => setMenu(false));
}

if ('IntersectionObserver' in window) {
  const links = document.querySelectorAll<HTMLAnchorElement>('.site-nav > a[href^="#"]');
  const sections = [...links].map(link => document.querySelector(link.hash)).filter((section): section is Element => !!section);
  const navObserver = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      links.forEach(link => { if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    }
  }, { rootMargin: '-15% 0px -55% 0px' });
  sections.forEach(section => navObserver.observe(section));

  const bar = document.querySelector<HTMLElement>('.mobile-contact');
  if (bar) {
    const visible = new Set<Element>();
    // Ignore the strip covered by the sticky header, so the bar returns as soon as the hero buttons scroll out of sight.
    const headerOffset = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
    const contactObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
      bar.classList.toggle('is-hidden', visible.size > 0);
    }, { rootMargin: `-${headerOffset}px 0px 0px 0px` });
    document.querySelectorAll('.hero-actions, #contato, .site-footer').forEach(element => contactObserver.observe(element));
  }
}

const dialog = document.querySelector<HTMLDialogElement>('.photo-dialog');
if (dialog && typeof dialog.showModal === 'function') {
  const photo = dialog.querySelector<HTMLImageElement>('img');
  const caption = dialog.querySelector('figcaption');
  let opener: HTMLAnchorElement | null = null;
  document.querySelectorAll<HTMLAnchorElement>('[data-gallery]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !photo || !caption) return;
      event.preventDefault();
      opener = link;
      photo.src = link.href;
      photo.alt = link.querySelector('img')?.alt ?? 'Comunidade Interação';
      caption.textContent = link.dataset.caption ?? '';
      dialog.showModal();
      document.body.classList.add('dialog-open');
    });
  });
  dialog.querySelector('button')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); opener?.focus({ preventScroll: true }); });
}

// Entrance animations: sections appear as they scroll into view. Without JavaScript,
// or with reduced motion, everything stays visible (see global.css).
(window as Window & { __revealReady?: boolean }).__revealReady = true;
const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
const revealTargets = [...document.querySelectorAll<HTMLElement>('[data-reveal], [data-animate]')];
if (!prefersMotion || !('IntersectionObserver' in window)) {
  revealTargets.forEach(element => element.classList.add('is-visible'));
} else {
  revealTargets.forEach(element => {
    if (!element.hasAttribute('data-reveal')) return;
    const siblings = [...(element.parentElement?.children ?? [])].filter(child => child.hasAttribute('data-reveal'));
    const position = siblings.indexOf(element);
    if (position > 0) element.style.setProperty('--reveal-delay', `${Math.min(position, 5) * 90}ms`);
  });
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  revealTargets.forEach(element => revealObserver.observe(element));
}

// Hero numbers count up once (03 unidades, 04+ anos).
if (prefersMotion) {
  document.querySelectorAll<HTMLElement>('.hero-facts .fact-number').forEach(number => {
    const text = number.firstChild;
    if (!text || text.nodeType !== Node.TEXT_NODE) return;
    const target = Number.parseInt(text.textContent ?? '', 10);
    if (!Number.isFinite(target) || target <= 0) return;
    const pad = (text.textContent ?? '').trim().length;
    const duration = 900;
    let start = 0;
    const step = (time: number) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      text.textContent = String(Math.round(target * eased)).padStart(pad, '0');
      if (progress < 1) requestAnimationFrame(step);
    };
    text.textContent = '0'.padStart(pad, '0');
    window.setTimeout(() => requestAnimationFrame(step), 450);
  });
}

// Copy the WhatsApp number (the button only appears where the clipboard is available).
document.querySelectorAll<HTMLButtonElement>('button[data-copy]').forEach(button => {
  if (!navigator.clipboard || !window.isSecureContext) return;
  button.hidden = false;
  const status = button.parentElement?.querySelector<HTMLElement>('.copy-status');
  button.addEventListener('click', async () => {
    const value = button.dataset.copy ?? '';
    try {
      await navigator.clipboard.writeText(value);
      if (status) status.textContent = 'Número copiado.';
    } catch {
      if (status) status.textContent = `Não foi possível copiar. O número é ${value}.`;
    }
  });
});
