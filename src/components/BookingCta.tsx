import Image from "next/image";
import { emailLink, hasWhatsApp } from "@/config/site";
import BookButton from "./BookButton";
import { getDictionary, href, type Locale } from "@/i18n";
import { ArrowIcon, MailIcon } from "./Icons";
import { ButtonA, ButtonLink, Eyebrow, Ornament } from "./ui";

export default function BookingCta({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home;
  return (
    <section className="relative isolate overflow-hidden border-t border-gold/30 py-24 text-center lg:py-32">
      <Image src="/images/photos/vocals-bass-blue.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30 grayscale" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/75 to-ink" />
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 sm:px-6" data-reveal>
        <Image src="/images/brand/pick.png" alt="" width={916} height={1056} className="mb-8 h-auto w-16" />
        <Eyebrow>{t.ctaEyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-4xl leading-tight text-bone text-balance sm:text-6xl">{t.ctaTitle}</h2>
        <Ornament className="mt-5" />
        <p className="mt-6 text-lg leading-relaxed text-smoke">{t.ctaText}</p>
        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <BookButton locale={locale} dict={dict} />
          {hasWhatsApp ? (
            <ButtonLink href={href(locale, "contact")} variant="ghost">
              {dict.nav.contact} <ArrowIcon width={18} height={18} />
            </ButtonLink>
          ) : (
            <ButtonA href={emailLink(dict.contact.form.subject)} variant="ghost">
              <MailIcon /> {dict.common.emailUs}
            </ButtonA>
          )}
        </div>
      </div>
    </section>
  );
}
