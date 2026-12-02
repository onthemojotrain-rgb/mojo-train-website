import BookButton from "@/components/BookButton";
import SocialLinks from "@/components/SocialLinks";
import { Ornament, PageHero } from "@/components/ui";
import { repertoire } from "@/data/repertoire";
import { getDictionary, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale).music;
  return pageMetadata({ locale, route: "music", title: t.title, description: t.metaDescription });
}

export default async function MusicPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.music;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.heading} lead={t.lead} image="/images/photos/guitar-vintage-purple.jpg" />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-x-12 gap-y-16 md:grid-cols-2">
          {repertoire.map((g, gi) => (
            <section key={g.title.en} aria-labelledby={`rep-${gi}`} data-reveal style={{ ["--reveal-delay" as string]: `${(gi % 2) * 100}ms` }}>
              <h2 id={`rep-${gi}`} className="font-display text-3xl text-bone sm:text-4xl">{g.title[locale]}</h2>
              <p className="mt-2 text-smoke italic">{g.description[locale]}</p>
              <Ornament className="mt-4" />
              <ol className="mt-6">
                {/* Teaser: three songs per style fading out (100% → 60% → 20%), dividing lines included */}
                {g.songs.slice(0, 3).map((s, i) => (
                  <li key={s.title} className={`flex items-baseline gap-4 border-b border-gold/20 py-3.5 ${["opacity-100", "opacity-60", "opacity-20"][i]}`}>
                    <span className="w-6 shrink-0 font-poster text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4">
                      <span className="font-display text-xl text-bone">{s.title}</span>
                      <span className="text-sm text-smoke">{s.artist}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </section>

      <section className="border-y border-gold/25 bg-ink-2 py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-2">
          <div data-reveal>
            <h2 className="font-display text-3xl text-bone sm:text-4xl">{t.customTitle}</h2>
            <Ornament className="mt-4" />
            <p className="mt-5 text-lg leading-relaxed text-smoke">{t.customText}</p>
            <BookButton locale={locale} dict={dict} className="mt-8" />
          </div>
          <div data-reveal>
            <h2 className="font-display text-3xl text-bone sm:text-4xl">{t.listen}</h2>
            <Ornament className="mt-4 mb-8" />
            <SocialLinks withLabels />
          </div>
        </div>
      </section>
    </>
  );
}
