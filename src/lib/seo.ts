import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { locales, localeTags, routes, type Locale, type RouteKey } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { members } from "@/data/members";
import { concertISO, type Concert } from "./concerts";

export function absoluteUrl(path = "") {
  return `${siteConfig.url}${path}`;
}

/** Localized metadata with canonical + hreflang alternates for a route. */
export function pageMetadata({
  locale,
  route,
  title,
  description,
  image,
}: {
  locale: Locale;
  route: RouteKey;
  title?: string;
  description?: string;
  image?: string;
}): Metadata {
  const dict = getDictionary(locale);
  const path = routes[route];
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}${path}`]));
  const desc = description ?? dict.meta.siteDescription;
  const fullTitle = title ? `${title} | ${siteConfig.name}` : dict.meta.siteTitle;
  const ogImage = image
    ? { url: image }
    : { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: dict.meta.siteTitle };

  return {
    title: title ? { absolute: fullTitle } : { absolute: dict.meta.siteTitle },
    description: desc,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ...languages, "x-default": `/en${path}` },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: fullTitle,
      description: desc,
      url: `/${locale}${path}`,
      locale: localeTags[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeTags[l].og),
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: [ogImage.url] },
  };
}

const sameAs = () => Object.values(siteConfig.social).filter(Boolean);

export function musicGroupJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    "@id": absoluteUrl("/#band"),
    name: siteConfig.name,
    url: absoluteUrl(`/${locale}`),
    logo: absoluteUrl("/images/brand/pick.png"),
    image: absoluteUrl("/images/photos/band-full-stage.jpg"),
    description: dict.meta.siteDescription,
    genre: ["Blues", "Chicago blues", "Electric blues", "Rhythm and blues"],
    foundingLocation: { "@type": "Place", name: `${siteConfig.city}, Spain` },
    areaServed: ["Málaga", "Costa del Sol", "Andalucía"],
    email: siteConfig.email,
    ...(siteConfig.whatsapp ? { telephone: `+${siteConfig.whatsapp}` } : {}),
    sameAs: sameAs(),
    member: members.map((m) => ({
      "@type": "OrganizationRole",
      roleName: m.role[locale],
      member: { "@type": "Person", name: m.name },
    })),
  };
}

export function concertJsonLd(c: Concert, locale: Locale) {
  const status = {
    confirmed: "https://schema.org/EventScheduled",
    soldout: "https://schema.org/EventScheduled",
    cancelled: "https://schema.org/EventCancelled",
  }[c.status];
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: `${siteConfig.name} — ${c.venue}`,
    startDate: concertISO(c),
    eventStatus: status,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    description: c.notes?.[locale] || getDictionary(locale).meta.siteDescription,
    image: [absoluteUrl("/images/photos/band-full-stage.jpg")],
    location: {
      "@type": "Place",
      name: c.venue,
      address: {
        "@type": "PostalAddress",
        streetAddress: c.address || undefined,
        addressLocality: c.city,
        addressRegion: siteConfig.region,
        addressCountry: siteConfig.country,
      },
    },
    performer: { "@type": "MusicGroup", name: siteConfig.name, "@id": absoluteUrl("/#band") },
    organizer: { "@type": "MusicGroup", name: siteConfig.name, url: absoluteUrl(`/${locale}`) },
    ...(c.ticketUrl
      ? {
          offers: {
            "@type": "Offer",
            url: c.ticketUrl,
            availability: c.status === "soldout" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
          },
        }
      : {}),
  };
}
