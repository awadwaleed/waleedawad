"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Menu item with the GBA ▶ cursor on the current page (and on hover/focus). */
export function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`group relative flex min-h-11 items-center font-pixel text-base font-medium transition sm:tracking-wide ${
        active
          ? "text-text decoration-accent decoration-2 underline-offset-4 max-sm:underline"
          : "text-dim hover:text-text"
      }`}
    >
      <span
        aria-hidden
        className={`absolute -left-[0.95em] text-[0.7em] text-accent transition max-sm:hidden ${
          active ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
        }`}
      >
        ▶
      </span>
      {label}
    </Link>
  );
}
