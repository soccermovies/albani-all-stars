import type { ImageMetadata } from "astro";
import champions from "../../assets/2026/year/campeonas.webp";
import signing from "../../assets/2026/year/alexia.png";

type Collage<Image = string> = {
  image: Image;
  alt: string;
  stamp: string;
};

export type ProjectCollage = Collage<ImageMetadata> & {
  kind: "project";
  code: string[];
};

export type SigningCollage = Collage<ImageMetadata> & {
  kind: "signing";
};

export type GraduationCollage = Collage & {
  kind: "graduation";
};

type YearMoment = {
  date: string;
  month: string;
  title: string;
  description: string;
  collage?: ProjectCollage | SigningCollage | GraduationCollage;
};

export const championsImage = champions;

// Un recuerdo de todo el año, independiente de la cronología de la carrera.
export const footballMemory = {
  title: "La Vinotinto femenina",
  subtitle: "Rumbo al Mundial",
  description: "Uno de mis momentos favoritos de 2026 fue seguir a Venezuela en su camino al Mundial Femenino de Brasil 2027.",
};

export const yearMoments: YearMoment[] = [
  {
    date: "2026-02",
    month: "Febrero",
    collage: {
      kind: "project",
      image: championsImage,
      alt: "Composición con cuatro campeonas ficticias que posan con sus medallas doradas.",
      // Decorative snippets, independent of the graduation project's source code.
      code: ['proyecto = "Gimnasios"', 'aprobado && celebrar()'],
      stamp: "Aprobado",
    },
    title: "Aprobaron mi proyecto de graduación",
    description:
      "Me esforcé mucho en el proyecto de Gimnasios. Cuando lo aprobaron, lo celebré como un gol en el último minuto de un partido difícil.",
  },
  {
    date: "2026-06",
    month: "Junio",
    collage: {
      kind: "signing",
      image: signing,
      alt: "Alexia Putellas presenta su camiseta verde menta del London City Lionesses, con su nombre y el número 11.",
      stamp: "Nuevo fichaje",
    },
    title: "Mi primer trabajo como analista de datos",
    description:
      "Conseguí mi primer trabajo como analista de datos. Fue mi oportunidad de aplicar lo aprendido y seguir creciendo en el área.",
  },
  {
    date: "2026-07",
    month: "Julio",
    collage: {
      kind: "graduation",
      image: "/2026/year/copa.webp",
      alt: "Tres futbolistas del Real Madrid celebran con sus medallas y la copa en las manos.",
      stamp: "Ingeniera",
    },
    title: "Recibí mi título de ingeniera en informática",
    description:
      "Recibir el título fue la culminación de varios años de estudio y esfuerzo.",
  },
];
