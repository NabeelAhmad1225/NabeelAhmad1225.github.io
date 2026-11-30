import { skills } from "@/content/site";
import { Section, TagList } from "./ui";

export function Skills() {
  return (
    <Section
      id="skills"
      label="Skills"
      title="What I work with."
      intro="Grouped by where they fit. No ratings, just what I've shipped production work with."
    >
      <dl className="divide-y divide-line border-y border-line" data-reveal>
        {skills.map((group) => (
          <div key={group.category} className="grid gap-3 py-5 sm:grid-cols-4 sm:gap-6">
            <dt className="pt-1 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
              {group.category}
            </dt>
            <dd className="sm:col-span-3">
              <TagList items={group.items} label={group.category} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
