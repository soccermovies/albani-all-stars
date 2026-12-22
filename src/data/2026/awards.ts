import { screenQuotes, type ScreenQuote } from "../screen-quotes";

type AwardImage = {
  file: string;
  alt: string;
  credit: string;
  source?: string;
  license?: string;
  stampSide?: 'left' | 'right';
};

type Candidate = {
  name: string;
  thumbnail: string;
  detail?: string;
  place?: number;
};

type Selection =
  | { winner: string }
  | { favorite: string; stamp: 'Favorito' | 'Favorita' };

export type Award = {
  category: string;
  label?: string;
  reason?: string;
  quote?: ScreenQuote;
  video?: { label: string; url: string };
} & (
  | (Selection & { image: AwardImage; nominees: Candidate[]; nomineesLabel?: string })
  | { winner: string; runnersUp: { text: string; lang?: string }[] }
);

const dunePosters = "https://dunenewsnet.com/2026/03/dune-part-three-character-posters-revealed/";
const mbappe = { name: "Kylian Mbappé", thumbnail: "mbappe" };
const bellingham = { name: "Jude Bellingham", thumbnail: "bellingham" };

export const awards: Award[] = [
  {
    category: "Película del año",
    winner: "Proyecto Fin del Mundo",
    quote: screenQuotes.filmAward,
    nominees: [
      { name: "The Children’s Hour", thumbnail: "childrens-hour" },
      { name: "Wicked", thumbnail: "wicked" },
    ],
    reason: "Me gustó mucho cómo está filmada y me encariñé con los dos protagonistas.",
    image: {
      file: "project-hail-mary.webp",
      alt: "Póster de Proyecto Fin del Mundo con Ryland Grace.",
      credit: "Arte promocional · Sony Pictures",
      source: "https://www.sonypictures.co.uk/movies/project-hail-mary",
    },
  },
  {
    category: "Mejor actriz de cine",
    label: "Actriz",
    winner: "Zendaya",
    reason: "Por su actuación en Dune: Part Three.",
    nomineesLabel: "Otras opciones",
    image: {
      file: "zendaya.webp",
      alt: "Zendaya como Chani en el cartel de Dune: Part Three.",
      credit: "Warner Bros. · Dune News Net",
      source: dunePosters,
    },
    nominees: [
      { name: "Anya Taylor-Joy", thumbnail: "anya", detail: "Dune: Part Three" },
      { name: "Florence Pugh", thumbnail: "florence", detail: "Dune: Part Three" },
    ],
  },
  {
    category: "Serie del año",
    winner: "Pluribus",
    quote: screenQuotes.seriesAward,
    nominees: [
      { name: "Bridgerton", thumbnail: "bridgerton" },
      { name: "Enemies with Benefits", thumbnail: "enemies" },
    ],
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
    nominees: [
      { name: "Lal", thumbnail: "lal", detail: "Lallalin" },
      { name: "Carol sturka", thumbnail: "Carol_Sturka", detail: "Pluribus" },
    ],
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
    nominees: [
      { name: "Maggots for Brains", thumbnail: "maggots" },
      { name: "Loser", thumbnail: "loser" },
    ],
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
    nominees: [
      { name: "Taylor Swift", thumbnail: "taylor" },
      { name: "Ariana Grande", thumbnail: "ariana" },
    ],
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
    nominees: [
      { name: "Wicked: Por siempre", thumbnail: "wicked-for-good" },
      { name: "evermore", thumbnail: "evermore" },
    ],
    reason: "Es el álbum que más disfruté escuchar y el que mejor representó la mezcla de sentimientos de este año.",
    image: {
      file: "you-seem-pretty-sad.webp",
      alt: "Olivia Rodrigo boca abajo en un columpio en la portada del álbum.",
      credit: "Portada del álbum vía Relevant Records",
      source: "https://www.relevantrecordcafe.co.uk/products/olivia-rodrigo-you-seem-pretty-sad-for-a-girl-so-in-love",
    },
  },
  {
    category: "Frases del año",
    label: "Frases",
    winner: "Fumar lumpia",
    runnersUp: [
      { text: "albani es muy albani" },
      { text: "me at the delusional store", lang: "en" },
    ],
  },
  {
    category: "Personaje favorito de cine",
    label: "Cine",
    favorite: "Elphaba",
    stamp: "Favorito",
    nominees: [
      { name: "Iron Man", thumbnail: "iron" },
      { name: "Coyote", thumbnail: "Coyote" },
    ],
    reason: "Elphaba fue mi personaje favorito por su fuerza, su transformación y la valentía con la que enfrenta las consecuencias de sus decisiones.",
    image: {
      file: "elphaba.webp",
      alt: "Cynthia Erivo como Elphaba con su sombrero y su escoba.",
      credit: "Universal Pictures · IMP Awards",
      source: "https://www.impawards.com/2024/wicked_ver8.html",
    },
  },
  {
    category: "Equipo femenino favorito",
    label: "Equipo",
    favorite: "Chelsea femenino",
    stamp: "Favorito",
    nominees: [
      { name: "Barcelona femenino", thumbnail: "barcelona"},
      { name: "Real Madrid femenino", thumbnail: "madrid" },
    ],
    image: {
      file: "chelsea.webp",
      alt: "Las jugadoras del Chelsea posan en el campo antes del partido ante el Liverpool.",
      credit: "Chelsea FC",
      source: "https://www.chelseafc.com/en/news/article/in-pictures-invincible-blues-lift-the-wsl-trophy",
    },
  },
  {
    category: "Jugadora favorita",
    label: "Jugadora",
    favorite: "Alessia Russo",
    stamp: "Favorita",
    nominees: [
      { name: "Caroline Graham Hansen", thumbnail: "hansen", detail: "Barcelona"},
      { name: "Ellie Carpenter", thumbnail: "carpenter", detail: "Chelsea" },
    ],
    image: {
      file: "russo.webp",
      alt: "Alessia Russo levanta la copa con la camiseta del Arsenal.",
      credit: "Archivo de Albani All Stars",
    },
  },
  {
    category: "Jugador favorito del Real Madrid",
    label: "Real Madrid",
    favorite: "Arda Güler",
    stamp: "Favorito",
    reason: "Su gol contra el Bayern fue el mejor del año.",
    video: {
      label: "Ver el gol de Arda Güler contra el Bayern en YouTube",
      url: "https://www.youtube.com/watch?v=IBIS0ZvH2Cw",
    },
    nominees: [
      { ...mbappe,  },
      { ...bellingham, },
    ],
    image: {
      file: "guler.webp",
      alt: "Arda Güler en el campo con la camiseta del Real Madrid.",
      credit: "Real Madrid CF",
      source: "https://www.realmadrid.com/en-US/news/football/first-team/latest-news/arda-guler-el-unico-madridista-que-ha-participado-en-todos-los-partidos-esta-temporada-23-12-2025",
    },
  },
  {
    category: "Jugador favorito del Mundial 2026",
    label: "Mundial",
    favorite: "Pau Cubarsí",
    stamp: "Favorito",
    reason: "Me gustó cómo jugó durante todo el torneo.",
    nominees: [
      bellingham,
      { name: "Harry Kane", thumbnail: "kane" },
      mbappe,
    ],
    image: {
      file: "cubarsi.webp",
      alt: "Pau Cubarsí con la camiseta roja de la selección española.",
      credit: "Bryan Berlin · Imagen redimensionada",
      source: "https://commons.wikimedia.org/wiki/File:Pau_Cubarsi_Argentina_v_Spain_19_July_2026-181_%28cropped%29.jpg",
      license: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
];
