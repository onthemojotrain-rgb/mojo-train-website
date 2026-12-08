/**
 * Global site settings. Update contact details and social links here —
 * every page, the WhatsApp button, the footer and the SEO data read from this file.
 */

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  return process.env.NODE_ENV === "production" ? "https://www.onthemojotrain.com" : "http://localhost:3000";
}

export const siteConfig = {
  name: "Mojo Train",
  url: resolveSiteUrl(),
  city: "Málaga",
  region: "Andalucía",
  country: "ES",

  // WhatsApp Business number. Set both to "" to hide WhatsApp (booking buttons then go to the contact form / email).
  whatsapp: "34644278609", // digits only, with country code
  phoneDisplay: "+34 644 27 86 09",
  email: "music@onthemojotrain.com",

  // TODO: replace with the band's real profile URLs. Leave a value as "" to hide that icon.
  social: {
    instagram: "https://www.instagram.com/onthemojotrain",
    facebook: "https://www.facebook.com/onthemojotrain",
    youtube: "https://www.youtube.com/@onthemojotrain",
    spotify: "",
    tiktok: "",
  },

  photoCredit: "Steve Hills Photography",
} as const;

export type SocialKey = keyof typeof siteConfig.social;

export const hasWhatsApp = siteConfig.whatsapp.length > 0;

export function emailLink(subject: string) {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`;
}

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
