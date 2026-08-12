import type { ComponentType } from "react";
import {
  Table,
  Presentation,
  BookOpen,
  Code,
  Database,
  Layout,
  Server,
  Terminal,
  ExternalLink,
} from "lucide-react";
import { SectionHeading, FadeIn } from "@/components/motion";
import { tools } from "@/data/misc";

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  table: Table,
  presentation: Presentation,
  "book-open": BookOpen,
  code: Code,
  database: Database,
  layout: Layout,
  server: Server,
  github: ExternalLink,
  terminal: Terminal,
};

export function Tools() {
  return (
    <section className="section-padding border-t border-border bg-card">
      <div className="container-narrow">
        <SectionHeading
          title="Tools"
          subtitle="What I use to research, analyze, and build."
        />
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-5 md:grid-cols-9">
          {tools.map((tool, i) => {
            const Icon = iconMap[tool.icon] || Code;
            return (
              <FadeIn key={tool.name} delay={i * 0.05}>
                <div className="flex flex-col items-center gap-2 rounded-lg border border-border bg-background p-4 transition-colors hover:bg-hover">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{tool.name}</span>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
