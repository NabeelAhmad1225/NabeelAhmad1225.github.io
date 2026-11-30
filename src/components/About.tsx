import { about } from "@/content/site";
import { Section } from "./ui";

export function About() {
  return (
    <Section id="about" label="About" title="Software for the places where it has to work.">
      <div className="grid gap-12 md:grid-cols-8">
        <div className="space-y-5 text-[1.06rem] leading-[1.75] text-ink-soft md:col-span-5" data-reveal>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="md:col-span-3" data-reveal>
          <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">What I work on</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {about.focus.map((f) => (
              <li key={f} className="py-3 text-[0.95rem] leading-snug text-ink">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
