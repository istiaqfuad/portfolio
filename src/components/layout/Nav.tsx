import { useState } from "react";
import { profile } from "../../data";
import { useScrolled } from "../../hooks/useScrolled";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#research", label: "Research" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-[1.1rem] transition-all duration-300 sm:px-10 ${
        scrolled || open ? "border-b border-line bg-ink/70 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <a
        href="#top"
        className="inline-flex items-center gap-[0.5rem] font-display text-[1.15rem] tracking-[-0.01em]"
        aria-label="Home"
        onClick={() => setOpen(false)}
      >
        {/* latent-space node glyph, on-theme and language-neutral */}
        <span className="text-[0.8em] text-teal">◉</span>
        <span>
          Fuad<span className="text-coral">.</span>
        </span>
      </a>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden items-center gap-5 lg:gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative font-mono text-[0.78rem] tracking-[0.05em] text-muted transition-colors hover:text-text after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-teal after:transition-[width] after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          className="rounded-full border border-line-strong px-4 py-2 font-mono text-[0.78rem] text-text transition-colors hover:border-teal hover:text-teal"
          href={`${import.meta.env.BASE_URL}${profile.resume}`}
          target="_blank"
          rel="noreferrer"
        >
          Résumé ↗
        </a>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong font-mono text-[1rem] text-text md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "×" : "≡"}
        </button>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full border-b border-line bg-ink/95 backdrop-blur-xl md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-t border-line px-6 py-3 font-mono text-[0.85rem] text-muted transition-colors first:border-t-0 hover:text-teal"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
