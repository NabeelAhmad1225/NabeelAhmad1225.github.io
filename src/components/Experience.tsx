import { experience, type Role } from "@/content/site";
import { Section, TagList } from "./ui";

function RoleHeading({ role, large }: { role: Role; large?: boolean }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <div>
        <h3
          className={`font-serif tracking-tight text-ink ${large ? "text-[1.65rem] leading-tight" : "text-[1.2rem]"}`}
        >
          {role.company}
        </h3>
        <p className="mt-1 text-[0.95rem] text-ink-soft">
          {role.title}
          {role.location && <span className="text-muted"> · {role.location}</span>}
        </p>
      </div>
      <p className="shrink-0 font-mono text-[0.78rem] text-muted sm:text-right">{role.dates}</p>
    </div>
  );
}

function FeaturedRole({ role }: { role: Role }) {
  return (
    <article data-reveal className="rounded-2xl border border-line bg-card p-6 sm:p-8">
      <RoleHeading role={role} large />
      {role.summary && <p className="mt-5 text-[1.02rem] leading-relaxed text-ink-soft">{role.summary}</p>}

      {role.metrics && (
        <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          {role.metrics.map((m) => (
            <div key={m.label} className="bg-paper px-4 py-4">
              <dt className="sr-only">{m.label}</dt>
              <dd>
                <span className="block font-serif text-[1.9rem] leading-none text-accent">{m.value}</span>
                <span className="mt-2 block text-[0.82rem] leading-snug text-muted">{m.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      )}

      {role.highlights && (
        <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {role.highlights.map((h) => (
            <div key={h.label} className="border-l-2 border-accent/25 pl-4">
              <dt className="text-[0.9rem] font-semibold text-ink">{h.label}</dt>
              <dd className="mt-1 text-[0.93rem] leading-relaxed text-ink-soft">{h.text}</dd>
            </div>
          ))}
        </dl>
      )}

      {role.bullets && (
        <ul className="mt-7 space-y-2.5">
          {role.bullets.map((b) => (
            <li key={b} className="relative pl-5 text-[0.95rem] leading-relaxed text-ink-soft">
              <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-accent" />
              {b}
            </li>
          ))}
        </ul>
      )}

      {role.stack && (
        <div className="mt-7 border-t border-line pt-5">
          <TagList items={role.stack} label={`Technologies used at ${role.company}`} />
        </div>
      )}
    </article>
  );
}

function EarlierRole({ role }: { role: Role }) {
  return (
    <article data-reveal className="py-6 first:pt-0">
      <RoleHeading role={role} />
      {role.bullets && (
        <ul className="mt-3 space-y-1.5">
          {role.bullets.map((b) => (
            <li key={b} className="relative pl-5 text-[0.93rem] leading-relaxed text-ink-soft">
              <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-line-strong" />
              {b}
            </li>
          ))}
        </ul>
      )}
      {role.stack && (
        <div className="mt-4">
          <TagList items={role.stack} label={`Technologies used at ${role.company}`} />
        </div>
      )}
    </article>
  );
}

export function Experience() {
  const featured = experience.filter((r) => r.featured);
  const earlier = experience.filter((r) => !r.featured);

  return (
    <Section
      id="experience"
      label="Experience"
      title="Four years of production work."
      intro="From React Native features as an intern to offline-first desktop software running in live venues."
    >
      <div className="space-y-6">
        {featured.map((role) => (
          <FeaturedRole key={role.company} role={role} />
        ))}
      </div>

      <div className="mt-14">
        <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">Earlier</h3>
        <div className="mt-5 divide-y divide-line border-t border-line pt-6">
          {earlier.map((role) => (
            <EarlierRole key={role.company} role={role} />
          ))}
        </div>
      </div>
    </Section>
  );
}
