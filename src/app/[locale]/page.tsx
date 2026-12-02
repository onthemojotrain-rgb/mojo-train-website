import Image from "next/image";
import Link from "next/link";
import BookingCta from "@/components/BookingCta";
import ConcertCard from "@/components/ConcertCard";
import BookButton from "@/components/BookButton";
import { ArrowIcon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { members } from "@/data/members";
import { repertoire } from "@/data/repertoire";
import { getDictionary, href, type Locale } from "@/i18n";
import { getUpcomingConcerts } from "@/lib/concerts";
import { concertJsonLd } from "@/lib/seo";

// Re-render hourly so past concerts drop off automatically
export const revalidate = 3600;

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.home;
  const upcoming = getUpcomingConcerts(3);
  const songs = repertoire.flatMap((g) => g.songs).slice(0, 8);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-20 pt-32 sm:items-center sm:pb-24">
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <Image
            src="/images/photos/band-full-stage.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="animate-kenburns object-cover object-[50%_40%] saturate-[.8]"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        <div className="vignette absolute inset-0 -z-10" />

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <Eyebrow className="animate-[fadeIn_1s_.2s_both]">{t.heroEyebrow}</Eyebrow>
            <h1 className="mt-6 animate-[fadeIn_1s_.35s_both]">
              <span className="sr-only">Mojo Train — </span>
              <Image
                src="/images/brand/wordmark-light.png"
                alt=""
                width={1269}
                height={432}
                priority
                className="h-auto w-[min(88vw,620px)] drop-shadow-[0_8px_30px_rgb(0_0_0/0.6)]"
              />
              <span className="mt-6 block font-display text-3xl leading-tight text-bone text-balance sm:text-4xl lg:text-5xl">
                {t.heroTitle}
              </span>
            </h1>
            <p className="mt-6 max-w-xl animate-[fadeIn_1s_.55s_both] text-lg leading-relaxed text-bone/85 sm:text-xl">{t.heroText}</p>
            <div className="mt-10 flex animate-[fadeIn_1s_.7s_both] flex-col gap-3 sm:flex-row">
              <BookButton locale={locale} dict={dict} whatsappLabel={dict.common.bookNow} />
              <ButtonLink href={href(locale, "concerts")} variant="ghost">
                {dict.common.seeAllConcerts} <ArrowIcon width={18} height={18} />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ──────────────────────────────────────────── */}
      <div className="overflow-hidden border-y border-gold/30 bg-ink-2 py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((n) => (
            <ul key={n} className="flex shrink-0 items-center">
              {[...t.marquee, ...t.marquee].map((w, i) => (
                <li key={i} className="flex items-center font-poster text-sm uppercase tracking-[0.35em] text-cork/90 sm:text-base">
                  <span className="px-6">{w}</span>
                  <span className="text-gold">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ── Intro ────────────────────────────────────────────── */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 md:grid-cols-2 lg:gap-20 lg:py-32">
        <div className="relative" data-reveal>
          <div className="absolute -top-4 -left-4 h-full w-full border border-gold/40" aria-hidden="true" />
          <Image
            src="/images/photos/harmonica-blue.jpg"
            alt={members[1].photoAlt[locale]}
            width={1066}
            height={1600}
            sizes="(min-width:768px) 45vw, 100vw"
            className="relative aspect-[4/5] w-full object-cover object-top"
          />
        </div>
        <div>
          <SectionHeading eyebrow={t.introEyebrow} title={t.introTitle}>
            <p>{t.introText}</p>
          </SectionHeading>
          <div className="mt-8" data-reveal>
            <ButtonLink href={href(locale, "about")} variant="ghost">
              {dict.common.learnMore} <ArrowIcon width={18} height={18} />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ── Upcoming concerts ────────────────────────────────── */}
      <section className="border-y border-gold/20 bg-ink-2/60 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading eyebrow={t.upcomingEyebrow} title={t.upcomingTitle} align="center" />
          <div className="mt-14 flex flex-col gap-5">
            {upcoming.length ? (
              upcoming.map((c, i) => <ConcertCard key={c.id} concert={c} locale={locale} dict={dict} delay={i * 100} />)
            ) : (
              <p className="text-center text-smoke">{t.noConcerts}</p>
            )}
          </div>
          <div className="mt-12 flex justify-center" data-reveal>
            <ButtonLink href={href(locale, "concerts")} variant="ghost">
              {dict.common.seeAllConcerts} <ArrowIcon width={18} height={18} />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ── Band strip ───────────────────────────────────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow={t.bandEyebrow} title={t.bandTitle} />
          <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
            {members.map((m, i) => (
              <li key={m.slug} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <Link href={`${href(locale, "members")}#${m.slug}`} className="group relative block overflow-hidden rounded-sm ring-1 ring-gold/20">
                  <Image
                    src={m.photo}
                    alt={m.photoAlt[locale]}
                    width={600}
                    height={800}
                    sizes="(min-width:1024px) 16vw, (min-width:768px) 33vw, 50vw"
                    className="aspect-[3/4] w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-4">
                    <span className="block font-display text-2xl text-bone">{m.name}</span>
                    <span className="block font-poster text-xs uppercase tracking-[0.2em] text-cork">{m.role[locale]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10" data-reveal>
            <ButtonLink href={href(locale, "members")} variant="ghost">
              {dict.common.meetTheBand} <ArrowIcon width={18} height={18} />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ── Repertoire teaser ────────────────────────────────── */}
      <section className="relative isolate overflow-hidden border-y border-gold/20 py-24 lg:py-32">
        <Image src="/images/photos/guitar-curly-amber.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_25%] opacity-25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t.repertoireEyebrow} title={t.repertoireTitle}>
              <p>{t.repertoireText}</p>
            </SectionHeading>
            <div className="mt-8" data-reveal>
              <ButtonLink href={href(locale, "music")} variant="ghost">
                {dict.common.fullRepertoire} <ArrowIcon width={18} height={18} />
              </ButtonLink>
            </div>
          </div>
          <ol className="grid content-center gap-x-8 sm:grid-cols-2" data-reveal>
            {songs.map((s, i) => (
              <li key={s.title} className="flex items-baseline gap-4 border-b border-gold/20 py-3">
                <span className="font-poster text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-display text-xl text-bone">{s.title}</span>
                  <span className="text-sm text-smoke">{s.artist}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Photo mosaic ─────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:grid-rows-2">
          {[
            { src: "vocals-bw", w: 1600, h: 1066, cls: "col-span-2 md:row-span-2" },
            { src: "drums-bw", w: 1066, h: 1600, cls: "" },
            { src: "bass-bw-smoke", w: 1250, h: 1600, cls: "" },
            { src: "harmonica-mic-bw", w: 1265, h: 1600, cls: "" },
            { src: "guitar-vintage-bw", w: 1066, h: 1600, cls: "" },
          ].map((p, i) => (
            <Link
              key={p.src}
              href={href(locale, "gallery")}
              className={`group relative overflow-hidden rounded-sm ring-1 ring-gold/20 ${p.cls}`}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              tabIndex={i === 0 ? undefined : -1}
              aria-hidden={i === 0 ? undefined : true}
            >
              <Image
                src={`/images/photos/${p.src}.jpg`}
                alt={i === 0 ? dict.common.viewGallery : ""}
                width={p.w}
                height={p.h}
                sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"}
                className="h-full min-h-48 w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
        <div className="mt-10 flex justify-center" data-reveal>
          <ButtonLink href={href(locale, "gallery")} variant="ghost">
            {dict.common.viewGallery} <ArrowIcon width={18} height={18} />
          </ButtonLink>
        </div>
      </section>

      <BookingCta locale={locale} />

      {upcoming.filter((c) => !c.sample).map((c) => (
        <JsonLd key={c.id} data={concertJsonLd(c, locale)} />
      ))}
    </>
  );
}
