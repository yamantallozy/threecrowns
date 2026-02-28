import AuthorityStatement from "@/components/authority-statement";
import { buildPageMetadata } from "@/lib/metadata";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const t = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/about",
    title: `${t.pages.about.title} | Three Crowns Medical`,
    description: t.pages.about.description,
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return null;
  }

  const resolvedLocale: Locale = locale;
  const t = getDictionary(resolvedLocale);

  return (
    <>
      <section className="rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold text-brand-green">{t.pages.about.heading}</h1>
        <p className="mt-4 text-sm leading-8 text-brand-text-muted sm:text-base">{t.pages.about.body}</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-brand-green">{t.pages.about.missionTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-brand-text-muted">{t.pages.about.missionBody}</p>
        </article>
        <article className="rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-brand-green">{t.pages.about.valuesTitle}</h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-sm leading-7 text-brand-text-muted">
            {t.pages.about.values.map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>
        </article>
      </section>

      <AuthorityStatement title={t.common.authorityTitle} body={t.common.authorityBody} />
    </>
  );
}
