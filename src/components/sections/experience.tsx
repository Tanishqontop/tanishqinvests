import { SectionHeading, FadeIn } from "@/components/motion";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="section-padding border-t border-border">
      <div className="container-narrow">
        <SectionHeading
          title="Experience"
          subtitle="Building, growing, and learning from startups."
        />

        <div className="relative space-y-12 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-border md:before:left-[11px]">
          {experiences.map((exp, i) => (
            <FadeIn key={exp.company} delay={i * 0.1}>
              <div className="relative pl-8 md:pl-10">
                <div className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-foreground bg-background md:h-[23px] md:w-[23px]" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{exp.period}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {exp.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
