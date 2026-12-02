import Image from "next/image";
import Link from "next/link";
import { Ornament } from "@/components/ui";
import en from "@/i18n/en";
import es from "@/i18n/es";

// not-found.tsx receives no params, so show both languages
export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-4 pt-32 pb-20 text-center">
      <Image src="/images/brand/pick.png" alt="" width={916} height={1056} className="h-auto w-20" />
      <p className="mt-8 font-poster text-sm uppercase tracking-[0.4em] text-cork">404</p>
      <h1 className="mt-4 font-display text-5xl text-bone sm:text-6xl">{en.notFound.title}</h1>
      <p lang="es" className="mt-2 font-display text-2xl text-bone/60">{es.notFound.title}</p>
      <Ornament className="mt-6" />
      <p className="mt-6 max-w-md text-smoke">{en.notFound.text}</p>
      <p lang="es" className="mt-1 max-w-md text-smoke">{es.notFound.text}</p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href="/en" className="inline-flex min-h-12 items-center rounded-sm bg-cork px-6 font-poster text-sm uppercase tracking-[0.2em] text-ink hover:bg-bone">
          {en.notFound.back}
        </Link>
        <Link href="/es" lang="es" className="inline-flex min-h-12 items-center rounded-sm border border-cork/60 px-6 font-poster text-sm uppercase tracking-[0.2em] text-cork hover:bg-cork hover:text-ink">
          {es.notFound.back}
        </Link>
      </div>
    </section>
  );
}
