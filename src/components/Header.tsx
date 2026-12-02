"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { href, type Locale, type RouteKey } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { CloseIcon } from "./Icons";

const NAV: RouteKey[] = ["about", "members", "concerts", "gallery", "music", "contact"];

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const otherLocale: Locale = locale === "en" ? "es" : "en";
  const switchHref = pathname.replace(/^\/(en|es)(?=\/|$)/, `/${otherLocale}`) || `/${otherLocale}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll, trap focus and close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const trigger = menuButton.current;
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panel.current) {
        const items = panel.current.querySelectorAll<HTMLElement>("a, button");
        const a = items[0];
        const z = items[items.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const isActive = (r: RouteKey) => pathname === href(locale, r) || pathname.startsWith(`${href(locale, r)}/`);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-gold/25 bg-ink/85 py-2 backdrop-blur-md" : "bg-gradient-to-b from-ink/80 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href={href(locale, "home")} className="relative shrink-0" aria-label={`Mojo Train — ${dict.nav.home}`}>
          <Image
            src="/images/brand/wordmark-light.png"
            alt=""
            width={1269}
            height={432}
            priority
            className={`h-auto transition-all duration-500 ${scrolled ? "w-28" : "w-32 sm:w-40"}`}
          />
        </Link>

        <nav aria-label={dict.a11y.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV.map((r) => (
              <li key={r}>
                <Link
                  href={href(locale, r)}
                  aria-current={isActive(r) ? "page" : undefined}
                  className={`relative font-poster text-[0.8rem] uppercase tracking-[0.22em] transition-colors hover:text-cork after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-cork after:transition-all ${
                    isActive(r) ? "text-cork after:w-full" : "text-bone/85 after:w-0 hover:after:w-full"
                  }`}
                >
                  {dict.nav[r]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={switchHref}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={dict.a11y.switchLanguage}
            className="flex min-h-11 items-center rounded-sm border border-bone/20 px-3 font-poster text-xs uppercase tracking-[0.2em] text-bone/85 transition hover:border-cork hover:text-cork"
          >
            <span className={locale === "en" ? "text-cork" : ""}>EN</span>
            <span className="mx-1.5 text-bone/30" aria-hidden="true">/</span>
            <span className={locale === "es" ? "text-cork" : ""}>ES</span>
          </Link>
          <Link
            href={href(locale, "contact")}
            className="hidden min-h-11 items-center rounded-sm bg-cork px-5 font-poster text-xs font-medium uppercase tracking-[0.2em] text-ink transition hover:bg-bone sm:inline-flex"
          >
            {dict.nav.book}
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={dict.a11y.openMenu}
            onClick={() => setOpen(true)}
          >
            <span className="h-px w-6 bg-bone" />
            <span className="h-px w-6 bg-bone" />
            <span className="h-px w-4 self-end bg-cork mr-2.5" />
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu — a sibling of <header> so the header's backdrop-filter can't clip this fixed overlay */}
      <div
        id="mobile-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={dict.a11y.mainNav}
        hidden={!open}
        className="fixed inset-0 z-50 flex h-dvh flex-col bg-ink px-6 pt-6 pb-10 lg:hidden"
      >
        <div className="flex items-center justify-between">
          <Image src="/images/brand/pick.png" alt="" width={916} height={1056} className="h-auto w-10" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-11 w-11 items-center justify-center text-bone"
            aria-label={dict.a11y.closeMenu}
          >
            <CloseIcon width={28} height={28} />
          </button>
        </div>
        <nav aria-label={dict.a11y.mainNav} className="mt-10 flex-1">
          <ul className="flex flex-col gap-2">
            {(["home", ...NAV] as RouteKey[]).map((r, i) => (
              <li key={r} style={{ animationDelay: `${i * 50}ms` }} className="animate-[fadeIn_.5s_both]">
                <Link
                  href={href(locale, r)}
                  aria-current={isActive(r) || (r === "home" && pathname === `/${locale}`) ? "page" : undefined}
                  className="block py-2 font-display text-4xl text-bone transition hover:text-cork aria-[current=page]:text-cork"
                >
                  {dict.nav[r]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href={href(locale, "contact")}
          className="flex min-h-12 items-center justify-center rounded-sm bg-cork font-poster text-sm font-medium uppercase tracking-[0.2em] text-ink"
        >
          {dict.common.bookNow}
        </Link>
      </div>
    </>
  );
}
