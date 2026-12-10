const MOBILE_BREAKPOINT = '(max-width: 599px)';

export const initMobileMenu = (): (() => void) | null => {
  const toggle = document.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  const panel = menu?.querySelector<HTMLElement>('.mobile-menu__panel');

  if (!toggle || !menu || !panel) return null;

  const controller = new AbortController();
  const { signal } = controller;
  const mediaQuery = window.matchMedia(MOBILE_BREAKPOINT);
  let isOpen = false;

  const getFocusableElements = (): HTMLElement[] => Array.from(
    panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  );

  const close = (restoreFocus = true): void => {
    if (!isOpen) return;

    isOpen = false;
    menu.hidden = true;
    menu.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.classList.remove('is-active');
    document.body.classList.remove('has-mobile-menu');

    if (restoreFocus && mediaQuery.matches) {
      toggle.focus();
    }
  };

  const open = (): void => {
    if (isOpen || !mediaQuery.matches) return;

    isOpen = true;
    menu.hidden = false;
    menu.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.classList.add('is-active');
    document.body.classList.add('has-mobile-menu');
    window.requestAnimationFrame(() => getFocusableElements()[0]?.focus());
  };

  toggle.addEventListener('click', () => {
    if (isOpen) {
      close();
    } else {
      open();
    }
  }, { signal });

  menu.querySelectorAll<HTMLElement>('[data-mobile-menu-close]').forEach((element) => {
    element.addEventListener('click', () => close(), { signal });
  });

  document.addEventListener('keydown', (event) => {
    if (!isOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusableElements = getFocusableElements();
    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];

    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, { signal });

  mediaQuery.addEventListener('change', () => close(false), { signal });

  return () => {
    controller.abort();
    close(false);
  };
};
