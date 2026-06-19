import type { Translations } from './i18n/types';
import { getTranslations, toggleLang } from './i18n';
import { renderHeader } from './components/header';
import { homePage } from './pages/home';
import { aboutLiraPage } from './pages/about-lira';
import { donatePage } from './pages/donate';
import { contactPage } from './pages/contact';

type PageRenderer = (t: Translations) => string;

let teardownGallery: (() => void) | null = null;

const routes: Record<string, PageRenderer> = {
  '/': homePage,
  '/about-lira': aboutLiraPage,
  '/donate': donatePage,
  '/contact': contactPage,
};

const initGallery = (): (() => void) | null => {
  const stack = document.getElementById('gallery-stack');
  if (!stack) return null;

  const controller = new AbortController();
  const { signal } = controller;

  const originalItems = Array.from(stack.querySelectorAll<HTMLElement>('.gallery__item'));
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-gallery-dot]'));
  const modal = document.querySelector<HTMLElement>('[data-gallery-modal]');
  const modalImage = modal?.querySelector<HTMLImageElement>('.gallery-modal__image');
  const closeButton = modal?.querySelector<HTMLButtonElement>('[data-gallery-close]');
  const total = originalItems.length;
  if (total === 0) return null;

  originalItems.forEach((item, index) => {
    item.dataset.galleryIndex = String(index);
  });

  const createClone = (item: HTMLElement): HTMLElement => {
    const clone = item.cloneNode(true) as HTMLElement;
    clone.dataset.galleryIndex = item.dataset.galleryIndex ?? '0';
    clone.dataset.galleryClone = 'true';
    return clone;
  };

  const prefixClones = originalItems.map(createClone);
  const suffixClones = originalItems.map(createClone);
  stack.prepend(...prefixClones);
  stack.append(...suffixClones);

  const items = Array.from(stack.querySelectorAll<HTMLElement>('.gallery__item'));
  const photos = Array.from(stack.querySelectorAll<HTMLElement>('.gallery__photo'));
  const realStartIndex = prefixClones.length;

  let current = 0;
  let currentRenderedIndex = realStartIndex;
  let dragStartX = 0;
  let dragStartLeft = 0;
  let isDragging = false;
  let suppressClick = false;
  let isModalOpen = false;
  let resizeFrame: number | null = null;
  let scrollSettleTimer: number | null = null;

  const hideModal = (): void => {
    isModalOpen = false;
    modal?.setAttribute('hidden', '');
    document.body.classList.remove('has-gallery-modal');
  };

  const getCenteredLeft = (index: number): number => {
    const item = items[index];
    return Math.round(item.offsetLeft - (stack.clientWidth - item.clientWidth) / 2);
  };

  const getStableRenderedIndex = (index: number): number => {
    if (index < realStartIndex) {
      return index + total;
    }

    if (index >= realStartIndex + total) {
      return index - total;
    }

    return index;
  };

  const recenterCurrent = (): void => {
    currentRenderedIndex = realStartIndex + current;
    stack.scrollTo({
      left: getCenteredLeft(currentRenderedIndex),
      behavior: 'auto',
    });
    update();
  };

  const normalizeLoopPosition = (): void => {
    const stableIndex = getStableRenderedIndex(currentRenderedIndex);

    if (stableIndex !== currentRenderedIndex) {
      currentRenderedIndex = stableIndex;
      stack.scrollLeft = getCenteredLeft(currentRenderedIndex);
    }
  };

  const clearScrollSettleTimer = (): void => {
    if (scrollSettleTimer !== null) {
      window.clearTimeout(scrollSettleTimer);
      scrollSettleTimer = null;
    }
  };

  const scheduleScrollSettle = (): void => {
    clearScrollSettleTimer();
    scrollSettleTimer = window.setTimeout(() => {
      scrollSettleTimer = null;
      normalizeLoopPosition();
      update();
    }, 90);
  };

  const update = (): void => {
    items.forEach((item, index) => {
      item.classList.toggle('is-active', index === currentRenderedIndex);
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === current);
    });
  };

  const syncFromScroll = (): void => {
    const nextIndex = items.reduce((closestIndex, item, index) => {
      const viewportCenter = stack.scrollLeft + stack.clientWidth / 2;
      const currentDistance = Math.abs(item.offsetLeft + item.clientWidth / 2 - viewportCenter);
      const closestDistance = Math.abs(items[closestIndex].offsetLeft + items[closestIndex].clientWidth / 2 - viewportCenter);
      return currentDistance < closestDistance ? index : closestIndex;
    }, 0);

    const nextCurrent = Number(items[nextIndex].dataset.galleryIndex ?? '0');

    if (nextIndex !== currentRenderedIndex || nextCurrent !== current) {
      currentRenderedIndex = nextIndex;
      current = nextCurrent;
      update();
    }

    scheduleScrollSettle();
  };

  const goToRendered = (index: number, behavior: ScrollBehavior = 'smooth'): void => {
    currentRenderedIndex = index;
    current = Number(items[currentRenderedIndex].dataset.galleryIndex ?? '0');
    stack.scrollTo({
      left: getCenteredLeft(currentRenderedIndex),
      behavior,
    });
    update();
  };

  const goTo = (index: number): void => {
    const nextLogicalIndex = ((index % total) + total) % total;
    const matchingIndices = items
      .map((item, renderedIndex) => ({
        logicalIndex: Number(item.dataset.galleryIndex ?? '0'),
        renderedIndex,
      }))
      .filter(({ logicalIndex }) => logicalIndex === nextLogicalIndex);

    const target = matchingIndices.reduce((closest, candidate) => {
      if (!closest) return candidate;

      return Math.abs(candidate.renderedIndex - currentRenderedIndex) < Math.abs(closest.renderedIndex - currentRenderedIndex)
        ? candidate
        : closest;
    }, matchingIndices[0]);

    if (target) {
      goToRendered(target.renderedIndex);
    }
  };

  const closeModal = (): void => {
    if (!modal || modal.hasAttribute('hidden')) return;

    if (window.history.state?.galleryModal) {
      window.history.back();
      return;
    }

    hideModal();
  };

  const openModal = (image: HTMLImageElement): void => {
    if (isModalOpen) return;
    if (!modal || !modalImage) return;

    isModalOpen = true;
    modalImage.src = image.currentSrc || image.src;
    modalImage.alt = image.alt;
    modal.removeAttribute('hidden');
    document.body.classList.add('has-gallery-modal');
    window.history.pushState({ ...(window.history.state ?? {}), galleryModal: true }, '', window.location.href);
  };

  document.querySelector('[data-gallery-prev]')?.addEventListener('click', () => {
    goToRendered(currentRenderedIndex - 1);
  }, { signal });

  document.querySelector('[data-gallery-next]')?.addEventListener('click', () => {
    goToRendered(currentRenderedIndex + 1);
  }, { signal });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goTo(index);
    }, { signal });
  });

  stack.addEventListener('mousedown', (event) => {
    event.preventDefault();
    clearScrollSettleTimer();
    dragStartX = event.clientX;
    dragStartLeft = stack.scrollLeft;
    isDragging = true;
    suppressClick = false;
  }, { signal });

  stack.addEventListener('mousemove', (event) => {
    if (!isDragging) return;

    if (Math.abs(event.clientX - dragStartX) > 6) {
      suppressClick = true;
    }

    stack.scrollLeft = dragStartLeft - (event.clientX - dragStartX);
  }, { signal });

  stack.addEventListener('mouseup', () => {
    if (!isDragging) return;

    isDragging = false;
    syncFromScroll();
  }, { signal });

  stack.addEventListener('mouseleave', () => {
    if (isDragging) {
      syncFromScroll();
    }
    isDragging = false;
  }, { signal });

  stack.addEventListener('scroll', syncFromScroll, { passive: true, signal });

  photos.forEach((photo) => {
    const image = photo.querySelector<HTMLImageElement>('img');
    if (!image) return;

    photo.addEventListener('click', () => {
      if (suppressClick) {
        suppressClick = false;
        return;
      }

      openModal(image);
    }, { signal });
  });

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  }, { signal });

  closeButton?.addEventListener('click', () => {
    closeModal();
  }, { signal });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isModalOpen) {
      closeModal();
    }
  }, { signal });

  hideModal();
  window.addEventListener('resize', () => {
    clearScrollSettleTimer();

    if (resizeFrame !== null) {
      window.cancelAnimationFrame(resizeFrame);
    }

    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = null;
      normalizeLoopPosition();
      recenterCurrent();
    });
  }, { signal });

  update();
  goToRendered(realStartIndex, 'auto');

  return () => {
    clearScrollSettleTimer();

    if (resizeFrame !== null) {
      window.cancelAnimationFrame(resizeFrame);
    }

    controller.abort();
    hideModal();
  };
};

export const navigate = (path: string): void => {
  window.history.pushState({}, '', path);
  render();
};

export const render = (): void => {
  teardownGallery?.();
  teardownGallery = null;

  const t = getTranslations();
  const currentPath = window.location.pathname;
  const pageRenderer = routes[currentPath] ?? routes['/'];
  const app = document.getElementById('app')!;

  app.innerHTML = `
    ${renderHeader(t, currentPath)}
    <main class="main">
      <div class="container">
        ${pageRenderer(t)}
      </div>
    </main>
  `;

  app.querySelectorAll<HTMLAnchorElement>('[data-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(link.getAttribute('href') ?? '/');
    });
  });

  app.querySelector<HTMLButtonElement>('.lang-switch')?.addEventListener('click', () => {
    toggleLang();
    render();
  });

  teardownGallery = initGallery();
};
