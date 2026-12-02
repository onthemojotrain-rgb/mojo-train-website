"use client";

import Image from "next/image";
import { useState } from "react";
import type { Video } from "@/data/videos";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { PlayIcon } from "./Icons";

/** Click-to-load YouTube embeds: no third-party scripts until the visitor presses play. */
export default function VideoGrid({ videos, locale, dict }: { videos: Video[]; locale: Locale; dict: Dictionary }) {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {videos.map((v) => (
        <li key={v.youtubeId} data-reveal>
          <div className="relative aspect-video overflow-hidden rounded-sm bg-ink-3 ring-1 ring-gold/25">
            {playing === v.youtubeId ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
                title={v.title[locale]}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlaying(v.youtubeId)} className="group absolute inset-0" aria-label={`${dict.a11y.playVideo}: ${v.title[locale]}`}>
                <Image
                  src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                  alt=""
                  fill
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="object-cover opacity-80 transition group-hover:opacity-100"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cork text-ink shadow-xl transition group-hover:scale-110">
                    <PlayIcon width={28} height={28} />
                  </span>
                </span>
              </button>
            )}
          </div>
          <p className="mt-3 font-display text-xl text-bone">{v.title[locale]}</p>
        </li>
      ))}
    </ul>
  );
}
