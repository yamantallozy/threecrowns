type AuthorityStatementProps = {
  title: string;
  body: string;
};

export default function AuthorityStatement({ title, body }: AuthorityStatementProps) {
  return (
    <section
      className="rounded-2xl border border-brand-gold/40 bg-brand-green px-5 py-6 text-white sm:px-7"
      aria-label="Authority and compliance statement"
    >
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-7 text-white/90">{body}</p>
    </section>
  );
}
