import Link from "next/link";

const areas = [
  { icon: "⚖", title: "Family law", desc: "Divorce, financial settlements, child arrangements, and domestic matters handled with sensitivity." },
  { icon: "🏠", title: "Residential property", desc: "Conveyancing for buyers, sellers, and remortgages across Greater Manchester." },
  { icon: "📜", title: "Wills & probate", desc: "Drafting wills, setting up lasting powers of attorney, and administering estates." },
  { icon: "💼", title: "Employment law", desc: "Settlement agreements, unfair dismissal, and employment tribunal representation." },
  { icon: "🏢", title: "Commercial property", desc: "Leases, acquisitions, and property transactions for businesses of all sizes." },
  { icon: "🤝", title: "Personal injury", desc: "No-win no-fee representation for accidents at work, road traffic, and public liability claims." },
];

export default function PracticeAreas() {
  return (
    <section className="py-24 px-8 bg-[var(--color-surface)]" aria-labelledby="areas-heading">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-3">Practice areas</p>
          <h2 id="areas-heading" className="text-3xl font-bold text-[var(--color-primary)]" style={{ fontFamily: "Georgia, serif" }}>
            How we can help
          </h2>
        </div>

        {/* Icon row list */}
        <div>
          {areas.map((a, i) => (
            <div key={a.title} className={`flex items-start gap-6 py-6 ${i < areas.length - 1 ? "border-b border-[var(--color-border)]" : ""}`}>
              <span className="text-2xl w-8 flex-shrink-0 mt-0.5" aria-hidden="true">{a.icon}</span>
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:gap-8">
                <h3 className="text-base font-semibold text-[var(--color-primary)] w-44 flex-shrink-0 mb-1 sm:mb-0">{a.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link href="/contact" className="inline-flex items-center justify-center px-7 py-3 text-sm font-semibold bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] transition-colors">
            Request a free consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
