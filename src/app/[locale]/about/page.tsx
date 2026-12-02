import Image from "next/image";
import BookingCta from "@/components/BookingCta";
import { Eyebrow, Ornament, PageHero } from "@/components/ui";
import { getDictionary, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale).about;
  return pageMetadata({ locale, route: "about", title: t.title, description: t.metaDescription });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale).about;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.heading} lead={t.lead} image="/images/photos/band-full-stage.jpg" />

      <section className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-28">
        <div className="space-y-6 text-lg leading-relaxed text-bone/85" data-reveal>
          {t.body.map((p, i) => (
            <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-cork" : ""}>
              {p}
            </p>
          ))}
        </div>
        <div className="relative" data-reveal>
          <div className="absolute -right-4 -bottom-4 h-full w-full border border-gold/40" aria-hidden="true" />
          <Image
            src="/images/photos/vocals-bass-blue.jpg"
            alt={locale === "es" ? "Cantante y bajista de Mojo Train en el escenario" : "Mojo Train’s singer and bassist on stage"}
            width={1600}
            height={1087}
            sizes="(min-width:1024px) 45vw, 100vw"
            className="relative w-full object-cover"
          />
        </div>
      </section>

      {/* Quote */}
      <section className="border-y border-gold/25 bg-ink-2 py-20" data-reveal>
        <figure className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <blockquote className="font-display text-3xl leading-snug text-bone text-balance sm:text-5xl">
            <span className="text-cork">“</span>
            {t.quote}
            <span className="text-cork">”</span>
          </blockquote>
          <figcaption className="mt-6 font-poster text-sm uppercase tracking-[0.3em] text-cork">— {t.quoteAuthor}</figcaption>
        </figure>
      </section>

      {/* Sound */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="flex flex-col items-start gap-4" data-reveal>
          <Eyebrow>{t.soundTitle}</Eyebrow>
          <Ornament />
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {t.sound.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
              className="border-t-2 border-cork bg-ink-2 p-8 ring-1 ring-gold/15"
            >
              <span className="font-poster text-sm text-gold">0{i + 1}</span>
              <h2 className="mt-3 font-display text-3xl text-bone">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-smoke">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Offer */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 sm:px-6 md:grid-cols-2">
        <Image
          src="/images/photos/harmonica-stage.jpg"
          alt={locale === "es" ? "Armonicista de Mojo Train delante de la batería" : "Mojo Train harmonica player in front of the drum kit"}
          width={1600}
          height={1066}
          sizes="(min-width:768px) 50vw, 100vw"
          className="w-full rounded-sm ring-1 ring-gold/25"
          data-reveal
        />
        <div data-reveal>
          <h2 className="font-display text-4xl text-bone sm:text-5xl">{t.offerTitle}</h2>
          <Ornament className="mt-4" />
          <ul className="mt-8 space-y-4">
            {t.offer.map((o) => (
              <li key={o} className="flex gap-4 text-lg text-bone/85">
                <span className="mt-1 text-cork" aria-hidden="true">✦</span>
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BookingCta locale={locale} />
    </>
  );
}
