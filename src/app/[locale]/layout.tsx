import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { buildPageMetadata } from "@/lib/metadata";
import { getDictionary, getDirection, isLocale, locales, type Locale } from "@/lib/i18n";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const t = getDictionary(locale);

  return buildPageMetadata({
    locale,
    title: t.pages.home.title,
    description: t.pages.home.description,
  });
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const resolvedLocale: Locale = locale;
  const t = getDictionary(resolvedLocale);
  const dir = getDirection(resolvedLocale);

  return (
    <div dir={dir} lang={resolvedLocale} className={resolvedLocale === "ar" ? "font-arabic" : "font-sans"}>
      <SiteHeader locale={resolvedLocale} />
      <main className="mx-auto min-h-[70vh] w-full max-w-6xl space-y-14 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
      <SiteFooter
        locale={resolvedLocale}
        nav={t.nav}
        labels={{
          quickLinks: t.footer.quickLinks,
          social: t.footer.social,
          rights: t.footer.rights,
          ctaWhatsApp: t.ctaWhatsApp,
          ctaInstagram: t.ctaInstagram,
          ctaFacebook: t.ctaFacebook,
        }}
      />
    </div>
  );
}

