"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

type LanguageToggleProps = {
  locale: Locale;
};

export default function LanguageToggle({ locale }: LanguageToggleProps) {
  const pathname = usePathname();
  const otherLocale = locale === "en" ? "ar" : "en";
  const label = locale === "en" ? "العربية" : "English";

  const cleanPath = pathname.replace(/^\/(en|ar)/, "") || "";

  return (
    <Link
      href={`/${otherLocale}${cleanPath}`}
      className="rounded-md border border-brand-green/25 px-3 py-2 text-sm font-semibold text-brand-green transition hover:border-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
      aria-label={locale === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}
    >
      {label}
    </Link>
  );
}
