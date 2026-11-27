export const HERO_AUTOPLAY_MS = 4800;

type EmblaApi = {
  selectedScrollSnap: () => number;
  scrollTo: (n: number) => void;
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollNext: () => boolean;
  on: (event: string, cb: () => void) => void;
};

function restartProgress(progressEl: HTMLElement) {
  progressEl.style.animation = 'none';
  progressEl.style.transform = 'scaleX(0)';
  void progressEl.offsetWidth;
  progressEl.style.animation = `hero-embla-progress ${HERO_AUTOPLAY_MS}ms linear forwards`;
}

function bindHeroDots(wrapper: HTMLElement, api: EmblaApi, onUserNav: () => void) {
  const dotsRoot = wrapper.querySelector('[data-hero-embla-dots]');
  if (!dotsRoot) return;

  const dots = Array.from(dotsRoot.querySelectorAll<HTMLButtonElement>('[data-hero-embla-dot]'));

  const syncProgress = () => {
    const index = api.selectedScrollSnap();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    dots.forEach((dot, i) => {
      const progress = dot.querySelector<HTMLElement>('[data-hero-embla-progress]');
      if (!progress) return;

      progress.style.animation = 'none';
      progress.style.transform = i === index && reducedMotion ? 'scaleX(1)' : 'scaleX(0)';

      if (i === index && !reducedMotion) {
        restartProgress(progress);
      }
    });
  };

  const setActive = () => {
    const index = api.selectedScrollSnap();
    dots.forEach((dot, i) => {
      const active = i === index;
      dot.dataset.active = active ? 'true' : 'false';
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
      dot.tabIndex = active ? 0 : -1;
    });
    syncProgress();
  };

  dots.forEach((dot) => {
    const index = Number(dot.getAttribute('data-hero-embla-dot'));
    dot.addEventListener('click', () => {
      api.scrollTo(index);
      onUserNav();
    });
  });

  api.on('select', setActive);
  api.on('reInit', setActive);
  setActive();
}

function bindHeroArrows(wrapper: HTMLElement, api: EmblaApi, onUserNav: () => void) {
  const prev = wrapper.querySelector<HTMLButtonElement>('[data-hero-embla-prev]');
  const next = wrapper.querySelector<HTMLButtonElement>('[data-hero-embla-next]');

  prev?.addEventListener('click', () => {
    api.scrollPrev();
    onUserNav();
  });

  next?.addEventListener('click', () => {
    api.scrollNext();
    onUserNav();
  });
}

function createAutoAdvance(api: EmblaApi, root: HTMLElement) {
  let timer = 0;
  let paused = false;

  const clear = () => {
    if (timer) window.clearTimeout(timer);
    timer = 0;
  };

  const isVisible = () => {
    const rect = root.getBoundingClientRect();
    return rect.bottom > 80 && rect.top < window.innerHeight - 80;
  };

  const restart = () => {
    clear();
    if (paused || document.hidden) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    timer = window.setTimeout(() => {
      if (paused || document.hidden || !isVisible()) {
        restart();
        return;
      }
      if (api.canScrollNext()) api.scrollNext();
      else api.scrollTo(0);
      // `select` handler below restarts the timer after the slide changes
    }, HERO_AUTOPLAY_MS);
  };

  const pause = () => {
    paused = true;
    clear();
  };

  const resume = () => {
    paused = false;
    restart();
  };

  api.on('select', restart);
  api.on('reInit', restart);

  root.addEventListener('mouseenter', pause);
  root.addEventListener('mouseleave', resume);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clear();
    else if (!paused) restart();
  });

  restart();
  return { restart, pause, resume, clear };
}

async function initHeroCarousels(root: ParentNode = document) {
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-hero-embla]')].filter(
    (node) => node.dataset.heroEmblaReady !== 'true',
  );
  if (!nodes.length) return;

  const { createCarousel } = await import('@starwind-ui/runtime/carousel');

  nodes.forEach((carouselRoot) => {
    const wrapper = carouselRoot.closest('[data-hero-embla-wrap]');
    if (!wrapper) return;

    carouselRoot.dataset.heroEmblaReady = 'true';

    const instance = createCarousel(carouselRoot, {
      opts: { loop: true, align: 'start', duration: 22, watchDrag: true },
    });

    const api = instance.api as EmblaApi;
    const auto = createAutoAdvance(api, carouselRoot);

    // Relayout after picture/webp sources resolve so snaps aren't stuck on slide 0.
    requestAnimationFrame(() => {
      instance.reInit({ loop: true, align: 'start', duration: 22, watchDrag: true });
      auto.restart();
    });
    window.setTimeout(() => {
      instance.reInit({ loop: true, align: 'start', duration: 22, watchDrag: true });
      auto.restart();
    }, 250);

    bindHeroDots(wrapper as HTMLElement, api, () => auto.restart());
    bindHeroArrows(wrapper as HTMLElement, api, () => auto.restart());

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && !document.hidden) auto.resume();
        else auto.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(carouselRoot);
  });
}

export function setupHeroEmbla() {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(max-width: 1023px)').matches) return;

  const run = () => {
    void initHeroCarousels();
  };

  run();
  document.addEventListener('astro:page-load', run);
}
