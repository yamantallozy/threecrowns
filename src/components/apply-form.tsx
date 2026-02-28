"use client";

import { useMemo, useState } from "react";
import { whatsappLink } from "@/config/contact";
import SocialPillLinks from "@/components/social-pill-links";

type ApplyFormContent = {
  heading: string;
  intro: string;
  form: {
    fullName: string;
    email: string;
    phone: string;
    nationality: string;
    currentLocation: string;
    role: string;
    specialty: string;
    yearsExperience: string;
    englishProficiency: string;
    preferredLocation: string;
    message: string;
    cvUpload: string;
    consent: string;
    submit: string;
  };
  successTitle: string;
  successBody: string;
  nextSteps: string[];
  roleOptions: { specialistDoctor: string; nurse: string; other: string };
  englishOptions: { basic: string; intermediate: string; advanced: string; fluent: string };
  saudiLocations: { riyadh: string; jeddah: string; dammam: string; any: string };
  ctaWhatsApp: string;
  ctaInstagram: string;
  ctaFacebook: string;
};

type ApplyFormProps = {
  content: ApplyFormContent;
  locale: "en" | "ar";
};

const phoneRegex = /^\+?[1-9]\d{6,14}$/;
const maxCvSize = 5 * 1024 * 1024;

export default function ApplyForm({ content, locale }: ApplyFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<string>("");
  const [role, setRole] = useState("Specialist Doctor");

  const isDoctor = useMemo(() => role === "Specialist Doctor", [role]);

  async function handleSubmit(formData: FormData) {
    setErrorMessage(null);

    const phone = String(formData.get("phone") ?? "").trim();
    const cv = formData.get("cv");

    if (!phoneRegex.test(phone)) {
      setErrorMessage(locale === "ar" ? "يرجى إدخال رقم هاتف صحيح بصيغة دولية." : "Please enter a valid phone number in international format.");
      return;
    }

    if (!(cv instanceof File)) {
      setErrorMessage(locale === "ar" ? "يرجى رفع السيرة الذاتية." : "Please upload your CV.");
      return;
    }

    if (cv.size > maxCvSize) {
      setErrorMessage(locale === "ar" ? "حجم الملف يتجاوز الحد المسموح (5MB)." : "File size exceeds the 5MB limit.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(
      locale === "ar"
        ? "النسخة المستضافة على GitHub Pages لا تدعم رفع الملفات حالياً. يرجى التقديم عبر واتساب."
        : "The GitHub Pages version does not support file upload submission yet. Please apply via WhatsApp.",
    );
    setIsSubmitting(false);
  }

  if (isSuccess) {
    return (
      <section className="space-y-4 rounded-2xl border border-brand-green/20 bg-white p-6 shadow-sm" aria-live="polite">
        <h2 className="text-xl font-semibold text-brand-green">{content.successTitle}</h2>
        <p className="text-sm text-brand-text-muted">{content.successBody}</p>
        <ul className="list-disc space-y-2 ps-6 text-sm text-brand-text-muted">
          {content.nextSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
        <a
          className="inline-flex rounded-md bg-brand-gold px-4 py-2 text-sm font-semibold text-brand-green"
          href={whatsappLink(locale === "ar" ? "مرحبا، قمت بإرسال طلب التوظيف عبر الموقع." : "Hello, I have submitted my application via the website.")}
          target="_blank"
          rel="noreferrer"
        >
          {content.ctaWhatsApp}
        </a>
      </section>
    );
  }

  return (
    <section className="space-y-4 rounded-2xl border border-brand-green/20 bg-white p-6 shadow-sm">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-brand-green">{content.heading}</h1>
        <p className="text-sm leading-7 text-brand-text-muted">{content.intro}</p>
      </div>

      <form
        action={handleSubmit}
        className="grid gap-4"
        aria-label={locale === "ar" ? "نموذج التقديم" : "Application form"}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-brand-green">
            {content.form.fullName} *
            <input name="fullName" required className="input" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-brand-green">
            {content.form.email} *
            <input type="email" name="email" required className="input" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-brand-green">
            {content.form.phone} *
            <input name="phone" required placeholder="+9665XXXXXXXX" className="input" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-brand-green">
            {content.form.nationality}
            <input name="nationality" className="input" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-brand-green">
            {content.form.currentLocation}
            <input name="currentLocation" className="input" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-brand-green">
            {content.form.role} *
            <select
              name="role"
              required
              className="input"
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              <option value="Specialist Doctor">{content.roleOptions.specialistDoctor}</option>
              <option value="Nurse">{content.roleOptions.nurse}</option>
              <option value="Other">{content.roleOptions.other}</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium text-brand-green">
            {content.form.specialty} {isDoctor ? "*" : ""}
            <input name="specialty" required={isDoctor} className="input" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-brand-green">
            {content.form.yearsExperience} *
            <input type="number" min={0} name="yearsExperience" required className="input" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-brand-green">
            {content.form.englishProficiency} *
            <select name="englishProficiency" required className="input">
              <option value="Basic">{content.englishOptions.basic}</option>
              <option value="Intermediate">{content.englishOptions.intermediate}</option>
              <option value="Advanced">{content.englishOptions.advanced}</option>
              <option value="Fluent">{content.englishOptions.fluent}</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium text-brand-green">
            {content.form.preferredLocation}
            <select name="preferredLocation" className="input">
              <option value="">-</option>
              <option value="Riyadh">{content.saudiLocations.riyadh}</option>
              <option value="Jeddah">{content.saudiLocations.jeddah}</option>
              <option value="Dammam">{content.saudiLocations.dammam}</option>
              <option value="Any">{content.saudiLocations.any}</option>
            </select>
          </label>
        </div>

        <label className="grid gap-2 text-sm font-medium text-brand-green">
          {content.form.message}
          <textarea name="message" rows={4} className="input" />
        </label>

        <label className="grid gap-2 text-sm font-medium text-brand-green">
          {content.form.cvUpload} *
          <input
            name="cv"
            type="file"
            required
            accept=".pdf,.doc,.docx"
            className="input file:me-3 file:rounded-md file:border-0 file:bg-brand-green file:px-3 file:py-2 file:text-sm file:font-medium file:text-white"
            onChange={(event) => {
              const file = event.target.files?.[0];
              setSelectedFile(file?.name ?? "");
            }}
          />
          {selectedFile ? <span className="text-xs text-brand-text-muted">{selectedFile}</span> : null}
        </label>

        <label className="flex items-start gap-3 rounded-lg border border-brand-green/15 p-3 text-sm text-brand-text-muted">
          <input type="checkbox" name="consent" value="true" required className="mt-1 h-4 w-4" />
          <span>{content.form.consent}</span>
        </label>

        {errorMessage ? <p className="text-sm text-red-700">{errorMessage}</p> : null}

        <div className="space-y-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-brand-green px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-green/90 disabled:opacity-60"
          >
            {isSubmitting
              ? locale === "ar"
                ? "جارٍ الإرسال..."
                : "Submitting..."
              : content.form.submit}
          </button>
          <SocialPillLinks
            locale={locale}
            labels={{
              whatsapp: content.ctaWhatsApp,
              instagram: content.ctaInstagram,
              facebook: content.ctaFacebook,
            }}
          />
        </div>
      </form>
    </section>
  );
}
