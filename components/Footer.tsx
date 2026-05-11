import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-white py-12 px-8">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-lg font-semibold text-[var(--color-primary)] mb-2" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
          Hartley &amp; Associates
        </p>
        <p className="text-xs text-[var(--color-text-muted)] mb-5">Solicitors · Manchester · SRA Regulated</p>
        <nav aria-label="Footer navigation" className="flex justify-center gap-8 text-sm text-[var(--color-text-muted)] mb-5">
          <Link href="/" className="hover:text-[var(--color-primary)]">Home</Link>
          <Link href="/services" className="hover:text-[var(--color-primary)]">Practice areas</Link>
          <Link href="/about" className="hover:text-[var(--color-primary)]">About</Link>
          <Link href="/contact" className="hover:text-[var(--color-primary)]">Contact</Link>
        </nav>
        <a href="tel:01610000003" className="text-sm font-semibold text-[var(--color-primary)] hover:underline">0161 000 0003</a>
        <p className="text-xs text-[var(--color-text-muted)] mt-4">© 2026 Hartley &amp; Associates. Demo site.</p>
      </div>
    </footer>
  );
}
