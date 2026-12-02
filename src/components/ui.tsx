import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** The double curved amber rule from the logo, used as an ornament. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 18" className={`h-3 w-40 text-gold ${className}`} aria-hidden="true" fill="none" stroke="currentColor">
      <path d="M2 4 Q120 18 238 4" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M30 11 Q120 21 210 11" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-poster text-xs font-medium uppercase tracking-[0.35em] text-cork sm:text-sm ${className}`}>{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  as: Tag = "h2",
  align = "left",
  children,
}: {
  eyebrow?: string;
  title: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  children?: ReactNode;
}) {
  const center = align === "center";
  return (
    <div className={`flex flex-col gap-4 ${center ? "items-center text-center" : "items-start"}`} data-reveal>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag className="font-display text-4xl leading-[1.05] text-bone text-balance sm:text-5xl lg:text-6xl">{title}</Tag>
      <Ornament />
      {children && <div className={`max-w-2xl text-lg leading-relaxed text-smoke ${center ? "mx-auto" : ""}`}>{children}</div>}
    </div>
  );
}

type BtnProps = { variant?: "primary" | "ghost"; children: ReactNode; className?: string };
const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 font-poster text-sm font-medium uppercase tracking-[0.2em] transition duration-300 min-h-12";
const btnVariants = {
  primary: "bg-cork text-ink hover:bg-bone shadow-[0_10px_30px_-12px_rgb(202_166_121/0.6)]",
  ghost: "border border-cork/60 text-cork hover:bg-cork hover:text-ink",
};

export function ButtonLink({ variant = "primary", className = "", children, ...rest }: BtnProps & ComponentProps<typeof Link>) {
  return (
    <Link className={`${btnBase} ${btnVariants[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

export function ButtonA({ variant = "primary", className = "", children, ...rest }: BtnProps & ComponentProps<"a">) {
  return (
    <a className={`${btnBase} ${btnVariants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}

export function PageHero({ eyebrow, title, lead, image }: { eyebrow: string; title: string; lead: string; image: string }) {
  return (
    <header className="relative isolate overflow-hidden border-b border-gold/30 pt-36 pb-16 sm:pt-44 sm:pb-24">
      <Image
        src={image}
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[50%_30%] opacity-30 grayscale"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={eyebrow} title={title} as="h1">
          <p>{lead}</p>
        </SectionHeading>
      </div>
    </header>
  );
}
