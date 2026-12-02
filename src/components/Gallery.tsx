"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/data/gallery";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { ChevronIcon, CloseIcon } from "./Icons";

export default function Gallery({ photos, locale, dict }: { photos: Photo[]; locale: Locale; dict: Dictionary }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const open = (i: number, el: HTMLElement) => {
    opener.current = el;
    setIndex(i);
  };
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null) {
      // Escape closes the native dialog before we get here, so always restore focus
      if (d.open) d.close();
      opener.current?.focus();
      opener.current = null;
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index !== null ? photos[index] : null;

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {photos.map((p, i) => (
          <li key={p.src} className="mb-3 break-inside-avoid sm:mb-4" data-reveal style={{ ["--reveal-delay" as string]: `${(i % 4) * 60}ms` }}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group relative block w-full overflow-hidden rounded-sm ring-1 ring-gold/20 transition hover:ring-cork"
            >
              <Image
                src={p.src}
                alt={p.alt[locale]}
                width={p.width}
                height={p.height}
                sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                className="h-auto w-full transition duration-700 group-hover:scale-[1.04] group-hover:brightness-110"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent opacity-0 transition group-hover:opacity-100" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={current?.alt[locale]}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-bone backdrop:bg-ink/90"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {current && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="flex items-center justify-between px-4 py-3">
              <p className="font-poster text-xs uppercase tracking-[0.25em] text-smoke" aria-live="polite">
                {index! + 1} / {photos.length}
              </p>
              <button type="button" onClick={close} className="flex h-11 w-11 items-center justify-center hover:text-cork" aria-label={dict.a11y.close} autoFocus>
                <CloseIcon width={28} height={28} />
              </button>
            </div>
            <figure className="relative mx-auto flex min-h-0 w-full flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt[locale]}
                width={current.width}
                height={current.height}
                sizes="100vw"
                className="max-h-full w-auto animate-[fadeIn_.35s_both] object-contain"
              />
            </figure>
            <p className="px-4 py-4 text-center text-sm text-smoke">{current.alt[locale]}</p>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={dict.a11y.previous}
              className="absolute top-1/2 left-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 ring-1 ring-bone/20 hover:text-cork hover:ring-cork sm:left-5"
            >
              <ChevronIcon className="rotate-180" width={24} height={24} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={dict.a11y.next}
              className="absolute top-1/2 right-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 ring-1 ring-bone/20 hover:text-cork hover:ring-cork sm:right-5"
            >
              <ChevronIcon width={24} height={24} />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
