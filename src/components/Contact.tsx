"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { Section } from "./ui";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: select the address so the visitor can copy it manually.
      const el = document.getElementById("contact-email");
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
    }
  }

  const links = [
    { label: "LinkedIn", value: "nabeel-ahmad-engineer", href: site.linkedin, icon: Linkedin, external: true },
    { label: "GitHub", value: "NabeelAhmad1225", href: site.github, icon: Github, external: true },
  ];

  return (
    <Section
      id="contact"
      label="Contact"
      title="Get in touch."
      intro="For roles, projects, or questions about my work, email is the best way to reach me."
    >
      <div data-reveal>
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">Email</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <a
            id="contact-email"
            href={`mailto:${site.email}`}
            className="font-serif text-[1.3rem] [overflow-wrap:anywhere] text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent sm:text-[2.1rem]"
          >
            {site.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-card px-3 text-[0.84rem] text-ink transition-colors hover:border-ink/40"
          >
            {copied ? <Check aria-hidden className="size-3.5 text-accent" /> : <Copy aria-hidden className="size-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? "Email address copied to clipboard" : ""}
          </span>
        </div>
      </div>

      <ul data-reveal className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
        {links.map(({ label, value, href, icon: Icon }) => (
          <li key={label} className="bg-card">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-paper"
            >
              <span className="flex items-center gap-3">
                <Icon aria-hidden className="size-4.5 text-muted" />
                <span>
                  <span className="block text-[0.95rem] font-medium text-ink">{label}</span>
                  <span className="block text-[0.85rem] text-muted">{value}</span>
                </span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
        <li className="bg-card">
          <div className="flex h-full items-center gap-3 px-5 py-5">
            <MapPin aria-hidden className="size-4.5 text-muted" />
            <span>
              <span className="block text-[0.95rem] font-medium text-ink">Location</span>
              <span className="block text-[0.85rem] text-muted">{site.location}</span>
            </span>
          </div>
        </li>
        <li className="bg-card">
          <a
            href={site.resume}
            download="Nabeel_Ahmad_Resume.pdf"
            className="group flex h-full items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-paper"
          >
            <span className="flex items-center gap-3">
              <Download aria-hidden className="size-4.5 text-muted" />
              <span>
                <span className="block text-[0.95rem] font-medium text-ink">Resume</span>
                <span className="block text-[0.85rem] text-muted">PDF, 2 pages</span>
              </span>
            </span>
          </a>
        </li>
      </ul>
    </Section>
  );
}
