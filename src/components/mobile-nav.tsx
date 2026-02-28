"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";

type MobileNavProps = {
  locale: Locale;
  nav: {
    home: string;
    about: string;
    positions: string;
    apply: string;
    legal: string;
    contact: string;
  };
  ctaApply: string;
};

export default function MobileNav({ locale, nav, ctaApply }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuLabel = locale === "ar" ? "قائمة" : "Menu";
  const closeLabel = locale === "ar" ? "إغلاق" : "Close";

  const links = [
    { href: `/${locale}`, label: nav.home },
    { href: `/${locale}/about`, label: nav.about },
    { href: `/${locale}/positions`, label: nav.positions },
    { href: `/${locale}/apply`, label: nav.apply },
    { href: `/${locale}/legal`, label: nav.legal },
    { href: `/${locale}/contact`, label: nav.contact },
  ];

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="rounded-md border border-brand-green px-3 py-2 text-sm font-semibold text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? closeLabel : menuLabel}
      </button>
      {open ? (
        <div className="absolute inset-x-4 top-full z-20 mt-2 rounded-xl border border-brand-green/15 bg-white p-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-brand-green text-white"
                      : "text-brand-green hover:bg-brand-green/5"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href={`/${locale}/apply`}
              className="mt-2 rounded-md bg-brand-gold px-3 py-2 text-center text-sm font-semibold text-brand-green"
              onClick={() => setOpen(false)}
            >
              {ctaApply}
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
