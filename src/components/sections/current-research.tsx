import { SectionHeading, FadeIn } from "@/components/motion";
import { CURRENT_RESEARCH } from "@/lib/constants";

export function CurrentResearch() {
  return (
    <section className="section-padding border-t border-border bg-card">
      <div className="container-narrow">
        <SectionHeading
          title="Current Research"
          subtitle="Topics I'm actively studying and building conviction on."
        />
        <div className="flex flex-wrap gap-3">
          {CURRENT_RESEARCH.map((topic, i) => (
            <FadeIn key={topic} delay={i * 0.05}>
              <span className="inline-block rounded-full border border-border bg-background px-4 py-2 text-sm">
                {topic}
              </span>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
