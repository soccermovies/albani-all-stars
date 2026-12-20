import { films, type Film } from './films.ts';

// Conserva también a quienes empatan con el quinto elemento de la lista ordenada.
function topFive<T>(ordered: T[], score: (item: T) => number) {
  return ordered.filter((item, i) => i < 5 || score(item) === score(ordered[4]));
}

const rated = films.filter((film): film is Film & { rating: number } => film.rating !== null);
const ascending = rated.sort((a, b) => a.rating - b.rating);

export const filmTops = [
  { title: 'Mejor valoradas', items: topFive([...ascending].reverse(), film => film.rating) },
  { title: 'Peor valoradas', items: topFive(ascending, film => film.rating) },
];

const genres = new Set(films.flatMap(film => film.genres));
const counts = Array.from(genres, name => {
  const viewed = films.filter(film => film.genres.includes(name));
  const scored = rated.filter(film => film.genres.includes(name));
  const total = scored.reduce((sum, film) => sum + film.rating, 0);
  return { name, count: viewed.length, rated: scored.length, mean: scored.length ? total / scored.length : 0 };
});

const mostViewed = counts.sort((a, b) => b.count - a.count);
const highestRated = counts.filter(genre => genre.rated > 0).sort((a, b) => b.mean - a.mean);

export const genreTops = [
  { title: 'Más vistos', items: topFive(mostViewed, genre => genre.count) },
  { title: 'Mejor valorados', items: topFive(highestRated, genre => genre.mean) },
];
