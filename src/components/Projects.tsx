import { ArrowUpRight, Lock } from "lucide-react";
import { projects, type Project } from "@/content/site";
import { Section, TagList } from "./ui";

function ProjectLink({ project }: { project: Project }) {
  if (project.link) {
    return (
      <a
        href={project.link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-accent hover:text-accent-hover"
      >
        {project.link.label}
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  if (project.note) {
    return (
      <p className="inline-flex items-center gap-1.5 text-[0.85rem] text-muted">
        <Lock aria-hidden className="size-3.5" />
        {project.note}
      </p>
    );
  }
  return null;
}

function ProjectBody({ project, index }: { project: Project; index: number }) {
  return (
    <>
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
        <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
        <span className="mx-2 text-line-strong">/</span>
        {project.context}
      </p>
      <h3 className="mt-3 font-serif text-[1.75rem] leading-tight tracking-tight text-ink sm:text-[2rem]">
        {project.name}
      </h3>
      <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-soft">{project.summary}</p>

      <p className="mt-6 text-[0.88rem] text-muted">
        <span className="font-semibold text-ink">My role: </span>
        {project.role}
      </p>
      <ul className="mt-3 space-y-2">
        {project.contributions.map((c) => (
          <li key={c} className="relative pl-5 text-[0.94rem] leading-relaxed text-ink-soft">
            <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-accent" />
            {c}
          </li>
        ))}
      </ul>
    </>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  return (
    <article
      data-reveal
      className="grid gap-8 rounded-2xl border border-line bg-card p-6 transition-colors hover:border-line-strong sm:p-10 lg:grid-cols-12 lg:gap-12"
    >
      <div className="lg:col-span-7">
        <ProjectBody project={project} index={index} />
        <div className="mt-7">
          <TagList items={project.stack} label={`${project.name} technologies`} />
        </div>
        <div className="mt-6">
          <ProjectLink project={project} />
        </div>
      </div>

      {project.facts && (
        <dl className="self-start divide-y divide-line rounded-xl border border-line bg-paper lg:col-span-5">
          {project.facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 px-5 py-4">
              <dt className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">{f.label}</dt>
              <dd className="text-right text-[0.95rem] text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}

function CompactProject({ project, index }: { project: Project; index: number }) {
  return (
    <article
      data-reveal
      className="flex flex-col rounded-2xl border border-line bg-card p-6 transition-colors hover:border-line-strong sm:p-8"
    >
      <ProjectBody project={project} index={index} />
      <div className="mt-auto pt-7">
        <TagList items={project.stack} label={`${project.name} technologies`} />
        {(project.link || project.note) && (
          <div className="mt-5">
            <ProjectLink project={project} />
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      label="Selected work"
      title="Products I've helped build."
      intro="Real products used by venues, transport operators, learners, and trainers. Company products are described at a high level only."
      stacked
    >
      <div className="space-y-6">
        {featured.map((p, i) => (
          <FeaturedProject key={p.name} project={p} index={i} />
        ))}
        <div className="grid gap-6 md:grid-cols-2">
          {others.map((p, i) => (
            <CompactProject key={p.name} project={p} index={featured.length + i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
