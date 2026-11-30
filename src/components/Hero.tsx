import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { glance, site } from "@/content/site";
import { ButtonLink, Container } from "./ui";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="scroll-mt-16">
      <Container className="pt-14 pb-20 sm:pt-24 sm:pb-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8" data-reveal>
            <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">
              {site.role} · {site.location}
            </p>
            <h1 className="mt-5 font-serif text-[3.25rem] leading-[1.02] font-semibold tracking-[-0.02em] text-ink sm:text-7xl lg:text-[5.25rem]">
              {site.name}
            </h1>
            <p className="mt-7 max-w-2xl font-serif text-[1.45rem] leading-[1.35] text-ink-soft sm:text-[1.75rem]">
              Software engineer building scalable web applications, desktop software, and reliable
              offline-first systems.
            </p>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-muted">
              I work across frontend, backend, and application architecture to build practical software
              that solves real business problems.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects">
                View my work
                <ArrowDown aria-hidden className="size-4 transition-transform group-hover:translate-y-0.5" />
              </ButtonLink>
              <ButtonLink href={site.resume} download="Nabeel_Ahmad_Resume.pdf" variant="secondary">
                <Download aria-hidden className="size-4" />
                Download resume
              </ButtonLink>
              <ButtonLink href="#contact" variant="ghost">
                <Mail aria-hidden className="size-4" />
                Contact me
              </ButtonLink>
            </div>

            <ul className="mt-8 flex items-center gap-5 text-[0.9rem]" aria-label="Profiles">
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
                >
                  <Github aria-hidden className="size-4" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
                >
                  <Linkedin aria-hidden className="size-4" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <aside className="lg:col-span-4" data-reveal aria-label="At a glance">
            <dl className="divide-y divide-line rounded-xl border border-line bg-card">
              {glance.map((item) => (
                <div key={item.label} className="px-5 py-4">
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-[0.95rem] leading-snug text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div
          data-reveal
          className="mt-16 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-baseline sm:gap-8"
        >
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">Experience at</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 font-serif text-[1.1rem] text-ink-soft">
            <li>Pocket Systems</li>
            <li>Savari</li>
            <li>Devex IT Enterprises</li>
            <li>Devstax</li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
