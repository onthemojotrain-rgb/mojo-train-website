import type { Localized } from "@/lib/concerts";

/**
 * Live videos. Add YouTube videos by their ID — the part after "v=" in
 * https://www.youtube.com/watch?v=XXXXXXXXXXX
 * Example: { youtubeId: "XXXXXXXXXXX", title: { en: "Got My Mojo Working — live in Málaga", es: "Got My Mojo Working — en directo en Málaga" } }
 */
export type Video = { youtubeId: string; title: Localized };

export const videos: Video[] = [];
