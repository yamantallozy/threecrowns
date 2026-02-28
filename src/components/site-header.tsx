import Link from "next/link";
import { getDirection, getDictionary, type Locale } from "@/lib/i18n";
import LanguageToggle from "@/components/language-toggle";
import MobileNav from "@/components/mobile-nav";

type HeaderProps = {
  locale: Locale;
};

export default function SiteHeader({ locale }: HeaderProps) {
  const t = getDictionary(locale);
  const isRtl = getDirection(locale) === "rtl";

  const links = [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/positions`, label: t.nav.positions },
    { href: `/${locale}/apply`, label: t.nav.apply },
    { href: `/${locale}/legal`, label: t.nav.legal },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-brand-green/10 bg-off-white/95 backdrop-blur" dir={isRtl ? "rtl" : "ltr"}>
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="min-w-0" aria-label="Three Crowns Medical">
          <p className="truncate text-sm font-bold text-brand-green sm:text-base">Three Crowns Medical</p>
          <p className="truncate text-xs text-brand-text-muted">شركة التيجان الثلاثة الطبية</p>
        </Link>

        <nav className="hidden items-center gap-4 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-green transition hover:text-brand-green/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle locale={locale} />
          <Link
            href={`/${locale}/apply`}
            className="hidden rounded-md bg-brand-green px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-green/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold md:inline-flex"
          >
            {t.ctaApply}
          </Link>
          <MobileNav locale={locale} nav={t.nav} ctaApply={t.ctaApply} />
        </div>
      </div>
    </header>
  );
}
