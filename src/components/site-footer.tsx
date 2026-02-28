import Link from "next/link";
import { contactConfig } from "@/config/contact";
import SocialPillLinks from "@/components/social-pill-links";
import type { Locale } from "@/lib/i18n";

type FooterProps = {
  locale: Locale;
  nav: {
    home: string;
    about: string;
    positions: string;
    apply: string;
    legal: string;
    contact: string;
  };
  labels: {
    quickLinks: string;
    social: string;
    rights: string;
    ctaWhatsApp: string;
    ctaInstagram: string;
    ctaFacebook: string;
  };
};

export default function SiteFooter({ locale, nav, labels }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-green/10 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-brand-green">Three Crowns Medical</p>
          <p className="text-sm text-brand-text-muted">{contactConfig.companyNameAr}</p>
          <p className="text-sm text-brand-text-muted">{contactConfig.email}</p>
          <p className="text-sm text-brand-text-muted">{contactConfig.phone}</p>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-brand-green">{labels.quickLinks}</h2>
          <nav className="grid gap-2 text-sm" aria-label="Footer links">
            <Link href={`/${locale}`} className="text-brand-text-muted hover:text-brand-green">
              {nav.home}
            </Link>
            <Link href={`/${locale}/about`} className="text-brand-text-muted hover:text-brand-green">
              {nav.about}
            </Link>
            <Link href={`/${locale}/positions`} className="text-brand-text-muted hover:text-brand-green">
              {nav.positions}
            </Link>
            <Link href={`/${locale}/apply`} className="text-brand-text-muted hover:text-brand-green">
              {nav.apply}
            </Link>
            <Link href={`/${locale}/legal`} className="text-brand-text-muted hover:text-brand-green">
              {nav.legal}
            </Link>
            <Link href={`/${locale}/contact`} className="text-brand-text-muted hover:text-brand-green">
              {nav.contact}
            </Link>
          </nav>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-brand-green">{labels.social}</h2>
          <SocialPillLinks
            locale={locale}
            variant="compact"
            labels={{
              whatsapp: labels.ctaWhatsApp,
              instagram: labels.ctaInstagram,
              facebook: labels.ctaFacebook,
            }}
          />
        </div>
      </div>
      <div className="border-t border-brand-green/10 px-4 py-4 text-center text-xs text-brand-text-muted sm:px-6">
        © {year} Three Crowns Medical. {labels.rights}
      </div>
    </footer>
  );
}
