"use client";
import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        <Link href="/" aria-label="Hartley & Associates — home" className="text-lg font-semibold text-[var(--color-primary)]" style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: "italic" }}>
          Hartley &amp; Associates
        </Link>
        <nav aria-label="Main navigation" className="hidden md:flex gap-8 text-sm font-medium text-[var(--color-text-muted)]">
          <Link href="/" className="hover:text-[var(--color-primary)]">Home</Link>
          <Link href="/services" className="hover:text-[var(--color-primary)]">Practice areas</Link>
          <Link href="/about" className="hover:text-[var(--color-primary)]">About</Link>
          <Link href="/contact" className="hover:text-[var(--color-primary)]">Contact</Link>
        </nav>
        <Link href="/contact" className="hidden md:inline-flex items-center px-5 py-2 text-sm font-semibold border border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:text-white transition-colors">
          Request consultation
        </Link>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden p-2">
          <span className="block w-5 h-0.5 bg-current mb-1" />
          <span className="block w-5 h-0.5 bg-current mb-1" />
          <span className="block w-5 h-0.5 bg-current" />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-[var(--color-border)] bg-white px-8 py-4 flex flex-col gap-4 text-sm font-medium">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/services" onClick={() => setOpen(false)}>Practice areas</Link>
          <Link href="/about" onClick={() => setOpen(false)}>About</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </div>
      )}
    </header>
  );
}
