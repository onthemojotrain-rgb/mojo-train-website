import type { Metadata } from "next";
import Image from "next/image";
import OfferBooking from "@/components/OfferBooking";
import { ButtonA, ButtonLink, Eyebrow, Ornament } from "@/components/ui";
import { getDictionary, href, localeTags, type Locale } from "@/i18n";
import { getBusyDates } from "@/lib/availability";
import { todayInSpain } from "@/lib/ical";

/**
 * End-of-year offer landing page for venues (2027 bookings at €360 + VAT).
 * Not in the menu, footer or sitemap, and hidden from search engines.
 */

// Refresh availability (concerts + Google Calendar) every 15 minutes
export const revalidate = 900;

const OFFER = {
  deadline: "2026-12-31", // last day bookings are accepted, Spanish time
  year: 2027,
  firstMonth: 0, // January
  monthCount: 6, // January – June
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale).offer;
  return {
    title: { absolute: t.metaTitle },
    description: t.metaDescription,
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: {
      type: "website",
      title: t.metaTitle,
      description: t.metaDescription,
      url: `/${locale}/oferta-2027`,
      locale: localeTags[locale].og,
      images: [{ url: "/images/photos/band-full-stage.jpg", width: 1600, height: 960 }],
    },
  };
}

/** Guitar-pick badge, as on the printed flyer. */
function PickBadge({ label }: { label: string }) {
  return (
    <div className="relative grid size-28 shrink-0 place-items-center sm:size-32" aria-hidden="true">
      <svg viewBox="0 0 100 112" className="absolute inset-0 size-full text-cork" fill="currentColor">
        <path d="M50 2C80 2 98 14 98 36c0 30-28 58-48 74C30 94 2 66 2 36 2 14 20 2 50 2Z" />
      </svg>
      <span className="relative -mt-3 font-display text-3xl text-ink sm:text-4xl">{label}</span>
    </div>
  );
}

export default async function OfferPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.offer;
  const expired = todayInSpain() > OFFER.deadline;
  const busyDates = expired ? [] : await getBusyDates();

  return (
    <>
      {/* Hero */}
      <header className="relative isolate overflow-hidden border-b border-gold/40 pt-36 pb-16 sm:pt-44 sm:pb-24">
        <Image
          src="/images/photos/band-full-stage.jpg"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[50%_35%] opacity-55"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" />
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 sm:px-6" data-reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h1 className="font-display text-4xl leading-[1.05] text-bone text-balance sm:text-6xl lg:text-7xl">{t.title}</h1>
          <Ornament />
          <p className="font-poster text-sm uppercase tracking-[0.3em] text-bone/85">
            {t.styles.join("  ✦  ")}
          </p>
          <p className="max-w-2xl text-lg leading-relaxed text-smoke">{t.lead}</p>
          {!expired && (
            <ButtonA href="#fechas" className="mt-2 w-full sm:w-auto">
              {t.cta} ↓
            </ButtonA>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        {/* Price */}
        <div className="grid items-center gap-8 border border-gold/50 p-6 sm:grid-cols-[auto_1fr_auto] sm:p-10" data-reveal>
          <div className="text-center sm:text-left">
            <p className="font-display text-7xl leading-none text-cork sm:text-8xl">{t.price}</p>
            <p className="mt-3 font-poster text-sm uppercase tracking-[0.3em] text-bone">{t.perShow}</p>
            <p className="mt-1 text-sm text-smoke">{t.vat}</p>
          </div>
          <div className="border-gold/40 text-center sm:border-l sm:pl-10 sm:text-left">
            <p className="font-poster text-xs uppercase tracking-[0.3em] text-smoke">{t.usualLabel}</p>
            <p className="mt-1 font-display text-4xl text-bone/50 line-through decoration-bone/60">{t.usualPrice}</p>
            <p className="mt-2 font-poster text-sm uppercase tracking-[0.2em] text-bone">{t.save}</p>
          </div>
          <div className="flex justify-center">
            <PickBadge label={t.discount} />
          </div>
        </div>

        <p className="mt-6 font-poster text-sm uppercase tracking-[0.15em] text-cork" data-reveal>{t.deadline}</p>

        <div className="mt-5">
          {expired ? (
            <div className="bg-ink-2 p-8 text-center ring-1 ring-gold/25 sm:p-12">
              <h2 className="font-display text-3xl text-bone">{t.expired.title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-smoke">{t.expired.text}</p>
              <ButtonLink href={href(locale, "contact")} className="mt-8">
                {t.expired.cta}
              </ButtonLink>
            </div>
          ) : (
            <OfferBooking
              t={t}
              intl={localeTags[locale].intl}
              busyDates={busyDates}
              year={OFFER.year}
              firstMonth={OFFER.firstMonth}
              monthCount={OFFER.monthCount}
              deadline={OFFER.deadline}
            >
              <div className="mt-14" data-reveal>
                <h2 className="font-display text-3xl text-bone sm:text-4xl">{t.perksTitle}</h2>
                <ul className="mt-6 grid gap-3 text-lg text-bone/90 sm:grid-cols-3 sm:gap-6">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="text-cork">✦</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </OfferBooking>
          )}
        </div>
      </div>
    </>
  );
}
