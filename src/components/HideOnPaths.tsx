"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Renders its children everywhere except on the given page paths (without the /en or /es prefix). */
export default function HideOnPaths({ paths, children }: { paths: string[]; children: ReactNode }) {
  const pathname = usePathname() ?? "";
  const path = pathname.replace(/^\/(en|es)(?=\/|$)/, "") || "/";
  return paths.some((p) => path === p || path.startsWith(`${p}/`)) ? null : <>{children}</>;
}
