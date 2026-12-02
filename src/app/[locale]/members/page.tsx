import Image from "next/image";
import BookingCta from "@/components/BookingCta";
import { PageHero } from "@/components/ui";
import { members } from "@/data/members";
import { getDictionary, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale).members;
  return pageMetadata({ locale, route: "members", title: t.title, description: t.metaDescription });
}

export default async function MembersPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale).members;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.heading} lead={t.lead} image="/images/photos/vocals-drums-bw.jpg" />

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <ul className="flex flex-col gap-20 lg:gap-28">
          {members.map((m, i) => (
            <li key={m.slug} id={m.slug} className="scroll-mt-28">
              <article className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative" data-reveal>
                  <div className={`absolute -top-4 h-full w-full border border-gold/40 ${i % 2 ? "-right-4" : "-left-4"}`} aria-hidden="true" />
                  <Image
                    src={m.photo}
                    alt={m.photoAlt[locale]}
                    width={900}
                    height={1125}
                    sizes="(min-width:768px) 45vw, 100vw"
                    className="relative aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <div data-reveal>
                  <p className="font-poster text-sm uppercase tracking-[0.3em] text-cork">{m.role[locale]}</p>
                  <h2 className="mt-4">
                    {m.namePlate && m.plateSize ? (
                      <>
                        <span className="sr-only">{m.name}</span>
                        {/* Hand-made Rakkas name plate from the band's identity kit */}
                        <Image src={m.namePlate} alt="" width={m.plateSize[0]} height={m.plateSize[1]} className="h-16 w-auto sm:h-20" />
                      </>
                    ) : (
                      <span className="block font-display text-6xl leading-none text-bone sm:text-7xl">{m.name}</span>
                    )}
                  </h2>
                  <svg viewBox="0 0 240 18" className="mt-5 h-3 w-40 text-gold" aria-hidden="true" fill="none" stroke="currentColor">
                    <path d="M2 4 Q120 18 238 4" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                  <p className="mt-6 max-w-md text-lg leading-relaxed text-bone/85">{m.bio[locale]}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <BookingCta locale={locale} />
    </>
  );
}
