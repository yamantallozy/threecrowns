import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

type HeroBannerProps = {
  locale: Locale;
  title: string;
  subtitle: string;
  body: string;
  targetNote: string;
  applyLabel: string;
  positionsLabel: string;
};

export default function HeroBanner({
  locale,
  title,
  subtitle,
  body,
  targetNote,
  applyLabel,
  positionsLabel,
}: HeroBannerProps) {
  const isArabic = locale === "ar";
  const imageSrc = isArabic ? "/banners/hero-ar.svg" : "/banners/hero-en.svg";
  const imageAlt = isArabic
    ? "بانر توظيف الأطباء في السعودية من شركة التيجان الثلاثة الطبية"
    : "Medical recruitment banner for specialist doctors in Saudi Arabia by Three Crowns Medical";

  return (
    <section className="overflow-hidden rounded-2xl border border-brand-green/10 bg-white shadow-sm">
      <div className="grid items-stretch gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4 p-6 sm:p-8">
          <p className="inline-flex rounded-full border border-brand-gold/40 bg-brand-gold/10 px-3 py-1 text-xs font-semibold text-brand-green">
            {isArabic ? "الأولوية: أطباء اختصاصيون" : "Priority: Specialist Doctors"}
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-brand-green sm:text-4xl">{title}</h1>
          <p className="text-lg font-medium text-brand-text">{subtitle}</p>
          <p className="max-w-3xl text-sm leading-8 text-brand-text-muted sm:text-base">{body}</p>
          <p className="text-sm font-semibold text-brand-green">*{targetNote}*</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/apply`}
              className="rounded-md bg-brand-green px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-green/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              {applyLabel}
            </Link>
            <Link
              href={`/${locale}/positions`}
              className="rounded-md border border-brand-green/30 px-5 py-3 text-sm font-semibold text-brand-green transition hover:bg-brand-green/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              {positionsLabel}
            </Link>
          </div>
        </div>
        <div className="relative min-h-[300px] border-t border-brand-green/10 bg-off-white lg:min-h-[520px] lg:border-s lg:border-t-0">
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-brand-green/10 to-transparent lg:bg-gradient-to-l" />
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 520px"
          />
        </div>
      </div>
    </section>
  );
}
