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
