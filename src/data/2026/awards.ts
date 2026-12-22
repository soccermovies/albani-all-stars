import { screenQuotes, type ScreenQuote } from "../screen-quotes";

type AwardImage = {
  file: string;
  alt: string;
  credit: string;
  source: string;
  license?: string;
  stampSide?: 'left' | 'right';
};

export type FavoriteArt =
  | { kind: 'wicked' }
  | {
      kind: 'shirt';
      team: 'chelsea' | 'arsenal' | 'madrid' | 'england' | 'spain';
      lettering: string;
      number?: number;
    };

// Los favoritos personales no compiten con los premios del año.
export type Award = {
  category: string;
  label?: string;
  reason?: string;
  quote?: ScreenQuote;
} & (
  | { winner: string; nominees: string[]; image: AwardImage }
  | { winner: string; art: { kind: 'quote' } }
  | {
      favorite: string;
      stamp: 'Favorito' | 'Favorita';
      art: FavoriteArt;
      reason?: string;
      otherOptions?: string[];
      video?: { label: string; url: string };
    }
);

export const awards: Award[] = [
  {
    category: "Película del año",
    winner: "Proyecto Fin del Mundo",
    quote: screenQuotes.filmAward,
    nominees: ["The Children’s Hour", "Wicked"],
    reason: "Me gustó mucho cómo está filmada y me encariñé con los dos protagonistas.",
    image: {
      file: "project-hail-mary.webp",
      alt: "Póster de Proyecto Fin del Mundo con Ryland Grace.",
      credit: "Arte promocional · Sony Pictures",
      source: "https://www.sonypictures.co.uk/movies/project-hail-mary",
    },
  },
  {
    category: "Serie del año",
    winner: "Pluribus",
    quote: screenQuotes.seriesAward,
    nominees: ["Bridgerton", "Enemies with Benefits"],
    reason: "Me identifiqué con Carol y me encantó Zosia.",
    image: {
      file: "pluribus.webp",
      stampSide: "right",
      alt: "Arte promocional de Pluribus con Carol sobre un fondo amarillo.",
      credit: "Arte promocional · Apple TV",
      source: "https://www.apple.com/tv-pr/originals/pluribus/episodes-images/",
    },
  },
  {
    category: "Personaje del año",
    winner: "Zosia (Pluribus)",
    nominees: ["Lal (Lallalin)", "Elise (The Body)"],
    reason: "Zosia fue el personaje que más me llamó la atención por su cercanía, su misterio y la forma en que acompaña a Carol.",
    image: {
      file: "zosia.webp",
      alt: "Karolina Wydra como Zosia en Pluribus.",
      credit: "Fotograma de Apple TV vía TVLine",
      source: "https://www.tvline.com/2056643/karolina-wydra-performance-pluribus-zosia-episode-8/",
    },
  },
  {
    category: "Canción del año",
    winner: "Drop Dead",
    nominees: ["Maggots for Brains", "Loser"],
    reason: "Esta canción se volvió imposible de separar de una serie que estaba viendo y terminó acompañándome durante gran parte del año.",
    image: {
      file: "drop-dead.webp",
      alt: "Edición en vinilo rosa del sencillo drop dead.",
      credit: "Arte del sencillo · Tienda oficial de Olivia Rodrigo",
      source: "https://store.oliviarodrigo.com/collections/girlsoinlove/products/drop-dead-chewing-gum-7-vinyl",
    },
  },
  {
    category: "Artista del año",
    winner: "Olivia Rodrigo",
    nominees: ["Taylor Swift", "Ariana Grande"],
    reason: "Fue la artista que más disfruté escuchar y sacó mi álbum favorito.",
    image: {
      file: "olivia-rodrigo.webp",
      alt: "Olivia Rodrigo durante su actuación en Glastonbury.",
      credit: "Raph_PH · Glastonbury 2025 · Imagen redimensionada",
      source: "https://commons.wikimedia.org/wiki/File:Glasto2025-595.jpg",
      license: "https://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    category: "Álbum del año",
    winner: "you seem pretty sad for a girl",
    nominees: ["Wicked: Por siempre", "evermore"],
    reason: "Es el álbum que más disfruté escuchar y el que mejor representó la mezcla de sentimientos de este año.",
    image: {
      file: "you-seem-pretty-sad.webp",
      alt: "Olivia Rodrigo boca abajo en un columpio en la portada del álbum.",
      credit: "Portada del álbum vía Relevant Records",
      source: "https://www.relevantrecordcafe.co.uk/products/olivia-rodrigo-you-seem-pretty-sad-for-a-girl-so-in-love",
    },
  },
  {
    category: "Frase del año",
    label: "Frases",
    winner: "Fumar lumpia",
    art: { kind: "quote" },
  },
  {
    category: "Personaje favorito de películas",
    label: "Wicked",
    favorite: "Elphaba",
    stamp: "Favorito",
    otherOptions: ["Iron Man"],
    reason: "Elphaba fue mi personaje favorito por su fuerza, su transformación y la valentía con la que enfrenta las consecuencias de sus decisiones.",
    art: { kind: "wicked" },
  },
  {
    category: "Equipo femenino favorito",
    label: "Equipo",
    favorite: "Chelsea femenino",
    stamp: "Favorito",
    otherOptions: ["2.º — Barcelona femenino", "3.º — Real Madrid femenino"],
    art: { kind: "shirt", team: "chelsea", lettering: "Chelsea" },
  },
  {
    category: "Jugadora favorita",
    label: "Jugadora",
    favorite: "Alessia Russo",
    stamp: "Favorita",
    otherOptions: ["Caroline Graham Hansen", "Ellie Carpenter (Chelsea)"],
    // https://www.arsenal.com/fixtures/women/players
    art: { kind: "shirt", team: "arsenal", lettering: "Russo", number: 23 },
  },
  {
    category: "Jugador favorito del Real Madrid",
    label: "Real Madrid",
    favorite: "Arda Güler",
    stamp: "Favorito",
    reason: "Su gol contra el Bayern fue el mejor del año. Mbappé quedó segundo y Bellingham, tercero.",
    video: {
      label: "Ver el gol de Arda Güler contra el Bayern en YouTube",
      url: "https://www.youtube.com/watch?v=IBIS0ZvH2Cw",
    },
    art: { kind: "shirt", team: "madrid", lettering: "Güler", number: 15 },
  },
  {
    category: "Jugador favorito del Mundial 2026",
    label: "Mundial",
    favorite: "Pau Cubarsí",
    stamp: "Favorito",
    reason: "Me gustó cómo jugó durante todo el torneo.",
    otherOptions: ["Jude Bellingham", "Harry Kane", "Kylian Mbappé"],
    art: { kind: "shirt", team: "spain", lettering: "Cubarsí" },
  },
];
