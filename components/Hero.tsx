import Link from "next/link";

export default function Hero() {
  return (
    <section aria-label="Introduction">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">
        {/* Left — text */}
        <div className="px-8 md:px-16 py-20 flex flex-col justify-center bg-white">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-6">
            Solicitors · Manchester · Est. 1999
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] leading-tight mb-6" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            Trusted legal advice,<br />clearly delivered.
          </h1>
          <p className="text-[var(--color-text-muted)] text-lg leading-relaxed mb-10 max-w-md">
            Personal, approachable solicitors handling complex matters with clarity and care. Over 25 years serving Manchester families and businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="inline-flex items-center justify-center px-7 py-3 text-sm font-semibold bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] transition-colors">
              Request a consultation
            </Link>
            <a href="tel:01610000003" className="inline-flex items-center justify-center px-7 py-3 text-sm font-semibold border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors">
              0161 000 0003
            </a>
          </div>
        </div>

        {/* Right — dark stats panel */}
        <div className="bg-[var(--color-primary)] px-8 md:px-16 py-20 flex flex-col justify-center text-white">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-10">
            Why clients choose us
          </p>
          <div className="space-y-10">
            {[
              { value: "25+", label: "Years established" },
              { value: "6", label: "Areas of practice" },
              { value: "SRA", label: "Regulated & Lexcel accredited" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-6 border-b border-white/10 pb-10 last:border-0 last:pb-0">
                <p className="text-5xl md:text-6xl font-bold text-white/90 w-28 flex-shrink-0" style={{ fontFamily: "Georgia, serif" }}>{s.value}</p>
                <p className="text-white/60 text-sm leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
