import type { Metadata, Viewport } from "next";
import { Oswald, Rakkas, Source_Serif_4 } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import RevealObserver from "@/components/RevealObserver";
import HideOnPaths from "@/components/HideOnPaths";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { getDictionary, isLocale, locales } from "@/i18n";
import { musicGroupJsonLd, pageMetadata } from "@/lib/seo";

const rakkas = Rakkas({ weight: "400", subsets: ["latin"], variable: "--font-rakkas", display: "swap" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif", display: "swap", style: ["normal", "italic"] });

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#0a121b", colorScheme: "dark" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.name,
    keywords: dict.meta.keywords,
    authors: [{ name: siteConfig.name }],
    formatDetection: { telephone: false },
    ...pageMetadata({ locale, route: "home" }),
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={`${rakkas.variable} ${oswald.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JS is running, so content is never hidden without it */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="grain min-h-dvh overflow-x-hidden">
        <a
          href="#content"
          className="fixed top-3 left-3 z-[70] -translate-y-24 rounded-sm bg-cork px-4 py-2 font-poster text-sm uppercase tracking-widest text-ink focus:translate-y-0"
        >
          {dict.a11y.skip}
        </a>
        <Header locale={locale} dict={dict} />
        <main id="content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
        {/* The offer landing page has its own WhatsApp booking button */}
        <HideOnPaths paths={["/oferta-2027"]}>
          <WhatsAppButton locale={locale} dict={dict} />
        </HideOnPaths>
        <RevealObserver />
        <JsonLd data={musicGroupJsonLd(locale)} />
      </body>
    </html>
  );
}
