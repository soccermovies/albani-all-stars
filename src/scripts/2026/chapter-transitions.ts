const edition = document.querySelector('.edition-2026');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
let activeTransition: ViewTransition | undefined;

function clearTransition() {
  activeTransition = undefined;
  delete root.dataset.chapterTransition;
  root.style.removeProperty('--memory-strip');
}

edition?.addEventListener('click', (event) => {
  if (!(event instanceof MouseEvent) || !(event.target instanceof Element)) return;

  const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      link.target || link.hasAttribute('download')) return;

  const hash = link.hash;
  const chapter = document.getElementById(hash.slice(1));
  if (!chapter) return;
  if (chapter.parentElement !== edition && !chapter.matches('.scene-page')) return;

  if (activeTransition) {
    activeTransition.skipTransition();
    clearTransition();
    return;
  }

  // Keep native anchor navigation for keyboard activation and reduced motion.
  if (event.detail === 0 || reducedMotion.matches ||
      typeof document.startViewTransition !== 'function') return;

  event.preventDefault();
  const direction = link.rel === 'prev' || hash === '#opening' ? 'back' : 'forward';
  const entrance = link.dataset.chapterEntrance ?? chapter.dataset.chapterEntrance ?? direction;
  if (entrance === 'first-memory') {
    // Expand the incoming frame from the actual bounds of the first print.
    const art = chapter.querySelector('.memory-art')?.getBoundingClientRect();
    if (art) {
      const top = art.top - chapter.getBoundingClientRect().top;
      const bottom = Math.max(0, root.clientHeight - top - art.height);
      root.style.setProperty('--memory-strip', `inset(${top}px ${root.clientWidth - art.right}px ${bottom}px ${art.left}px)`);
    }
  }
  root.dataset.chapterTransition = entrance;

  const transition = document.startViewTransition(() => {
    if (activeTransition !== transition) return;
    if (location.hash === hash) {
      chapter.scrollIntoView();
      chapter.focus({ preventScroll: true });
    } else {
      location.hash = hash;
    }
  });
  activeTransition = transition;

  // A skipped transition rejects ready, even though navigation can still succeed.
  void transition.ready.catch(() => {});
  const finish = () => {
    if (activeTransition === transition) clearTransition();
  };
  void transition.finished.then(finish, finish);
});
