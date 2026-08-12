import { SectionHeading, FadeIn } from "@/components/motion";
import { timeline } from "@/data/misc";

export function Timeline() {
  return (
    <section className="section-padding border-t border-border">
      <div className="container-narrow">
        <SectionHeading
          title="Timeline"
          subtitle="The path from engineering to investing."
        />
        <div className="relative">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-border md:block" />
          <div className="grid gap-8 md:grid-cols-7 md:gap-4">
            {timeline.map((item, i) => (
              <FadeIn key={item.year} delay={i * 0.08}>
                <div className="relative md:text-center">
                  <div className="mb-3 hidden h-3 w-3 rounded-full border-2 border-foreground bg-background md:mx-auto md:block" />
                  <span className="text-xs font-semibold text-muted-foreground">
                    {item.year}
                  </span>
                  <h3 className="mt-1 text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
