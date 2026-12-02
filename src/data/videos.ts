import type { Localized } from "@/lib/concerts";

/**
 * Live videos. Add YouTube videos by their ID — the part after "v=" in
 * https://www.youtube.com/watch?v=XXXXXXXXXXX
 * For a Short (https://youtube.com/shorts/XXXXXXXXXXX) use the ID after "shorts/" and add vertical: true.
 * For Instagram (https://www.instagram.com/p/XXXXXXXXXXX/) use instagramId, vertical: true and a poster image saved in /public/images/videos/.
 * Example: { youtubeId: "XXXXXXXXXXX", title: { en: "Got My Mojo Working — live in Málaga", es: "Got My Mojo Working — en directo en Málaga" } }
 */
export type Video = {
  /** YouTube video ID */
  youtubeId?: string;
  /** Instagram post/reel ID — the part after /p/ or /reel/ in the link */
  instagramId?: string;
  /** Cover image for Instagram videos (YouTube covers are fetched automatically) */
  poster?: string;
  title: Localized;
  /** true for YouTube Shorts (portrait 9:16) */
  vertical?: boolean;
};

export const videos: Video[] = [
  {
    youtubeId: "7PEGFusDOAs",
    vertical: true,
    title: { en: "Mojo Train Promo Video", es: "Vídeo promocional de Mojo Train" },
  },
];
