import type { Localized } from "@/lib/concerts";

/** The band's setlist, grouped by style. `artist` is the recording the band takes its version from. */
export type Song = { title: string; artist: string };
export type RepertoireGroup = { title: Localized; description: Localized; songs: Song[] };

export const repertoire: RepertoireGroup[] = [
  {
    title: { en: "Chicago Blues", es: "Blues de Chicago" },
    description: { en: "Electric, amplified and harp-driven.", es: "Eléctrico, amplificado y con armónica al frente." },
    songs: [
      { title: "Got My Mojo Working", artist: "Muddy Waters" },
      { title: "Hoochie Coochie Man", artist: "Eric Clapton" },
      { title: "I’m Ready", artist: "Muddy Waters" },
      { title: "Baby, Please Don’t Go", artist: "Muddy Waters" },
      { title: "My Babe", artist: "Little Walter" },
      { title: "Help Me", artist: "Sonny Boy Williamson II" },
    ],
  },
  {
    title: { en: "Delta & Roots", es: "Delta y Raíces" },
    description: { en: "Swamp grooves and the songs where it all began.", es: "Groove de pantano y las canciones donde todo empezó." },
    songs: [
      { title: "Crossroads", artist: "Cream" },
      { title: "Baby, Scratch My Back", artist: "Slim Harpo" },
      { title: "Walking By Myself", artist: "Canned Heat" },
      { title: "Before You Accuse Me", artist: "Eric Clapton" },
    ],
  },
  {
    title: { en: "Texas & Modern", es: "Texas y Moderno" },
    description: {
      en: "From the Kings and Stevie Ray to today’s blues — big tone and slow burners.",
      es: "De los Kings y Stevie Ray al blues de hoy — tono grande y temas a fuego lento.",
    },
    songs: [
      { title: "Pride and Joy", artist: "Stevie Ray Vaughan" },
      { title: "Mary Had a Little Lamb", artist: "Stevie Ray Vaughan" },
      { title: "Ain’t Nobody’s Business What We Do", artist: "Freddie King" },
      { title: "The Thrill Is Gone", artist: "B.B. King & Eric Clapton" },
      { title: "Rock Me Baby", artist: "B.B. King" },
      { title: "Stormy Monday", artist: "The Allman Brothers Band" },
      { title: "Come When I Call", artist: "John Mayer" },
      { title: "When My Train Pulls In", artist: "Gary Clark Jr." },
    ],
  },
  {
    title: { en: "Shuffles & Jump", es: "Shuffles y Jump" },
    description: { en: "For when the dance floor needs filling.", es: "Para cuando hay que llenar la pista." },
    songs: [
      { title: "She Caught the Katy", artist: "The Blues Brothers" },
      { title: "Flip, Flop & Fly", artist: "The Blues Brothers" },
      { title: "Sweet Home Chicago", artist: "The Blues Brothers" },
      { title: "Caldonia", artist: "Muddy Waters" },
    ],
  },
];
