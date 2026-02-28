# Three Crowns Medical Recruitment Website

Bilingual (Arabic + English) mobile-first recruitment website for **Three Crowns Medical (شركة التيجان الثلاثة الطبية)** built with Next.js App Router, TypeScript, and Tailwind CSS.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS (v4)
- Route-based i18n: `/en` and `/ar`
- SMTP email submission API via Nodemailer

## Features

- Bilingual UI and content with RTL support for Arabic
- Pages:
  - `/en` and `/ar` (Home)
  - `/:locale/about`
  - `/:locale/positions`
  - `/:locale/apply`
  - `/:locale/legal`
  - `/:locale/contact`
- Sticky mobile-first header with simple navigation menu
- Trust sections: authority/legal statement, process steps, FAQs, testimonials, why Saudi section
- Apply form with:
  - Required CV upload (`PDF/DOC/DOCX`, max 5MB)
  - Validation (email, phone, required fields, specialist-specific specialty requirement)
  - Consent checkbox
  - Success state with next steps and WhatsApp shortcut
- Backend API route: `POST /api/apply` sends application + CV via SMTP email
- SEO:
  - Localized metadata
  - OpenGraph + Twitter metadata
  - `sitemap.xml`
  - `robots.txt`

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create env file:

```bash
cp .env.example .env.local
```

3. Update `.env.local` values.

4. Run dev server:

```bash
npm run dev
```

5. Open `http://localhost:3000` (auto-redirects to `/en`).

## Required Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site base URL (for SEO and sitemap) |
| `SMTP_HOST` | SMTP host |
| `SMTP_PORT` | SMTP port |
| `SMTP_SECURE` | `true` or `false` |
| `SMTP_USER` | SMTP username |
| `SMTP_PASS` | SMTP password |
| `SMTP_FROM` | Sender address for outgoing application emails |
| `APPLICATION_RECEIVER_EMAIL` | Inbox that receives submitted applications |

## Change WhatsApp / Social Links / Contact Details

Edit [contact.ts](/c:/bussiness/saied/website/src/config/contact.ts):

- `whatsappNumber`
- `instagramUrl`
- `facebookUrl`
- `email`
- `phone`

## Submission Flow

- User submits form on `/:locale/apply`
- Data + CV sent as multipart form data to `POST /api/apply`
- Server validates fields and file constraints
- Server sends formatted email with attached CV using SMTP
- Client shows success state on completion

## Deployment (Vercel)

1. Push repository to Git provider.
2. Import project into Vercel.
3. Add all env vars from `.env.example` in Vercel Project Settings.
4. Set `NEXT_PUBLIC_SITE_URL` to production domain.
5. Deploy.

## Quality Checks

```bash
npm run lint
npm run build
```
