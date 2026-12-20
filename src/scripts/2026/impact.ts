const chapter = document.querySelector<HTMLElement>('#the-impact');

if (chapter) {
  const intro = chapter.querySelector<HTMLElement>('.impact-stage')!;
  const quote = intro.querySelector('.impact-quote')!;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // The focused section can still be the chapter itself on entry via #the-impact.
  function move(target: EventTarget | null, direction: 'prev' | 'next') {
    if (!(target instanceof Element)) return;
    const scene = target.closest('.scene-page') ?? intro;
    scene.querySelector<HTMLAnchorElement>(`.scene-nav [rel="${direction}"]`)?.click();
  }

  chapter.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.target instanceof Element && event.target.closest('details, .chapter-index-trigger')) return;
    event.preventDefault();
    move(event.target, event.key === 'ArrowRight' ? 'next' : 'prev');
  });

  let start: Touch | undefined;
  chapter.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : undefined;
  }, { passive: true });
  chapter.addEventListener('touchcancel', () => { start = undefined; }, { passive: true });
  chapter.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = undefined;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(event.target, dx < 0 ? 'next' : 'prev');
  }, { passive: true });

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      if (!reducedMotion.matches && !chapter.matches(':focus-within')) intro.dataset.intro = 'playing';
    });
    observer.observe(quote);
    reducedMotion.addEventListener('change', () => {
      observer.disconnect();
      delete intro.dataset.intro;
    }, { once: true });
  }
}

export {};
