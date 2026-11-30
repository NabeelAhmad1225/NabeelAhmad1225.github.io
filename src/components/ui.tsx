import type { ComponentPropsWithoutRef, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-accent ${className}`}>
      {children}
    </p>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-md border border-line bg-card px-2.5 py-1 text-[0.8rem] leading-5 text-ink-soft">
      {children}
    </li>
  );
}

export function TagList({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </ul>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost";

const buttonStyles: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-ink-soft border border-ink hover:border-ink-soft",
  secondary: "border border-line-strong bg-card text-ink hover:border-ink/40",
  ghost: "text-ink hover:text-accent px-1.5",
};

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentPropsWithoutRef<"a"> & { variant?: ButtonVariant }) {
  return (
    <a
      className={`group inline-flex h-11 items-center gap-2 rounded-lg px-4.5 text-[0.92rem] font-medium transition-colors ${buttonStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

export function Section({
  id,
  label,
  title,
  intro,
  stacked = false,
  children,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  stacked?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 border-t border-line">
      <Container
        className={`py-20 sm:py-28 ${stacked ? "" : "grid gap-10 lg:grid-cols-12 lg:gap-12"}`}
      >
        <header
          data-reveal
          className={stacked ? "mb-12 max-w-2xl" : "lg:col-span-4 lg:sticky lg:top-28 lg:self-start"}
        >
          <Eyebrow>{label}</Eyebrow>
          <h2
            id={`${id}-title`}
            className="mt-3 font-serif text-[2rem] leading-[1.15] tracking-tight text-ink sm:text-[2.5rem]"
          >
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-muted">{intro}</p>}
        </header>
        <div className={stacked ? "" : "lg:col-span-8"}>{children}</div>
      </Container>
    </section>
  );
}
