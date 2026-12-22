const cinema = document.querySelector<HTMLElement>('.cinema');
const genres = document.querySelector<HTMLElement>('.genre-tops');

if (cinema) {
  const buttons = cinema.querySelectorAll<HTMLButtonElement>('.movie-switch button');
  const groups = cinema.querySelectorAll('.movie-set');
  const sets = Array.from(groups, group => Array.from(group.querySelectorAll<HTMLElement>('.movie')));
  const [previous, next] = cinema.querySelectorAll<HTMLButtonElement>('.movie-nav button');
  const counter = cinema.querySelector('.film-index')!;
  const status = cinema.querySelector('.film-status')!;
  const cutoff = cinema.querySelector<HTMLElement>('.cutoff')!;
  const positions = sets.map(() => 0);
  let active = 0;

  function showFilm() {
    const movies = sets[active];
    const current = positions[active];
    const count = movies.length;
    cutoff.hidden = count < 5;
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === active));
      groups[i].setAttribute('aria-hidden', String(i !== active));
    });

    for (const group of sets) {
      for (const movie of group) movie.dataset.position = 'back';
    }
    movies[(current + count - 1) % count].dataset.position = 'left';
    movies[(current + 1) % count].dataset.position = 'right';
    movies[current].dataset.position = 'front';

    counter.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(count).padStart(2, '0');
    const title = movies[current].querySelector('h4')!.textContent;
    const rating = movies[current].querySelector('.film-rating span:last-child')!.textContent;
    status.textContent = `${buttons[active].textContent}. Película ${current + 1} de ${count}. ${title}, ${rating}.`;
  }

  function move(step: number) {
    const count = sets[active].length;
    positions[active] = (positions[active] + step + count) % count;
    showFilm();
  }

  buttons.forEach((button, i) => button.addEventListener('click', () => {
    active = i;
    showFilm();
  }));
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  cinema.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });

  let start: Touch | undefined;
  cinema.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : undefined;
  }, { passive: true });
  cinema.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = undefined;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1);
  }, { passive: true });

  showFilm();
  cinema.classList.add('interactive');
}

if (genres) {
  const buttons = genres.querySelectorAll('button');
  const lists = genres.querySelectorAll<HTMLElement>('.genre-list');
  function selectGenreTop(index: number) {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(index === i));
      lists[i].hidden = index !== i;
    });
  }

  buttons.forEach((button, i) => button.addEventListener('click', () => selectGenreTop(i)));
  selectGenreTop(0);
  genres.classList.add('interactive');
}

