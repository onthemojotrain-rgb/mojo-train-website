/* eslint-disable @next/next/no-img-element -- press kit files are served as-is, never through next/image */
import Image from "next/image";
import type { ReactNode } from "react";
import CopyButton from "@/components/CopyButton";
import { DownloadIcon, MailIcon, WhatsAppIcon } from "@/components/Icons";
import { ButtonA, ButtonLink, Eyebrow, Ornament } from "@/components/ui";
import { hasWhatsApp, siteConfig } from "@/config/site";
import { members } from "@/data/members";
import { getDictionary, href, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";

const PK = "/press-kit";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale).pressKit;
  const meta = pageMetadata({ locale, route: "pressKit", description: t.lead });
  return {
    ...meta,
    title: { absolute: t.metaTitle },
    openGraph: { ...meta.openGraph, title: t.metaTitle },
    twitter: { ...meta.twitter, title: t.metaTitle },
  };
}

/** Small download button: plain link with the `download` attribute so files keep their original quality. */
function Download({ file, children, className = "" }: { file: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={`${PK}/${file}`}
      download
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-cork/60 px-4 py-3 text-center font-poster text-sm uppercase tracking-[0.15em] text-cork transition hover:bg-cork hover:text-ink ${className}`}
    >
      <DownloadIcon className="shrink-0" />
      <span>{children}</span>
    </a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-gold/20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal>
          <h2 id={`${id}-title`} className="font-display text-3xl text-bone sm:text-4xl">
            {title}
          </h2>
          <Ornament className="mt-3" />
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

const COLOURS = [
  { key: "black", hex: "#0A121B", rgb: "10, 18, 27", cmyk: "63, 33, 0, 89" },
  { key: "gold", hex: "#9B7538", rgb: "155, 117, 56", cmyk: "0, 25, 64, 39" },
  { key: "cork", hex: "#CAA679", rgb: "202, 166, 121", cmyk: "0, 18, 40, 21" },
  { key: "bone", hex: "#FAF7F0", rgb: "250, 247, 240", cmyk: "0, 1, 4, 2" },
] as const;

export default async function PressKitPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale).pressKit;

  const logos = [
    {
      title: t.logo.dark,
      bg: "bg-[#0A121B] ring-1 ring-gold/30",
      preview: "logo-fondo-oscuro-800.png",
      size: { w: 800, h: 257 },
      files: [
        { file: "logo-fondo-oscuro-400.png", label: "PNG · 400 px" },
        { file: "logo-fondo-oscuro-800.png", label: "PNG · 800 px" },
        { file: "logo-fondo-oscuro-1200.png", label: `PNG · ${t.original} (1200 px)` },
        { file: "logo-sobre-negro.jpg", label: t.logo.jpg },
      ],
    },
    {
      title: t.logo.light,
      bg: "bg-[#FAF7F0]",
      preview: "logo-fondo-claro-800.png",
      size: { w: 800, h: 238 },
      files: [
        { file: "logo-fondo-claro-400.png", label: "PNG · 400 px" },
        { file: "logo-fondo-claro-800.png", label: "PNG · 800 px" },
        { file: "logo-fondo-claro-1191.png", label: `PNG · ${t.original} (1191 px)` },
        { file: "logo-sobre-blanco-hueso.jpg", label: t.logo.jpg },
      ],
    },
  ];

  const photos = [
    { file: "foto-banda-en-directo.jpg", alt: t.photos.alts.band, w: 1600, h: 960, wide: true },
    { file: "foto-ben-voz-en-directo.jpg", alt: t.photos.alts.ben, w: 1265, h: 1600 },
    { file: "foto-lisandro-armonica-color.jpg", alt: t.photos.alts.lisandroColour, w: 1200, h: 1600 },
    { file: "foto-lisandro-armonica-blanco-y-negro.jpg", alt: t.photos.alts.lisandroBw, w: 1066, h: 1600 },
  ];

  return (
    <>
      {/* 1 · Header */}
      <header className="relative isolate overflow-hidden border-b border-gold/30 pt-36 pb-16 sm:pt-44 sm:pb-24">
        <Image
          src="/images/photos/band-full-stage.jpg"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[50%_30%] opacity-30 grayscale"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 sm:px-6" data-reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h1 className="font-display text-4xl leading-[1.05] text-bone text-balance sm:text-5xl lg:text-6xl">{t.heading}</h1>
          <Ornament />
          <p className="max-w-2xl text-lg leading-relaxed text-smoke">{t.lead}</p>
          <ButtonA href={`${PK}/mojo-train-press-kit.zip`} download className="mt-4 w-full sm:w-auto">
            <DownloadIcon /> {t.downloadAll}
          </ButtonA>
        </div>
      </header>

      {/* 2 · Logo */}
      <Section id="logo" title={t.logo.title}>
        <div className="grid gap-6 md:grid-cols-2">
          {logos.map((l) => (
            <article key={l.preview} className="flex flex-col bg-ink-2 ring-1 ring-gold/25" data-reveal>
              <div className={`flex aspect-[16/9] items-center justify-center p-8 sm:p-12 ${l.bg}`}>
                <img src={`${PK}/${l.preview}`} alt={`Mojo Train — ${l.title}`} width={l.size.w} height={l.size.h} className="h-auto w-full max-w-md" />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                <h3 className="font-poster text-sm uppercase tracking-[0.3em] text-cork">{l.title}</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {l.files.map((f) => (
                    <Download key={f.file} file={f.file}>
                      {f.label}
                    </Download>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10" data-reveal>
          <h3 className="font-poster text-sm uppercase tracking-[0.3em] text-cork">{t.logo.rulesTitle}</h3>
          <ul className="mt-4 grid gap-2 text-bone/85 sm:grid-cols-2">
            {t.logo.rules.map((r) => (
              <li key={r} className="flex gap-3">
                <span aria-hidden="true" className="text-gold">✕</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3 · MT pick */}
      <Section id="pick" title={t.pick.title}>
        <p className="max-w-2xl text-lg text-smoke" data-reveal>{t.pick.text}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_2fr]">
          <article className="flex flex-col bg-ink-2 ring-1 ring-gold/25" data-reveal>
            <div className="flex items-center justify-center p-10">
              <img src={`${PK}/pua-mt-512.png`} alt={t.pick.title} width={512} height={592} className="h-auto w-36" />
            </div>
            <div className="grid gap-3 p-5 sm:p-6">
              <Download file="pua-mt-256.png">PNG · 256 px</Download>
              <Download file="pua-mt-512.png">PNG · 512 px</Download>
              <Download file="pua-mt-896.png">{`PNG · ${t.original} (896 px)`}</Download>
            </div>
          </article>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { file: "pua-mt-avatar-1080-fondo-negro.jpg", label: t.pick.avatarDark },
              { file: "pua-mt-avatar-1080-fondo-blanco-hueso.jpg", label: t.pick.avatarLight },
            ].map((a) => (
              <article key={a.file} className="flex flex-col bg-ink-2 ring-1 ring-gold/25" data-reveal>
                <img src={`${PK}/${a.file}`} alt={a.label} width={1080} height={1080} loading="lazy" className="aspect-square h-auto w-full object-cover" />
                <div className="flex flex-1 flex-col justify-end gap-3 p-5 sm:p-6">
                  <p className="text-bone/85">{a.label}</p>
                  <Download file={a.file}>JPG · 1080 px</Download>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* 4 · Colours */}
      <Section id="colours" title={t.colours.title}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COLOURS.map((c) => (
            <article key={c.hex} className="flex flex-col bg-ink-2 ring-1 ring-gold/25" data-reveal>
              <div className="aspect-[4/3] ring-1 ring-inset ring-bone/15" style={{ backgroundColor: c.hex }} />
              <div className="flex flex-1 flex-col gap-4 p-5">
                <h3 className="font-display text-xl text-bone">{t.colours.names[c.key]}</h3>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                  <dt className="font-poster uppercase tracking-[0.2em] text-smoke">HEX</dt>
                  <dd className="font-poster tracking-wider text-bone">{c.hex}</dd>
                  <dt className="font-poster uppercase tracking-[0.2em] text-smoke">RGB</dt>
                  <dd className="text-bone">{c.rgb}</dd>
                  <dt className="font-poster uppercase tracking-[0.2em] text-smoke">{t.colours.cmyk}</dt>
                  <dd className="text-bone">{c.cmyk}</dd>
                </dl>
                <CopyButton text={c.hex} label={t.colours.copy} copiedLabel={t.colours.copied} className="mt-auto w-full" />
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-start gap-5" data-reveal>
          <p className="text-sm text-smoke">{t.colours.note}</p>
          <Download file="paleta-colores.png" className="w-full sm:w-auto">
            {t.colours.palette}
          </Download>
        </div>
      </Section>

      {/* 5 · Typefaces */}
      <Section id="fonts" title={t.fonts.title}>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { name: "Rakkas", role: t.fonts.headings, cls: "font-display text-4xl sm:text-5xl", url: "https://fonts.google.com/specimen/Rakkas" },
            { name: "Oswald", role: t.fonts.body, cls: "font-poster text-3xl uppercase tracking-[0.15em] sm:text-4xl", url: "https://fonts.google.com/specimen/Oswald" },
          ].map((f) => (
            <article key={f.name} className="flex flex-col gap-4 bg-ink-2 p-6 ring-1 ring-gold/25 sm:p-8" data-reveal>
              <p className="font-poster text-sm uppercase tracking-[0.3em] text-cork">{f.role}</p>
              <p className={`${f.cls} leading-tight text-bone`}>{f.name}</p>
              <p className={`${f.name === "Rakkas" ? "font-display text-2xl" : "font-poster text-lg uppercase tracking-[0.15em]"} text-smoke`}>{t.fonts.sample}</p>
              <a href={f.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-12 items-center gap-2 font-poster text-sm uppercase tracking-[0.2em] text-cork underline-offset-4 hover:underline">
                {t.fonts.googleFonts} ↗
              </a>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-2xl border-l-2 border-gold pl-4 text-bone/85" data-reveal>{t.fonts.logoNote}</p>
      </Section>

      {/* 6 · Photos */}
      <Section id="photos" title={t.photos.title}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => (
            <figure key={p.file} className={`flex flex-col bg-ink-2 ring-1 ring-gold/25 ${p.wide ? "sm:col-span-2 lg:col-span-3" : ""}`} data-reveal>
              <img
                src={`${PK}/${p.file}`}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                className="h-auto w-full"
              />
              <figcaption className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm text-smoke">
                  JPG · {p.w}×{p.h}
                </span>
                <Download file={p.file}>{t.photos.download}</Download>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 font-poster text-sm uppercase tracking-[0.2em] text-cork" data-reveal>{t.photos.credit}</p>
      </Section>

      {/* 7 · Bio */}
      <Section id="bio" title={t.bio.title}>
        <div className="grid gap-6 lg:grid-cols-[2fr_3fr]">
          {[
            { title: t.bio.short, use: t.bio.shortUse, text: t.bio.shortText },
            { title: t.bio.long, use: t.bio.longUse, text: t.bio.longText },
          ].map((b) => (
            <article key={b.title} className="flex flex-col gap-4 bg-ink-2 p-6 ring-1 ring-gold/25 sm:p-8" data-reveal>
              <div>
                <h3 className="font-display text-2xl text-bone">{b.title}</h3>
                <p className="mt-1 font-poster text-xs uppercase tracking-[0.25em] text-cork">{b.use}</p>
              </div>
              <p className="leading-relaxed text-bone/90">{b.text}</p>
              <CopyButton text={b.text} label={t.bio.copy} copiedLabel={t.bio.copied} className="mt-auto w-full sm:w-auto sm:self-start" />
            </article>
          ))}
        </div>
        <div className="mt-10" data-reveal>
          <h3 className="font-poster text-sm uppercase tracking-[0.3em] text-cork">{t.bio.lineup}</h3>
          <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((m) => (
              <li key={m.name} className="border-b border-gold/15 py-2 text-bone">
                <span className="font-display text-lg">{m.name}</span> <span className="text-smoke">· {m.role[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 8 · Brand manual */}
      <Section id="manual" title={t.manual.title}>
        <div className="flex flex-col items-start gap-6" data-reveal>
          <p className="max-w-2xl text-lg text-smoke">{t.manual.text}</p>
          <ButtonA href={`${PK}/manual-de-identidad.pdf`} download className="w-full sm:w-auto">
            <DownloadIcon /> {t.manual.download}
          </ButtonA>
        </div>
      </Section>

      {/* 9 · Press contact */}
      <Section id="press-contact" title={t.contact.title}>
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap" data-reveal>
          <a href={`mailto:${siteConfig.email}`} className="flex min-h-12 items-center gap-4 rounded-sm p-5 ring-1 ring-gold/30 transition hover:ring-cork">
            <MailIcon width={26} height={26} className="shrink-0 text-cork" />
            <span className="break-all text-bone">{siteConfig.email}</span>
          </a>
          {hasWhatsApp && (
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-4 rounded-sm bg-[#1f9e4f] p-5 text-white transition hover:bg-[#178a43]"
            >
              <WhatsAppIcon width={26} height={26} className="shrink-0" />
              <span>WhatsApp {siteConfig.phoneDisplay}</span>
            </a>
          )}
          <ButtonLink href={href(locale, "contact")} variant="ghost" className="sm:self-stretch">
            {t.contact.booking}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
