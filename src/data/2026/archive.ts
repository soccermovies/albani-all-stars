import children from '../../assets/childrens.png';
import charlotte from '../../assets/2026/charlotte.png';

type ArchiveEntry = {
  title: string;
  image: string | ImageMetadata;
  alt?: string;
  note?: string;
  link?: { label: string; url: string };
};

type ArchiveGroup = {
  title: string;
  entries: ArchiveEntry[];
  layout: 'scene' | 'ranking' | 'artists' | 'song';
};

type ArchiveCollection = {
  id: string;
  title: string;
  entries?: (ArchiveEntry & { image: string })[];
  groups: ArchiveGroup[];
};

// Recuerdos personales, independientes de las puntuaciones del diario.
export const filmNotes: Record<string, string> = {
  tt12042730: "Mi película del año.",
  tt0054743: "Mi descubrimiento del año. La vi tres veces.",
  tt31378509: "Mi universo ficticio favorito.",
  tt6878820: "Dije: «Leila, elige la película y así nos irá en el año». Bueno... otro año más.",
  tt6213284: "Película sorpresa de la temporada. Maanhe y yo la pusimos de la nada y nos terminó gustando mucho.",
};

export const archiveCollections: ArchiveCollection[] = [
  {
    id: "archive-cinema-moments",
    title: "Momentos que marcaron en el cine",
    entries: [
      {
        title: "Avengers: Doomsday",
        image: "/2026/awards/nominees/iron.webp",
        note: "Verla me recordó cuánto amo a Iron Man: está entre mis personajes favoritos.",
      },
      {
        title: "Dune: Part Three",
        image: "/2026/awards/nominees/anya.webp",
        note: "La actuación de Anya Taylor-Joy fue lo mejor de la película para mí.",
      },
      {
        title: "Wicked: Por siempre",
        image: "/2026/awards/elphaba.webp",
        note: "Cynthia Erivo como Elphaba fue otra de las actuaciones que más me marcaron.",
      },
      {
        title: "I Am Not a Witch (2017)",
        image: "/2026/archive/witch.webp",
        note: filmNotes.tt6213284,
      },
    ],
    groups: [
      {
        title: "Frases que me marcaron",
        layout: "scene",
        entries: [
          {
            title: "The Children’s Hour",
            image: children,
            alt: "Martha habla con la mirada baja mientras Karen la observa desde el otro lado de la habitación.",
            note: "«¡Te he amado tal como decían!» — Martha a Karen",
            link: {
              label: "Leer el diálogo original",
              url: "https://www.screenwritersnetwork.org/wp-content/uploads/2021/08/The-Childrens-Hour-1961.pdf#page=43",
            },
          },
        ],
      },
      {
        title: "Momentos que me hicieron llorar",
        layout: "scene",
        entries: [
          {
            title: "La reina Carlota: Una historia de Bridgerton",
            image: charlotte,
            alt: "Debajo de la cama, Jorge mira a Carlota y sonríe.",
            note: "En la escena final, debajo de la cama, el rey Jorge le dice a Carlota «No saltaste el muro». Ella le responde «No, no salté el muro».",
            link: {
              label: "Leer sobre la escena final",
              url: "https://www.tvline.com/lists/queen-charlotte-season-1-finale-recap-george-charlotte-under-bed-bridgerton-netflix/",
            },
          },
        ],
      },
    ],
  },
  {
    id: "archive-series",
    title: "Series",
    entries: [
      { title: "Pluribus", image: "/2026/awards/pluribus.webp", note: "Me identifiqué con Carol y Zosia se convirtió en mi personaje del año." },
      { title: "Bridgerton", image: "/2026/archive/bridgerton.webp" },
      { title: "Enemies with Benefits", image: "/2026/archive/enemies.webp" },
    ],
    groups: [
      {
        title: "Capítulos que me hicieron llorar",
        layout: "scene",
        entries: [
          {
            title: "Ted Lasso",
            image: "/2026/archive/ted-lasso.webp",
            note: "Temporada 4, capítulo 9",
            link: {
              label: "Escuchar «Oh Love» de Kingfishr en YouTube",
              url: "https://www.youtube.com/watch?v=ioAG_TASFig",
            },
          },
        ],
      },
    ],
  },
  {
    id: "archive-music",
    title: "Música",
    groups: [
      {
        title: "Álbumes favoritos",
        layout: "ranking",
        entries: [
          { title: "you seem pretty sad for a girl", image: "/2026/awards/you-seem-pretty-sad.webp" },
          { title: "Wicked: Por siempre", image: "/2026/awards/nominees/wicked-for-good.webp" },
          { title: "evermore", image: "/2026/awards/nominees/evermore.webp" },
        ],
      },
      {
        title: "Canciones favoritas",
        layout: "ranking",
        entries: [
          { title: "Drop Dead", image: "/2026/awards/drop-dead.webp" },
          { title: "Loser", image: "/2026/awards/nominees/loser.webp" },
          { title: "maggots for brains — Olivia Rodrigo", image: "/2026/awards/nominees/maggots.webp", note: "Mi canción obsesión." },
        ],
      },
      {
        title: "Artistas destacados",
        layout: "artists",
        entries: [
          { title: "Taylor Swift", image: "/2026/awards/nominees/taylor.webp" },
          { title: "Ariana Grande", image: "/2026/awards/nominees/ariana.webp" },
        ],
      },
      {
        title: "Momentos icónicos de la música",
        layout: "song",
        entries: [
          {
            title: "expectations — Olivia Rodrigo con Chappell Roan",
            image: "/2026/archive/expectations.webp",
            note: "She could've just said no",
            link: {
              label: "Ver el video oficial con letra",
              url: "https://www.youtube.com/watch?v=SmzLX_weRMc",
            },
          },
        ],
      },
    ],
  },
];
