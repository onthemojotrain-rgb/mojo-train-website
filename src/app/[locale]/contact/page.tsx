import BookingForm from "@/components/BookingForm";
import { MailIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import SocialLinks from "@/components/SocialLinks";
import { Ornament, PageHero } from "@/components/ui";
import { hasWhatsApp, siteConfig, whatsappLink } from "@/config/site";
import { getDictionary, type Locale } from "@/i18n";
import { getBusyDates } from "@/lib/availability";
import { pageMetadata } from "@/lib/seo";

// Refresh the unavailable dates (concerts + Google Calendar) every 15 minutes
export const revalidate = 900;

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale).contact;
  return pageMetadata({ locale, route: "contact", title: t.title, description: t.metaDescription });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.contact;
  const busyDates = await getBusyDates();

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.heading} lead={hasWhatsApp ? t.lead : t.leadEmail} image="/images/photos/vocals-red.jpg" />

      <section className="mx-auto grid max-w-6xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:py-24">
        <aside className="space-y-12" data-reveal>
          <div>
            <h2 className="font-display text-3xl text-bone">{t.direct}</h2>
            <Ornament className="mt-3" />
            <ul className="mt-8 space-y-4">
              {hasWhatsApp && (
              <li>
                <a
                  href={whatsappLink(dict.common.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-sm bg-[#1f9e4f] p-5 text-white transition hover:bg-[#178a43]"
                >
                  <WhatsAppIcon width={32} height={32} />
                  <span>
                    <span className="block font-poster text-sm uppercase tracking-[0.2em]">{dict.common.bookWhatsApp}</span>
                    <span className="block text-white/85">{siteConfig.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              )}
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 rounded-sm p-5 ring-1 ring-gold/30 transition hover:ring-cork">
                  <MailIcon width={28} height={28} className="text-cork" />
                  <span className="break-all text-bone">{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-4 p-5 text-bone/85">
                <PinIcon width={28} height={28} className="text-cork" />
                {siteConfig.city}, {siteConfig.region} — Costa del Sol
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl text-bone">{t.follow}</h2>
            <Ornament className="mt-3 mb-8" />
            <SocialLinks size="lg" />
          </div>
        </aside>

        <div className="bg-ink-2 p-6 ring-1 ring-gold/25 sm:p-10" data-reveal>
          <h2 className="font-display text-3xl text-bone">{t.form.title}</h2>
          <Ornament className="mt-3 mb-8" />
          <BookingForm dict={dict} locale={locale} busyDates={busyDates} />
        </div>
      </section>
    </>
  );
}
