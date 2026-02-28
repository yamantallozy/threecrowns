import type { Metadata } from "next";
import { localeAlternates, type Locale } from "@/lib/i18n";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadataBase = new URL(SITE_URL);

type PageMetaInput = {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
};

export function buildPageMetadata({ locale, path = "", title, description }: PageMetaInput): Metadata {
  const imagePath = "/og-image.svg";

  return {
    metadataBase,
    title,
    description,
    alternates: localeAlternates(path),
    openGraph: {
      title,
      description,
      url: `/${locale}${path}`,
      siteName: "Three Crowns Medical",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
      images: [{ url: imagePath, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imagePath],
    },
  };
}

