const picker = document.querySelector<HTMLElement>('.award-picker');
const selector = document.querySelector<HTMLElement>('.award-selector');
const buttons = Array.from(selector?.querySelectorAll('button') ?? []);
const indicator = selector?.querySelector<HTMLElement>('.award-indicator');
const awards = Array.from(document.querySelectorAll<HTMLElement>('.awards-list > .award'));
const announcement = document.querySelector('.award-announcement');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// CSS owns the timing. Only a replay needs to reset the same element's timeline.
function revealAward(award: HTMLElement) {
  if (award.hasAttribute('data-reveal')) {
    award.removeAttribute('data-reveal');
    void award.offsetWidth;
  }
  award.setAttribute('data-reveal', '');
}

if (picker && selector && indicator && buttons.length && buttons.length === awards.length) {
  let current = 0;
  let indicatorMotion: Animation | undefined;
  awards.slice(1).forEach((award) => { award.hidden = true; });

  // Play the first panel once, whether the visitor scrolls or follows a chapter link.
  const firstPanel = awards[0].querySelector('.award-art');
  let entrance: IntersectionObserver | undefined;
  if (location.hash === '#the-awards' && !reducedMotion.matches) {
    revealAward(awards[0]);
  } else if (firstPanel && 'IntersectionObserver' in window && !reducedMotion.matches) {
    awards[0].dataset.reveal = 'queued';
    entrance = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.35) return;
      entrance?.disconnect();
      if (reducedMotion.matches || document.querySelector('.the-awards:focus-visible')) {
        awards[0].removeAttribute('data-reveal');
      } else awards[0].dataset.reveal = '';
    }, { threshold: 0.35 });
    entrance.observe(firstPanel);
  }

  const placeIndicator = (button: HTMLButtonElement, animate = false) => {
    // Use the position currently on screen, including any interrupted slide.
    const previous = animate ? indicator.getBoundingClientRect() : undefined;
    indicatorMotion?.cancel();
    indicator.style.left = `${button.offsetLeft}px`;
    indicator.style.top = `${button.offsetTop + button.offsetHeight - 3}px`;
    indicator.style.width = `${button.offsetWidth}px`;

    const left = button.offsetLeft - (selector.clientWidth - button.offsetWidth) / 2;
    selector.scrollTo({ left, behavior: animate ? 'smooth' : 'instant' });

    if (!previous?.width) return;
    const next = indicator.getBoundingClientRect();
    if (Math.abs(previous.top - next.top) > 1) return;

    indicatorMotion = indicator.animate([
      { transform: `translateX(${previous.left - next.left}px) scaleX(${previous.width / next.width})` },
      { transform: 'none' },
    ], { duration: 180, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  };

  function selectAward(index: number, event: MouseEvent) {
    entrance?.disconnect();
    const button = buttons[index];
    const award = awards[index];
    const animate = event.detail > 0 && !reducedMotion.matches;

    if (index !== current) {
      awards[current].removeAttribute('data-reveal');
      awards[current].hidden = true;
      buttons[current].setAttribute('aria-pressed', 'false');
      current = index;
      award.hidden = false;
      button.setAttribute('aria-pressed', 'true');
      placeIndicator(button, animate);

      if (announcement) {
        const winner = award.querySelector('.award-winner strong')?.textContent;
        const category = award.querySelector('h3')!.textContent;
        const result = award.dataset.kind === 'favorite' ? winner : `Ganó ${winner}`;
        announcement.textContent = `${category}. ${result}.`;
      }
    }

    if (animate) revealAward(award);
    else award.removeAttribute('data-reveal');
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', event => selectAward(index, event));
  });

  const [previous, next] = picker.querySelectorAll<HTMLButtonElement>(':scope > button');
  previous.addEventListener('click', event => selectAward((current + awards.length - 1) % awards.length, event));
  next.addEventListener('click', event => selectAward((current + 1) % awards.length, event));

  picker.hidden = false;
  placeIndicator(buttons[current]);
  const selectorLayout = new ResizeObserver(() => placeIndicator(buttons[current]));
  selectorLayout.observe(selector);
  buttons.forEach((button) => selectorLayout.observe(button));

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      entrance?.disconnect();
      indicatorMotion?.cancel();
      awards[current].removeAttribute('data-reveal');
    }
  });
}
