const testimonials = [
  { quote: "Hartley & Associates handled our divorce settlement with real care and clarity. At what was a very difficult time, they made the legal process straightforward and stress-free. I'm extremely grateful.", attr: "S.M. · Family law client", bg: "bg-white" },
  { quote: "Used Hartley for a commercial lease on our new premises and a subsequent dispute with our landlord. Both were handled efficiently and the outcome was better than we'd hoped.", attr: "J.R. · Business client", bg: "bg-[var(--color-surface)]" },
  { quote: "The probate process after losing my father was daunting, but the team walked us through every stage with patience and expertise. Everything was concluded within three months.", attr: "C.L. · Probate client", bg: "bg-white" },
];

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading">
      <div className="max-w-5xl mx-auto px-8 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-3">Client feedback</p>
        <h2 id="testimonials-heading" className="text-3xl font-bold text-[var(--color-primary)] mb-12" style={{ fontFamily: "Georgia, serif" }}>
          What clients say
        </h2>
      </div>
      {testimonials.map((t) => (
        <figure key={t.attr} className={`${t.bg} border-t border-[var(--color-border)]`}>
          <div className="max-w-5xl mx-auto px-8 py-14 flex flex-col md:flex-row md:items-center md:gap-16">
            <div className="text-5xl text-[var(--color-secondary)] font-serif mb-4 md:mb-0 leading-none flex-shrink-0" aria-hidden="true">&ldquo;</div>
            <div>
              <blockquote className="text-lg text-[var(--color-text)] leading-relaxed mb-4">{t.quote}</blockquote>
              <figcaption className="text-sm font-semibold text-[var(--color-text-muted)]">{t.attr}</figcaption>
            </div>
          </div>
        </figure>
      ))}
    </section>
  );
}
