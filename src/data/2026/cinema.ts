import { films, type Film } from './films.ts';

// Conserva también a quienes empatan con el quinto elemento de la lista ordenada.
function topFive<T>(ordered: T[], score: (item: T) => number) {
  return ordered.filter((item, i) => i < 5 || score(item) === score(ordered[4]));
}

const rated = films.filter((film): film is Film & { rating: number } => film.rating !== null);
const ascending = rated.sort((a, b) => a.rating - b.rating);
const animatedIds = ['tt1756855', 'tt26443616', 'tt29781139'];
const animated = animatedIds.map(id => {
  const film = rated.find(item => item.id === id);
  if (!film) throw new Error(`Película animada no encontrada en el diario: ${id}`);
  return film;
});

export const filmTops = [
  { title: 'Mejor valoradas', items: topFive([...ascending].reverse(), film => film.rating) },
  { title: 'Peor valoradas', items: topFive(ascending, film => film.rating) },
  { title: 'Animadas', items: animated },
];

// Una película del diario ilustra cada género de las dos clasificaciones.
const genrePosters: Record<string, string> = {
  Drama: 'tt5363618',
  Comedia: 'tt26443616',
  Suspenso: 'tt0047396',
  Romance: 'tt0382189',
  Terror: 'tt1312221',
  Documental: 'tt13524234',
  Historia: 'tt35511966',
  Biografía: 'tt10948718',
  Bélico: 'tt6841122',
  Deporte: 'tt32916440',
};

const genres = new Set(films.flatMap(film => film.genres));
const counts = Array.from(genres, name => {
  const viewed = films.filter(film => film.genres.includes(name));
  const scored = rated.filter(film => film.genres.includes(name));
  const total = scored.reduce((sum, film) => sum + film.rating, 0);
  const example = viewed.find(film => film.id === genrePosters[name]);
  return { name, example, count: viewed.length, rated: scored.length, mean: scored.length ? total / scored.length : 0 };
});

const mostViewed = counts.sort((a, b) => b.count - a.count);
const highestRated = counts.filter(genre => genre.rated > 0).sort((a, b) => b.mean - a.mean);

export const genreTops = [
  { title: 'Más vistos', items: topFive(mostViewed, genre => genre.count) },
  { title: 'Mejor valorados', items: topFive(highestRated, genre => genre.mean) },
];
