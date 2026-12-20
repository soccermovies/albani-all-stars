type ArchiveEntry = {
  title: string;
  note?: string;
};

type ArchiveCollection = {
  id: string;
  title: string;
  image?: string;
  entries: ArchiveEntry[];
};

// Recuerdos personales, independientes de las puntuaciones del diario.
export const filmNotes: Record<string, string> = {
  tt12042730: "Mi película del año.",
  tt0054743: "Mi descubrimiento del año. La vi tres veces.",
  tt31378509: "Mi universo ficticio favorito.",
};

export const archiveCollections: ArchiveCollection[] = [
  {
    id: "archive-series",
    title: "Series",
    image: "/2026/awards/pluribus.webp",
    entries: [
      { title: "Pluribus", note: "Me encantó la interpretación de Carol. Zosia fue mi personaje del año." },
      { title: "Bridgerton" },
      { title: "Enemies with Benefits" },
    ],
  },
  {
    id: "archive-music",
    title: "Música",
    entries: [
      { title: "Loser", note: "Tame Impala. Una de mis canciones favoritas. Su ritmo inspiró esta edición." },
      { title: "Drop Dead", note: "Mi canción del año." },
      { title: "Maggots for Brains" },
      { title: "you seem pretty sad for a girl", note: "Mi álbum favorito del año, de Olivia Rodrigo." },
      { title: "Wicked: Por siempre", note: "Álbum nominado." },
      { title: "evermore", note: "Álbum nominado." },
      { title: "Taylor Swift", note: "Artista nominada." },
      { title: "Ariana Grande", note: "Artista nominada." },
    ],
  },
  {
    id: "archive-football",
    title: "Fútbol",
    entries: [
      { title: "Liga inglesa de fútbol femenino", note: "Este año empecé a ver la liga femenina inglesa. Mi equipo favorito es el Chelsea femenino." },
      { title: "Mundial de fútbol 2026", note: "Jude Bellingham fue mi jugador favorito del Mundial." },
    ],
  },
  {
    id: "archive-reading",
    title: "Lecturas",
    entries: [
      { title: "Ikoku Nikki", note: "Este año leí el manga de Tomoko Yamashita." },
    ],
  },
];
