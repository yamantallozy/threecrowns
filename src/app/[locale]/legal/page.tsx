import AuthorityStatement from "@/components/authority-statement";
import { buildPageMetadata } from "@/lib/metadata";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type LegalPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LegalPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const t = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/legal",
    title: `${t.pages.legal.title} | Three Crowns Medical`,
    description: t.pages.legal.description,
  });
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return null;
  }

  const resolvedLocale: Locale = locale;
  const t = getDictionary(resolvedLocale);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold text-brand-green">{t.pages.legal.heading}</h1>
      </section>

      <AuthorityStatement title={t.pages.legal.licensingTitle} body={t.pages.legal.licensingBody} />

      <section className="rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-brand-green">{t.pages.legal.privacyTitle}</h2>
        <ul className="mt-3 list-disc space-y-2 ps-6 text-sm leading-7 text-brand-text-muted">
          {t.pages.legal.privacyPoints.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-brand-green">{t.pages.legal.retentionTitle}</h2>
        <p className="mt-3 text-sm leading-7 text-brand-text-muted">{t.pages.legal.retentionBody}</p>
      </section>
    </div>
  );
}
