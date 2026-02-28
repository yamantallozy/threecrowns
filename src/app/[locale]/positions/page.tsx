import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type PositionsPageProps = {
  params: Promise<{ locale: string }>;
};

const specialties = [
  "Cardiology",
  "Anesthesiology",
  "Emergency Medicine",
  "Internal Medicine",
  "Radiology",
  "Pediatrics",
  "Orthopedics",
  "Critical Care",
];

export async function generateMetadata({ params }: PositionsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const t = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/positions",
    title: `${t.pages.positions.title} | Three Crowns Medical`,
    description: t.pages.positions.description,
  });
}

export default async function PositionsPage({ params }: PositionsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return null;
  }

  const resolvedLocale: Locale = locale;
  const t = getDictionary(resolvedLocale);

  return (
    <section className="space-y-6 rounded-2xl border border-brand-green/10 bg-white p-6 shadow-sm">
      <div>
        <h1 className="text-3xl font-semibold text-brand-green">{t.pages.positions.heading}</h1>
        <p className="mt-3 text-sm leading-7 text-brand-text-muted">{t.pages.positions.intro}</p>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-brand-green">{t.pages.positions.listTitle}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((specialty) => (
            <article key={specialty} className="rounded-lg border border-brand-green/10 bg-off-white p-4 text-sm font-medium text-brand-text">
              {specialty}
            </article>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-brand-gold/40 bg-brand-gold/10 p-4">
        <p className="text-sm text-brand-text">{t.pages.positions.submitCv}</p>
        <Link
          href={`/${resolvedLocale}/apply`}
          className="mt-3 inline-flex rounded-md bg-brand-green px-4 py-2 text-sm font-semibold text-white"
        >
          {t.ctaApply}
        </Link>
      </div>
    </section>
  );
}
