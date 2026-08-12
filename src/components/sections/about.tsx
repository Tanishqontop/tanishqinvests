import { SectionHeading } from "@/components/motion";

export function About() {
  return (
    <section id="about" className="section-padding border-t border-border">
      <div className="container-narrow">
        <SectionHeading title="About" />
        <div className="prose-investor max-w-3xl space-y-4">
          <p>
            I&apos;m a computer science graduate who discovered venture capital
            not through textbooks, but through building products, scaling a
            creator economy platform, and spending hundreds of hours talking to
            founders about what actually matters.
          </p>
          <p>
            My path wasn&apos;t linear. I started as a software engineer, building
            enterprise digital signage software and learning that the best code
            means nothing if it doesn&apos;t solve a real customer problem. I
            moved into growth at CreatorHub, where I learned that distribution
            is harder than product-and that the companies which win usually
            understand their market better, not just build better features.
          </p>
          <p>
            What pulled me toward venture capital was curiosity. I wanted to
            understand why some startups become enduring companies and most
            don&apos;t. I started writing investment memos, mapping markets, and
            hosting conversations with founders-not as content, but as a way to
            learn how great businesses are built.
          </p>
          <p>
            I think like an investor because I&apos;ve been on the other side:
            building products under resource constraints, chasing distribution,
            and making decisions with incomplete information. That experience
            shapes how I evaluate founders, markets, and opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}
