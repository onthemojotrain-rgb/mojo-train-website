export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** BCP-47 tags used for Intl formatting and Open Graph. */
export const localeTags: Record<Locale, { intl: string; og: string; label: string }> = {
  en: { intl: "en-GB", og: "en_GB", label: "English" },
  es: { intl: "es-ES", og: "es_ES", label: "Español" },
};

/** Route keys → path segment. Kept identical across languages for simple, stable URLs. */
export const routes = {
  home: "",
  about: "/about",
  members: "/members",
  concerts: "/concerts",
  gallery: "/gallery",
  contact: "/contact",
  pressKit: "/press-kit",
} as const;
export type RouteKey = keyof typeof routes;

export function href(locale: Locale, route: RouteKey) {
  return `/${locale}${routes[route]}`;
}
