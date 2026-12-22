import { championsImage } from "./year";
import type { ImageMetadata } from "astro";

export const cocoTribute = {
  letter: "Lastimosamente, la pérdida de un gran amigo me dejó una amargura inigualable que a veces todavía siento, sobre todo en estas fechas, cuando recuerdo cuánto disfrutaste de tener una familia y un árbol de Navidad. Dondequiera que estés, este siempre será tu hogar. Aunque te llamara «el insoportable de Coco», eras un gato muy inteligente y te amaba como nunca. Este espacio en el All Stars es para la estrella inigualable que siempre estará en mi corazón. Te extraño mucho, mi querido Coco, dondequiera que estés.",
  film: {
    title: "Un gato callejero llamado Bob",
    year: 2016,
    review: "Así me pasó. Llegó un gato amarillo a robarse un pedazo de pollo y desde ahí me adoptó a mí.",
    source: "https://www.justwatch.com/es/pelicula/un-gato-callejero-llamado-bob",
  },
};

type FriendPortrait = {
  name: string;
  file: string | ImageMetadata;
  position?: string;
  zoom?: number;
};

type ComingSoon = {
  id: "brasil" | "spider-verse";
  title: string;
  date: string;
  source: string;
};

export const endCredits = {
  acknowledgments: {
    message: "Gracias por acompañarme y apoyarme durante todo el año. Mi 2026 no habría sido nada sin ustedes. Los quiero.",
    dedication: "Me alegra que sigan aquí.",
    friends: [
      { name: "Leila", file: "leila.png" },
      { name: "Maanhe", file: "Maanhe.png" },
      { name: "Walter", file: "Walter.png" },
      { name: "Andrea", file: "Andrea.png" },
      { name: "Las muchachas", file: championsImage },
      { name: "Belén", file: "Belen.png" },
      { name: "Andre", file: "andre.png" },
      { name: "Andy", file: "Andy.png" },
      { name: "Antonio", file: "antonio.png", position: "50% 30%" },
      { name: "Christian", file: "christian.png" },
      { name: "David", file: "david.png" },
      { name: "Ela", file: "ela.png" },
      { name: "Francisco", file: "francisco.png" },
      { name: "Gustavo", file: "Gustavo.png" },
      { name: "Javier", file: "javier.png", position: "50% 42%" },
      { name: "Kristina", file: "kristina.png" },
      { name: "Lorena", file: "Lorena.png", position: "50% 100%", zoom: 1.14 },
      { name: "Luis", file: "Luis.png" },
      { name: "Majo", file: "majo.png" },
      { name: "Miguel", file: "miguel.png" },
      { name: "Mili", file: "Mili.png" },
      { name: "Star", file: "star.png" },
      { name: "Stephany", file: "stephany.png" },
      { name: "Tomi", file: "tomi.png" },
    ] satisfies FriendPortrait[],
  },
  comingSoon: [
    {
      id: "brasil",
      title: "Mundial femenino de Brasil 2027",
      date: "24 de junio al 25 de julio de 2027",
      source: "https://www.fifa.com/es/articles/copa-mundial-femenina-de-la-fifa-2027-cuando-es-donde-y-calendario",
    },
    {
      id: "spider-verse",
      title: "Spider-Man: Más allá del Spider-Verso",
      date: "18 de junio de 2027",
      source: "https://www.sonypicturesanimation.com/projects/films/spider-man-beyond-spider-verse",
    },
  ] satisfies ComingSoon[],
};
