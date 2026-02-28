import { contactConfig, whatsappLink } from "@/config/contact";
import type { Locale } from "@/lib/i18n";
import type { ReactNode } from "react";

type SocialPillLinksProps = {
  locale: Locale;
  labels: {
    whatsapp: string;
    instagram: string;
    facebook: string;
  };
  variant?: "default" | "compact";
  className?: string;
};

type SocialLink = {
  key: "whatsapp" | "instagram" | "facebook";
  label: string;
  href: string;
  icon: ReactNode;
  tone: string;
  ariaLabel: string;
};

const iconBaseClass = "h-4 w-4 shrink-0";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconBaseClass} fill="currentColor">
      <path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.8.2-.2.3-.9 1-1.1 1.1-.2.1-.4.1-.7 0-.3-.2-1.2-.4-2.3-1.5-.8-.7-1.4-1.7-1.6-2-.2-.3 0-.5.1-.7.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.5.1-.8.4-.3.3-1 1-.9 2.4 0 1.4 1 2.8 1.1 3 .1.2 2 3 4.9 4.1.7.3 1.2.4 1.7.5.7.1 1.4.1 1.9.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4Z" />
      <path d="M20.5 3.5A11.7 11.7 0 0 0 2.9 18.8L2 22l3.3-.9A11.7 11.7 0 1 0 20.5 3.5Zm-8.8 18.9c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-2 .5.5-1.9-.3-.4a10.2 10.2 0 1 1 7.5 3.4Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconBaseClass} fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconBaseClass} fill="currentColor">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.4V10H7.5V13h2.6v8h3.4Z" />
    </svg>
  );
}

export default function SocialPillLinks({
  locale,
  labels,
  variant = "default",
  className = "",
}: SocialPillLinksProps) {
  const list: SocialLink[] = [
    {
      key: "whatsapp",
      label: labels.whatsapp,
      href: whatsappLink(locale === "ar" ? "مرحبا، أود الاستفسار عن فرص التوظيف." : "Hello, I would like to ask about recruitment opportunities."),
      icon: <WhatsAppIcon />,
      tone: "border-emerald-600/30 text-emerald-700 hover:bg-emerald-50",
      ariaLabel: locale === "ar" ? "التواصل عبر واتساب" : "Contact via WhatsApp",
    },
    {
      key: "instagram",
      label: labels.instagram,
      href: contactConfig.instagramUrl,
      icon: <InstagramIcon />,
      tone: "border-pink-500/30 text-pink-700 hover:bg-pink-50",
      ariaLabel: locale === "ar" ? "زيارة إنستغرام" : "Visit Instagram profile",
    },
    {
      key: "facebook",
      label: labels.facebook,
      href: contactConfig.facebookUrl,
      icon: <FacebookIcon />,
      tone: "border-blue-600/30 text-blue-700 hover:bg-blue-50",
      ariaLabel: locale === "ar" ? "زيارة فيسبوك" : "Visit Facebook page",
    },
  ];

  const base = variant === "compact" ? "h-11 px-3 text-xs" : "h-11 px-4 text-sm";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {list.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={item.ariaLabel}
          className={`inline-flex min-w-[44px] items-center gap-2 rounded-full border bg-white font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${base} ${item.tone}`}
        >
          {item.icon}
          <span>{item.label}</span>
        </a>
      ))}
    </div>
  );
}
