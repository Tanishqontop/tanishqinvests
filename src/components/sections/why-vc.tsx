import { SectionHeading, FadeIn } from "@/components/motion";

const reasons = [
  {
    title: "Building products taught me about startups",
    description:
      "As an engineer and freelance developer, I learned that most startups fail not because of bad code, but because of bad market timing, weak distribution, or founders who can't adapt. Technical skill is necessary but never sufficient.",
  },
  {
    title: "Growth work taught me about distribution",
    description:
      "At CreatorHub, I saw firsthand that the best product doesn't always win-the best-distributed product does. I learned to evaluate go-to-market strategy, channel economics, and the unglamorous work of acquiring customers.",
  },
  {
    title: "Founder conversations taught me psychology",
    description:
      "Interviewing 20+ founders for my podcast revealed patterns: the best ones have unfair insights, update beliefs quickly, and recruit people better than themselves. Founder quality is the single strongest predictor of outcome.",
  },
  {
    title: "Market research made me want to invest",
    description:
      "Writing investment memos on Cursor, ElevenLabs, and the Indian AI landscape showed me that the most interesting work in tech isn't building one product-it's identifying which products will define the next decade.",
  },
];

export function WhyVC() {
  return (
    <section className="section-padding border-t border-border bg-card">
      <div className="container-narrow">
        <SectionHeading
          title="Why Venture Capital?"
          subtitle="How my experiences shaped the way I think about investing."
        />
        <div className="grid gap-8 md:grid-cols-2">
          {reasons.map((reason, i) => (
            <FadeIn key={reason.title} delay={i * 0.1}>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
