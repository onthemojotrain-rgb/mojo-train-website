import { hasWhatsApp, whatsappLink } from "@/config/site";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { ArrowIcon, WhatsAppIcon } from "./Icons";
import { ButtonA, ButtonLink } from "./ui";

/**
 * Primary booking call-to-action. Opens WhatsApp when a number is configured
 * in src/config/site.ts, otherwise goes to the contact & booking page.
 */
export default function BookButton({
  locale,
  dict,
  whatsappLabel,
  className,
}: {
  locale: Locale;
  dict: Dictionary;
  whatsappLabel?: string;
  className?: string;
}) {
  if (hasWhatsApp) {
    return (
      <ButtonA href={whatsappLink(dict.common.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={className}>
        <WhatsAppIcon /> {whatsappLabel ?? dict.common.bookWhatsApp}
      </ButtonA>
    );
  }
  return (
    <ButtonLink href={href(locale, "contact")} className={className}>
      {dict.common.bookNow} <ArrowIcon width={18} height={18} />
    </ButtonLink>
  );
}
