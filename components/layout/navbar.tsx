"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navItems, siteConfig } from "@/constants/site";
import { LogoMark } from "@/components/shared/logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Header banner: a blue rounded bar with the logo and a row of pill tabs. */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="mx-auto w-full max-w-[60rem] px-3 pt-3 sm:px-4">
      <div className="rounded-3xl border-[3px] border-ink bg-blue px-4 py-3 text-white sm:px-5">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="flex items-center gap-3 focus-visible:outline-white"
          >
            <LogoMark size={52} className="h-11 w-11 shrink-0 sm:h-13 sm:w-13" />
            <span className="font-display text-3xl font-bold leading-none sm:text-4xl">
              HerdoyDev
            </span>
          </Link>

          <p className="hidden text-right text-sm leading-snug md:block">
            Web, Mobile &amp; AI
            <br />
            Engineering Studio
          </p>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-full border-2 border-ink bg-yellow px-4 py-1.5 font-display text-sm font-bold uppercase tracking-[0.06em] text-ink focus-visible:outline-white md:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <nav
          id="site-nav"
          aria-label="Main"
          className={cn("mt-3 md:block", open ? "block" : "hidden")}
        >
          <ul className="flex flex-col gap-2 md:flex-row md:flex-wrap md:justify-end">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-full border-2 border-ink px-4 py-1 text-center font-display text-[0.9375rem] font-bold uppercase tracking-[0.08em] text-ink shadow-[0_2px_0_var(--color-ink)] hover:bg-white focus-visible:outline-white",
                      active ? "bg-yellow" : "bg-sky"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
