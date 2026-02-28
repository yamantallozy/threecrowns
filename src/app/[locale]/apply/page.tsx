import ApplyForm from "@/components/apply-form";
import { buildPageMetadata } from "@/lib/metadata";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type ApplyPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: ApplyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const t = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/apply",
    title: `${t.pages.apply.title} | Three Crowns Medical`,
    description: t.pages.apply.description,
  });
}

export default async function ApplyPage({ params }: ApplyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return null;
  }

  const resolvedLocale: Locale = locale;
  const t = getDictionary(resolvedLocale);

  return (
    <ApplyForm
      locale={resolvedLocale}
      content={{
        heading: t.pages.apply.heading,
        intro: t.pages.apply.intro,
        form: t.pages.apply.form,
        successTitle: t.pages.apply.successTitle,
        successBody: t.pages.apply.successBody,
        nextSteps: t.pages.apply.nextSteps,
        roleOptions: t.pages.apply.roleOptions,
        englishOptions: t.pages.apply.englishOptions,
        saudiLocations: t.pages.apply.saudiLocations,
        ctaWhatsApp: t.ctaWhatsApp,
        ctaInstagram: t.ctaInstagram,
        ctaFacebook: t.ctaFacebook,
      }}
    />
  );
}
