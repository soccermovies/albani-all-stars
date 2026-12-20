export type ScreenQuote = {
  text: string;
  work: string;
  source: string;
};

// Versiones breves en español de los diálogos originales.
export const screenQuotes = {
  home: {
    text: "Solo podemos decidir qué hacer con el tiempo que se nos ha dado",
    work: "La comunidad del anillo",
    source: "https://overblack.org/script/the-lord-of-the-rings-the-fellowship-of-the-ring-2001",
  },
  opening: {
    text: "Todo el mundo merece la oportunidad de volar",
    work: "Wicked",
    source: "https://www.youtube.com/watch?v=6COmYeLsz4c",
  },
  firstJob: {
    text: "Es un salto de fe",
    work: "Spider-Man: Un nuevo universo",
    source: "https://origin-flash.sonypictures.com/ist/awards_screenplays/SV_screenplay.pdf?file=DOCUMENT#page=102",
  },
  filmAward: {
    text: "¿Hora de ir a pescar?",
    work: "Proyecto Fin del Mundo",
    source: "https://lanetaneta.com/las-10-mejores-citas-del-proyecto-hail-mary-que-ya-son-lineas-iconicas-de-peliculas-de-ciencia-ficcion/",
  },
  seriesAward: {
    text: "Solo queremos que seas feliz",
    work: "Pluribus",
    source: "https://www.tvline.com/news/pluribus-date-trailer-rhea-seehorn-vince-gilligan-apple-1235477400/",
  },
  archive: {
    text: "Solo cito a los mejores",
    work: "La ventana indiscreta",
    source: "https://dailyscript.com/scripts/rearwindow.pdf#page=16",
  },
  credits: {
    text: "Juntos estamos completos",
    work: "La reina Carlota: Una historia de Bridgerton",
    source: "https://www.shondaland.com/shondaland-series/bridgerton/the-best-declarations-of-love-from-bridgerton",
  },
  preview: {
    text: "Voy a hacerlo a mi manera",
    work: "Spider-Man: A través del Spider-Verso",
    source: "https://www.magicalquote.com/moviequotes/everyone-keeps-telling-me-how-my-story/",
  },
} satisfies Record<string, ScreenQuote>;
