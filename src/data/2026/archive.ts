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
      { title: "Pluribus", note: "Me identifiqué con Carol y Zosia se convirtió en mi personaje del año." },
      { title: "Bridgerton" },
      { title: "Enemies with Benefits" },
    ],
  },
  {
    id: "archive-music",
    title: "Música",
    entries: [
      { title: "Loser" },
      { title: "Drop Dead"},
      { title: "Maggots for Brains" },
      { title: "you seem pretty sad for a girl" },
      { title: "Wicked: Por siempre",  },
      { title: "evermore",  },
      { title: "Taylor Swift",  },
      { title: "Ariana Grande",  },
    ],
  },
  
];
