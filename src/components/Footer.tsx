import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-4 py-10 text-[0.88rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-ink">{site.name} © 2026</p>
          <p className="mt-1">
            {site.role} | {site.location}
          </p>
        </div>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
          Back to top
          <ArrowUp aria-hidden className="size-3.5" />
        </a>
      </Container>
    </footer>
  );
}
