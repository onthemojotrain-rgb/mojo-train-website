import type { Localized } from "@/lib/concerts";

export type Photo = { src: string; width: number; height: number; alt: Localized };

const p = (file: string, width: number, height: number, en: string, es: string): Photo => ({
  src: `/images/photos/${file}.jpg`,
  width,
  height,
  alt: { en, es },
});

/** Live photos — Steve Hills Photography. Add new photos to /public/images/photos and list them here. */
export const photos: Photo[] = [
  p("band-full-stage", 1600, 960, "Mojo Train performing live on stage under green and red lights", "Mojo Train tocando en directo bajo luces verdes y rojas"),
  p("vocals-blue", 1066, 1600, "Singer in sunglasses at a vintage microphone with guitarist behind", "Cantante con gafas de sol ante un micro vintage con el guitarrista detrás"),
  p("harmonica-blue", 1066, 1600, "Harmonica player bending a note in blue stage smoke", "Armonicista en pleno solo entre humo azul"),
  p("guitar-curly-amber", 1066, 1600, "Guitarist soloing under amber lights", "Guitarrista haciendo un solo bajo luces ámbar"),
  p("vocals-bw", 1600, 1066, "Black and white portrait of the singer at the microphone", "Retrato en blanco y negro del cantante en el micro"),
  p("guitar-vintage-purple", 1201, 1600, "Guitarist with a sunburst Stratocaster in purple light", "Guitarrista con Stratocaster sunburst en luz morada"),
  p("drums-blue", 977, 1600, "Drummer behind the kit in blue light", "Batería tras los tambores con luz azul"),
  p("harmonica-bw", 1066, 1600, "Black and white close-up of the harmonica player", "Primer plano en blanco y negro del armonicista"),
  p("bass-cap-blue", 1253, 1600, "Bassist in a cap playing under blue light", "Bajista con gorra tocando bajo luz azul"),
  p("vocals-bass-blue", 1600, 1087, "Singer and bassist sharing the front of the stage", "Cantante y bajista compartiendo la primera línea del escenario"),
  p("guitar-vintage-bw", 1066, 1600, "Black and white photo of the guitarist mid-solo", "Foto en blanco y negro del guitarrista en pleno solo"),
  p("vocals-red", 1265, 1600, "Singer under red light, guitarist at his side", "Cantante bajo luz roja con el guitarrista al lado"),
  p("harmonica-stage", 1600, 1066, "Harmonica player in front of the drum kit", "Armonicista delante de la batería"),
  p("bass-bw-smoke", 1250, 1600, "Bassist in black and white stage smoke", "Bajista entre humo de escenario en blanco y negro"),
  p("guitar-curly", 1066, 1600, "Guitarist with a blue Stratocaster on stage", "Guitarrista con Stratocaster azul en el escenario"),
  p("drums-bw", 1066, 1600, "Drummer and singer in black and white", "Batería y cantante en blanco y negro"),
  p("harmonica-mic-bw", 1265, 1600, "Harmonica player with mic and music stand", "Armonicista con micro y atril"),
  p("guitar-vintage-green", 1066, 1600, "Guitarist under green stage light", "Guitarrista bajo luz verde"),
  p("vocals-drums-bw", 1192, 1600, "Singer and drummer in black and white", "Cantante y batería en blanco y negro"),
  p("guitar-curly-bw", 1286, 1600, "Guitarist in black and white beside the speaker stack", "Guitarrista en blanco y negro junto a los altavoces"),
  p("harmonica-bw-2", 1066, 1600, "Harmonica player lost in the music", "Armonicista entregado a la música"),
];

export function photoBySrcName(name: string) {
  return photos.find((ph) => ph.src.endsWith(`/${name}.jpg`))!;
}
