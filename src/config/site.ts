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

  // WhatsApp is hidden while these are empty (booking buttons go to the contact form / email instead).
  // To switch it on, fill in e.g. whatsapp: "34612345678" (digits only) and phoneDisplay: "+34 612 345 678".
  whatsapp: "",
  phoneDisplay: "",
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
