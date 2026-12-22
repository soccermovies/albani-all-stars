type ArchiveEntry = {
  title: string;
  note?: string;
};

type ArchiveGroup = {
  title: string;
  entries: ArchiveEntry[];
  ranked?: boolean;
};

type ArchiveCollection = {
  id: string;
  title: string;
  image?: string;
  entries?: ArchiveEntry[];
  groups?: ArchiveGroup[];
};

// Recuerdos personales, independientes de las puntuaciones del diario.
export const filmNotes: Record<string, string> = {
  tt12042730: "Mi película del año.",
  tt0054743: "Mi descubrimiento del año. La vi tres veces.",
  tt31378509: "Mi universo ficticio favorito.",
  tt6878820: "Dije: «Leila, elige la película y así nos irá en el año». Bueno... otro año más.",
  tt6213284: "Película sorpresa de la temporada. Maanhe y yo empezamos a verla de la nada y está muy buena.",
};

export const archiveCollections: ArchiveCollection[] = [
  {
    id: "archive-honorable",
    title: "Mención honorífica",
    entries: [
      {
        title: "Coco",
        note: "Lastimosamente, la pérdida de un gran amigo hizo que viviera —y a veces aún viva— una amargura inigualable, sobre todo en estas fechas, cuando recuerdo que alguna vez tuviste y disfrutaste de una familia y un árbol de Navidad. Dondequiera que estés, este siempre será tu hogar. Aunque te dijera «el insoportable de Coco», también fuiste un gato muy inteligente y te amaba como nunca. Este espacio en el All Stars es para la estrella inigualable que siempre estará en mi corazón. Te extraño mucho, mi querido Coco, dondequiera que estés.",
      },
    ],
  },
  {
    id: "archive-cinema-moments",
    title: "Momentos que marcaron en el cine",
    entries: [
      {
        title: "Avengers: Doomsday",
        note: "Verla me recordó cuánto amo a Iron Man: está entre mis personajes favoritos.",
      },
      {
        title: "Dune: Part Three",
        note: "Me marcó la actuación de Anya Taylor-Joy.",
      },
    ],
  },
  {
    id: "archive-series",
    title: "Series",
    image: "/2026/awards/pluribus.webp",
    entries: [
      { title: "Pluribus", note: "Me identifiqué con Carol y Zosia se convirtió en mi personaje del año." },
      { title: "Bridgerton" },
      { title: "Enemies with Benefits" },
    ],
  },
  {
    id: "archive-music",
    title: "Música",
    groups: [
      {
        title: "Álbumes favoritos",
        entries: [
          { title: "you seem pretty sad for a girl" },
          { title: "Wicked: Por siempre" },
          { title: "evermore" },
        ],
      },
      {
        title: "Canciones favoritas",
        entries: [
          { title: "Drop Dead" },
          { title: "Loser" },
          { title: "Maggots for Brains" },
        ],
      },
      {
        title: "Artistas destacados",
        ranked: false,
        entries: [
          { title: "Taylor Swift" },
          { title: "Ariana Grande" },
        ],
      },
    ],
  },
  
];
