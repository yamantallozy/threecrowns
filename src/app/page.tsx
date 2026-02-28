import Link from "next/link";

export default function IndexPage() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-semibold text-brand-green">Three Crowns Medical</h1>
      <p className="text-sm text-brand-text-muted">Choose your language to continue.</p>
      <div className="flex gap-3">
        <Link className="rounded-md bg-brand-green px-4 py-2 text-sm font-semibold text-white" href="/en/">
          English
        </Link>
        <Link className="rounded-md bg-brand-gold px-4 py-2 text-sm font-semibold text-brand-green" href="/ar/">
          العربية
        </Link>
      </div>
    </main>
  );
}
