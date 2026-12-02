import type { Localized } from "@/lib/concerts";

/**
 * Band members.
 * Bios can be replaced with each musician's own words. Name plates live in /public/images/brand/name-*.png.
 */
export type Member = {
  slug: string;
  name: string;
  /** Optional hand-made name plate image; falls back to the name in the Rakkas font */
  namePlate?: string;
  plateSize?: [number, number];
  role: Localized;
  photo: string;
  photoAlt: Localized;
  bio: Localized;
};

export const members: Member[] = [
  {
    slug: "ben",
    name: "Ben",
    namePlate: "/images/brand/name-ben.png",
    plateSize: [311, 136],
    role: { en: "Lead vocals", es: "Voz principal" },
    photo: "/images/photos/vocals-red.jpg",
    photoAlt: { en: "Mojo Train’s singer at a vintage microphone", es: "El cantante de Mojo Train ante un micrófono vintage" },
    bio: {
      en: "The voice up front — gravel, grit and a showman’s swagger. Sets the tone from the first count-in and doesn’t let the room sit still.",
      es: "La voz al frente — rasgada, con garra y actitud de showman. Marca el tono desde la primera cuenta y no deja que la sala se quede quieta.",
    },
  },
  {
    slug: "lisandro",
    name: "Lisandro",
    namePlate: "/images/brand/name-lisandro.png",
    plateSize: [695, 148],
    role: { en: "Harmonica", es: "Armónica" },
    photo: "/images/photos/harmonica-blue.jpg",
    photoAlt: { en: "Mojo Train’s harmonica player cupping a blues harp", es: "El armonicista de Mojo Train tocando la armónica" },
    bio: {
      en: "Blues harp in the Little Walter tradition — amplified, wailing and right in your chest. The whistle on top of the train.",
      es: "Armónica en la tradición de Little Walter — amplificada, aullando y directa al pecho. El silbato de la locomotora.",
    },
  },
  {
    slug: "mauro",
    name: "Mauro",
    namePlate: "/images/brand/name-mauro.png",
    plateSize: [535, 141],
    role: { en: "Lead guitar", es: "Guitarra solista" },
    photo: "/images/photos/guitar-curly-amber.jpg",
    photoAlt: { en: "Mojo Train guitarist under amber stage lights", es: "Guitarrista de Mojo Train bajo luces ámbar" },
    bio: {
      en: "Texas fire and Chicago bite. Takes the solos, cuts through the shuffle and makes the Strat sing when the night heats up.",
      es: "Fuego de Texas y mordida de Chicago. Se encarga de los solos, afila el shuffle y hace cantar la Strat cuando la noche se calienta.",
    },
  },
  {
    slug: "alex",
    name: "Alex",
    role: { en: "Rhythm guitar", es: "Guitarra rítmica" },
    photo: "/images/photos/guitar-vintage-purple.jpg",
    photoAlt: { en: "Mojo Train guitarist playing a sunburst Stratocaster", es: "Guitarrista de Mojo Train tocando una Stratocaster sunburst" },
    bio: {
      en: "Old-school tone and taste. The rhythm behind the train — chunky shuffles, deep-pocket chords and years of blues in the fingers.",
      es: "Tono y gusto de la vieja escuela. El ritmo que empuja el tren — shuffles con cuerpo, acordes con mucho groove y años de blues en los dedos.",
    },
  },
  {
    slug: "jose-luis",
    name: "José Luis",
    namePlate: "/images/brand/name-jose-luis.png",
    plateSize: [725, 184],
    role: { en: "Bass", es: "Bajo" },
    photo: "/images/photos/bass-cap-blue.jpg",
    photoAlt: { en: "Mojo Train bassist in a cap under blue light", es: "Bajista de Mojo Train con gorra bajo luz azul" },
    bio: {
      en: "The rails under the train. Walking lines, rock-solid groove and the low end that makes people get up and dance.",
      es: "Los raíles bajo el tren. Líneas de walking, groove sólido como una roca y los graves que hacen que la gente se levante a bailar.",
    },
  },
  {
    slug: "roberto",
    name: "Roberto",
    namePlate: "/images/brand/name-roberto.png",
    plateSize: [643, 148],
    role: { en: "Drums", es: "Batería" },
    photo: "/images/photos/drums-blue.jpg",
    photoAlt: { en: "Mojo Train drummer behind the kit", es: "Batería de Mojo Train tras los tambores" },
    bio: {
      en: "The engine room. Shuffles, backbeats and brushes — keeping the whole train on time, every time.",
      es: "La sala de máquinas. Shuffles, backbeats y escobillas — manteniendo todo el tren a su hora, siempre.",
    },
  },
];
