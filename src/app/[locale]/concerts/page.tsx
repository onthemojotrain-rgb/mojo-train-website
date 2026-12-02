import ConcertCard from "@/components/ConcertCard";
import BookButton from "@/components/BookButton";
import JsonLd from "@/components/JsonLd";
import SocialLinks from "@/components/SocialLinks";
import { PageHero } from "@/components/ui";
import { getDictionary, type Locale } from "@/i18n";
import { getPastConcerts, getUpcomingConcerts } from "@/lib/concerts";
import { concertJsonLd, pageMetadata } from "@/lib/seo";

// Re-render hourly so past concerts move to the archive automatically
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale).concerts;
  return pageMetadata({ locale, route: "concerts", title: t.title, description: t.metaDescription });
}

export default async function ConcertsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.concerts;
  const upcoming = getUpcomingConcerts();
  const past = getPastConcerts();

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.heading} lead={t.lead} image="/images/photos/vocals-bw.jpg" />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-24" aria-labelledby="upcoming">
        <h2 id="upcoming" className="sr-only">{t.heading}</h2>
        {upcoming.length ? (
          <div className="flex flex-col gap-5">
            {upcoming.map((c, i) => (
              <ConcertCard key={c.id} concert={c} locale={locale} dict={dict} delay={Math.min(i, 4) * 80} />
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-gold/40 p-10 text-center">
            <p className="text-lg text-smoke">{t.none}</p>
            <div className="mt-6 flex justify-center"><SocialLinks /></div>
          </div>
        )}
      </section>

      <section className="border-y border-gold/25 bg-ink-2 py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left">
          <p className="font-display text-3xl text-bone">{t.bookPrompt}</p>
          <BookButton locale={locale} dict={dict} />
        </div>
      </section>

      {past.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-24" aria-labelledby="past">
          <h2 id="past" className="font-display text-3xl text-bone sm:text-4xl">{t.pastHeading}</h2>
          <div className="mt-8 flex flex-col gap-4">
            {past.map((c) => (
              <ConcertCard key={c.id} concert={c} locale={locale} dict={dict} past />
            ))}
          </div>
        </section>
      )}

      {upcoming.filter((c) => !c.sample).map((c) => (
        <JsonLd key={c.id} data={concertJsonLd(c, locale)} />
      ))}
    </>
  );
}
