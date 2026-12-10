import Image from "next/image";
import Link from "next/link";
import { hasWhatsApp, siteConfig, whatsappLink } from "@/config/site";
import { href, type Locale, type RouteKey } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { MailIcon, PinIcon, WhatsAppIcon } from "./Icons";
import SocialLinks from "./SocialLinks";
import { Ornament } from "./ui";

const LINKS: RouteKey[] = ["home", "about", "members", "concerts", "gallery", "contact", "pressKit"];

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="relative border-t border-gold/30 bg-ink-2 pb-28 sm:pb-12">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col items-start gap-5">
          <Image src="/images/brand/wordmark-light.png" alt="Mojo Train" width={1269} height={432} className="h-auto w-48" />
          <p className="max-w-xs text-smoke">{dict.footer.tagline}</p>
          <SocialLinks />
        </div>

        <nav aria-label={dict.footer.explore}>
          <h2 className="font-poster text-xs uppercase tracking-[0.3em] text-cork">{dict.footer.explore}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
            {LINKS.map((r) => (
              <li key={r}>
                <Link href={href(locale, r)} className="text-bone/80 transition hover:text-cork">
                  {dict.nav[r]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-poster text-xs uppercase tracking-[0.3em] text-cork">{dict.footer.contact}</h2>
          <ul className="mt-5 space-y-4 text-bone/80">
            {hasWhatsApp && (
            <li>
              <a href={whatsappLink(dict.common.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-cork">
                <WhatsAppIcon className="shrink-0 text-cork" /> {siteConfig.phoneDisplay}
              </a>
            </li>
            )}
            <li>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 break-all transition hover:text-cork">
                <MailIcon className="shrink-0 text-cork" /> {siteConfig.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <PinIcon className="shrink-0 text-cork" /> {siteConfig.city}, {siteConfig.region}
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center gap-4 px-4 text-center text-sm text-smoke sm:px-6">
        <Ornament />
        <p>
          © {new Date().getFullYear()} Mojo Train. {dict.footer.rights} · {dict.common.photoCredit}: {siteConfig.photoCredit}
        </p>
      </div>
    </footer>
  );
}
