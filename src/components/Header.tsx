"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 bg-paper transition-[border-color,box-shadow] duration-200 ${
        scrolled || open ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-serif text-[1.15rem] font-semibold tracking-tight text-ink">
          {site.name}
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`rounded-md px-3 py-2 text-[0.9rem] transition-colors ${
                    active === item.id ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.resume}
            download="Nabeel_Ahmad_Resume.pdf"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-card px-3.5 text-[0.86rem] font-medium text-ink transition-colors hover:border-ink/40 sm:inline-flex"
          >
            <Download aria-hidden className="size-3.5" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-lg text-ink hover:bg-line/60 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-paper md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md py-3 text-[1.05rem] text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2 pb-1">
              <a
                href={site.resume}
                download="Nabeel_Ahmad_Resume.pdf"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-ink px-4 text-[0.95rem] font-medium text-white"
              >
                <Download aria-hidden className="size-4" />
                Download resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
