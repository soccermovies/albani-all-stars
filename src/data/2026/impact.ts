type Photo = {
  file: string;
  width: number;
  height: number;
  photographer: string;
  source: string;
};

type ImpactStory = {
  id: "farm" | "first-job" | "projects" | "friendship";
  sceneTitle: string;
  navLabel: string;
  title: string;
  experience: string;
  collage: {
    background: Photo;
    foreground: Photo;
    alt: string;
    code?: string[];
  };
} & (
  | { takeaway: string }
  | { dedication: { text: string; song: string; film: string; source: string } }
);

// La apertura queda fuera del recuento de escenas.
export const impactQuote = {
  beats: ["¡Genial,", "genial,", "genial!"],
  character: "Rocky",
  film: "Proyecto Fin del Mundo",
  source: "https://lanetaneta.com/las-10-mejores-citas-del-proyecto-hail-mary-que-ya-son-lineas-iconicas-de-peliculas-de-ciencia-ficcion/",
};

export const impactStories: ImpactStory[] = [
  {
    id: "farm",
    sceneTitle: "Fuera de mi área",
    navLabel: "La granja",
    title: "Una visita distinta",
    experience:
      "Visité por primera vez una granja de producción porcina y de ganado. Conocer de cerca sus procesos me permitió descubrir cómo se desarrolla el trabajo cotidiano de ese sector.",
    takeaway:
      "Esta experiencia amplió mi perspectiva y me recordó que también puedo aprender fuera de la ingeniería informática.",
    collage: {
      background: {
        file: "farm.webp",
        width: 1280,
        height: 848,
        photographer: "Roger Starnes Sr",
        source: "https://unsplash.com/photos/a-farm-with-a-barn-and-a-silo-8bjDpCVHMeE",
      },
      foreground: {
        file: "observer.webp",
        width: 750,
        height: 1125,
        photographer: "Megan O’Hanlon",
        source: "https://unsplash.com/photos/a-person-standing-in-a-field-pcysnO3GzZc",
      },
      alt: "Una silueta de espaldas contempla una granja con un silo bajo un sol rojo.",
    },
  },
  {
    id: "first-job",
    sceneTitle: "Mis primeros pasos",
    navLabel: "Primer empleo",
    title: "Mi primer empleo en tecnología",
    experience:
      "Comencé a trabajar antes de lo esperado. Mi primer empleo fue como analista de datos y, durante un periodo breve, también asumí tareas de aseguramiento de calidad.",
    takeaway:
      "Aunque fue una experiencia breve, me permitió conocer de primera mano otra dimensión del trabajo tecnológico.",
    collage: {
      background: {
        file: "office.webp",
        width: 980,
        height: 1307,
        photographer: "Darren Faulkner",
        source: "https://unsplash.com/photos/looking-up-at-tall-buildings-in-a-city-yEuwzQx9a84",
      },
      foreground: {
        file: "walking.webp",
        width: 1550,
        height: 1166,
        photographer: "Filipe Nobre",
        source: "https://unsplash.com/photos/a-person-walks-through-a-modern-minimalist-building-voxm83ReVqQ",
      },
      alt: "Una figura camina frente a un recorte de edificios de oficinas y un umbral rojo.",
    },
  },
  {
    id: "projects",
    sceneTitle: "Aprender haciendo",
    navLabel: "Proyectos",
    title: "Proyectos personales",
    experience:
      "Desarrollé asistentes de inteligencia artificial para apoyarme en distintas tareas, aprendí procesos de extracción y carga de datos y construí una API sencilla con FastAPI.",
    takeaway:
      "También llevé esos conocimientos al cine: combiné mi registro de Letterboxd con datos externos para analizar y organizar las películas que vi durante el año.",
    collage: {
      background: {
        file: "computer.webp",
        width: 1480,
        height: 987,
        photographer: "David Klein",
        source: "https://unsplash.com/photos/vintage-apple-macintosh-computer-with-keyboard-and-mouse-C2SN-eraguM",
      },
      foreground: {
        file: "profile.webp",
        width: 760,
        height: 1140,
        photographer: "Danny Lines",
        source: "https://unsplash.com/photos/silhouette-of-woman-standing-during-sunset-ZP3KTU8Eowg",
      },
      alt: "Una silueta mira una computadora de escritorio rodeada de fragmentos de código.",
      code: ["from fastapi import FastAPI", "app = FastAPI()"],
    },
  },
  {
    id: "friendship",
    sceneTitle: "Quienes me acompañaron",
    navLabel: "Amistades",
    title: "Mis amistades",
    experience:
      "Conocí en persona a Belén y Victoria, además de compartir el año con Andrea, Leila y muchas otras personas cuyo apoyo fue fundamental.",
    dedication: {
      text: "Por haberte conocido, cambié para bien",
      song: "For Good",
      film: "Wicked: Por siempre",
      source: "https://www.youtube.com/watch?v=aO8SiN8H6EQ",
    },
    collage: {
      background: {
        file: "moon.webp",
        width: 740,
        height: 740,
        photographer: "Michael",
        source: "https://unsplash.com/photos/full-moon-with-visible-craters-against-black-background-w5ohV5yPssc",
      },
      foreground: {
        file: "friends.webp",
        width: 1580,
        height: 889,
        photographer: "Vitaly Gariev",
        source: "https://unsplash.com/photos/silhouettes-of-five-people-watching-a-vibrant-sunset-over-water-ngN4CTsIBjE",
      },
      alt: "Cinco siluetas juntas frente al agua, bajo una luna enorme y un cielo de estrellas.",
    },
  },
];
