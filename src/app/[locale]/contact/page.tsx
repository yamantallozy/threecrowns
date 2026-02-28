import SocialPillLinks from "@/components/social-pill-links";
import { contactConfig } from "@/config/contact";
import { buildPageMetadata } from "@/lib/metadata";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const t = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/contact",
    title: `${t.pages.contact.title} | Three Crowns Medical`,
    description: t.pages.contact.description,
  });
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return null;
  }

  const resolvedLocale: Locale = locale;
  const t = getDictionary(resolvedLocale);

  return (
    <section className="space-y-6 rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
      <div>
        <h1 className="text-3xl font-semibold text-brand-green">{t.pages.contact.heading}</h1>
        <p className="mt-3 text-sm leading-7 text-brand-text-muted">{t.pages.contact.intro}</p>
      </div>

      <SocialPillLinks
        locale={resolvedLocale}
        labels={{
          whatsapp: t.ctaWhatsApp,
          instagram: t.ctaInstagram,
          facebook: t.ctaFacebook,
        }}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <a
          href={`mailto:${contactConfig.email}`}
          className="rounded-lg border border-brand-green/15 bg-off-white p-4 text-sm font-medium text-brand-green"
        >
          {contactConfig.email}
        </a>
        <a
          href={`tel:${contactConfig.phone}`}
          className="rounded-lg border border-brand-green/15 bg-off-white p-4 text-sm font-medium text-brand-green"
        >
          {contactConfig.phone}
        </a>
      </div>

      <div className="rounded-xl border border-brand-gold/30 bg-brand-gold/10 p-4 text-sm text-brand-text">
        <h2 className="font-semibold text-brand-green">{t.pages.contact.channelsTitle}</h2>
        <p className="mt-2">{contactConfig.companyNameAr}</p>
      </div>
    </section>
  );
}
