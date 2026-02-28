type FAQItem = {
  q: string;
  a: string;
};

type FaqProps = {
  title: string;
  items: FAQItem[];
};

export default function FAQAccordion({ title, items }: FaqProps) {
  return (
    <section aria-labelledby="faq-title" className="space-y-4">
      <h2 id="faq-title" className="text-2xl font-semibold text-brand-green">
        {title}
      </h2>
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.q} className="group rounded-xl border border-brand-green/15 bg-white p-4">
            <summary className="cursor-pointer list-none pe-8 text-sm font-semibold text-brand-green">
              {item.q}
              <span
                className="pointer-events-none absolute inline-block translate-x-2 text-brand-gold transition group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-7 text-brand-text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

