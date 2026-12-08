import Link from "next/link";
import { hasWhatsApp, whatsappLink } from "@/config/site";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { MailIcon, WhatsAppIcon } from "./Icons";

const shell =
  "group fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full p-3.5 shadow-[0_12px_30px_-8px_rgb(0_0_0/0.7)] ring-1 ring-white/10 transition sm:right-6 sm:bottom-6 sm:py-3 sm:pr-5 sm:pl-4";
const label = "hidden font-poster text-sm uppercase tracking-[0.16em] sm:inline";

/**
 * Floating chat button on every page (for questions): WhatsApp when a number is set in
 * src/config/site.ts, otherwise a link to the contact & booking page.
 */
export default function WhatsAppButton({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  if (!hasWhatsApp) {
    return (
      <Link href={href(locale, "contact")} aria-label={dict.common.bookNow} className={`${shell} bg-cork text-ink hover:bg-bone`}>
        <MailIcon width={24} height={24} />
        <span className={label}>{dict.nav.book}</span>
      </Link>
    );
  }
  return (
    <a
      href={whatsappLink(dict.common.questionMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.a11y.chatWhatsApp}
      className={`${shell} bg-[#1f9e4f] text-white hover:bg-[#178a43]`}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1f9e4f]/40 [animation-duration:3s]" aria-hidden="true" />
      <WhatsAppIcon width={26} height={26} />
      <span className={label}>{dict.common.chatWhatsApp}</span>
    </a>
  );
}
