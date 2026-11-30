import { education } from "@/content/site";
import { Section } from "./ui";

export function Education() {
  return (
    <Section id="education" label="Education" title="Where I studied.">
      <article
        data-reveal
        className="flex flex-col gap-2 rounded-2xl border border-line bg-card p-6 sm:flex-row sm:items-baseline sm:justify-between sm:p-8"
      >
        <div>
          <h3 className="font-serif text-[1.4rem] tracking-tight text-ink">{education.school}</h3>
          <p className="mt-1 text-[0.98rem] text-ink-soft">{education.degree}</p>
        </div>
        <div className="sm:text-right">
          <p className="font-mono text-[0.78rem] text-muted">{education.dates}</p>
          <p className="mt-1 text-[0.9rem] text-muted">{education.location}</p>
        </div>
      </article>
    </Section>
  );
}
