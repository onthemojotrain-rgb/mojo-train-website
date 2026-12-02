"use client";

import Image from "next/image";
import { useState } from "react";
import type { Video } from "@/data/videos";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { InstagramIcon, PlayIcon } from "./Icons";

const videoKey = (v: Video) => v.youtubeId ?? v.instagramId ?? "";

function embedSrc(v: Video) {
  if (v.youtubeId) return `https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`;
  return `https://www.instagram.com/p/${v.instagramId}/embed/`;
}

function posterSrc(v: Video) {
  if (v.poster) return v.poster;
  return `https://i.ytimg.com/vi/${v.youtubeId}/${v.vertical ? "oardefault" : "hqdefault"}.jpg`;
}

/** Click-to-load YouTube / Instagram embeds: no third-party scripts until the visitor presses play. */
export default function VideoGrid({ videos, locale, dict }: { videos: Video[]; locale: Locale; dict: Dictionary }) {
  const [playing, setPlaying] = useState<string | null>(null);
  const hasHorizontal = videos.some((v) => !v.vertical);
  return (
    <ul className={hasHorizontal ? "grid gap-6 md:grid-cols-2" : "flex flex-wrap gap-6"}>
      {videos.map((v) => {
        const key = videoKey(v);
        const isInstagram = !v.youtubeId && Boolean(v.instagramId);
        const isPlaying = playing === key;
        // Instagram's player adds its own header and footer, so it needs a taller box once loaded
        const box = !v.vertical ? "aspect-video" : isInstagram && isPlaying ? "h-[640px]" : "aspect-[9/16]";
        return (
          <li key={key} data-reveal className={v.vertical ? "w-full max-w-xs" : undefined}>
            <div className={`relative ${box} overflow-hidden rounded-sm bg-ink-3 ring-1 ring-gold/25`}>
              {isPlaying ? (
                <iframe
                  className={`absolute inset-0 h-full w-full ${isInstagram ? "bg-white" : ""}`}
                  src={embedSrc(v)}
                  title={v.title[locale]}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button type="button" onClick={() => setPlaying(key)} className="group absolute inset-0" aria-label={`${dict.a11y.playVideo}: ${v.title[locale]}`}>
                  <Image
                    src={posterSrc(v)}
                    alt=""
                    fill
                    sizes={v.vertical ? "320px" : "(min-width:768px) 50vw, 100vw"}
                    className="object-cover opacity-80 transition group-hover:opacity-100"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cork text-ink shadow-xl transition group-hover:scale-110">
                      <PlayIcon width={28} height={28} />
                    </span>
                  </span>
                  {isInstagram && (
                    <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-bone" aria-hidden>
                      <InstagramIcon width={18} height={18} />
                    </span>
                  )}
                </button>
              )}
            </div>
            <p className="mt-3 font-display text-xl text-bone">{v.title[locale]}</p>
          </li>
        );
      })}
    </ul>
  );
}
