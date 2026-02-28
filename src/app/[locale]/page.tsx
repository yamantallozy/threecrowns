import Link from "next/link";
import AuthorityStatement from "@/components/authority-statement";
import FAQAccordion from "@/components/faq-accordion";
import HeroBanner from "@/components/hero-banner";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: HomePageProps) {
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

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return null;
  }

  const resolvedLocale: Locale = locale;
  const t = getDictionary(resolvedLocale);

  return (
    <>
      <HeroBanner
        locale={resolvedLocale}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        body={t.hero.body}
        targetNote={t.hero.targetNote}
        applyLabel={t.ctaApply}
        positionsLabel={t.nav.positions}
      />

      <section className="rounded-xl border border-brand-gold/30 bg-brand-gold/10 p-4 text-sm leading-7 text-brand-text">
        <strong className="text-brand-green">
          {resolvedLocale === "ar" ? "تنويه الامتثال:" : "Compliance Notice:"}
        </strong>{" "}
        {t.common.authorityBody}
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {t.hero.benefits.map((benefit) => (
          <article key={benefit} className="rounded-xl border border-brand-green/10 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold leading-7 text-brand-green">{benefit}</h2>
          </article>
        ))}
      </section>

      <AuthorityStatement title={t.common.authorityTitle} body={t.common.authorityBody} />

      <section className="rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-brand-green">{t.common.processTitle}</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {t.common.processSteps.map((step) => (
            <li key={step} className="rounded-lg bg-off-white p-4 text-sm font-medium text-brand-text">
              {step}
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-brand-green">{t.common.whySaudiTitle}</h2>
        <ul className="mt-4 list-disc space-y-3 ps-6 text-sm leading-7 text-brand-text-muted sm:text-base">
          {t.common.whySaudiPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-brand-green">{t.common.testimonialsTitle}</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {t.common.testimonials.map((item) => (
            <article key={item.name} className="rounded-xl border border-brand-green/10 p-4">
              <p className="text-sm leading-7 text-brand-text-muted">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-3 text-sm font-semibold text-brand-green">{item.name}</p>
              <p className="text-xs text-brand-text-muted">{item.role}</p>
            </article>
          ))}
        </div>
      </section>

      <FAQAccordion title={t.common.faqTitle} items={t.common.faqItems} />

      <section className="rounded-2xl border border-brand-green/10 bg-white p-6 text-center shadow-sm">
        <h2 className="text-2xl font-semibold text-brand-green">{t.common.quickApplyTitle}</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-brand-text-muted">{t.common.quickApplyBody}</p>
        <Link
          href={`/${resolvedLocale}/apply`}
          className="mt-4 inline-flex rounded-md bg-brand-green px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-green/90"
        >
          {t.ctaApply}
        </Link>
      </section>
    </>
  );
}

