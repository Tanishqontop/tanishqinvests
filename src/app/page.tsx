import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { WhyVC } from "@/components/sections/why-vc";
import { ResearchPreview } from "@/components/sections/research-preview";
import { StartupsPreview } from "@/components/sections/startups-preview";
import { Experience } from "@/components/sections/experience";
import { PodcastPreview } from "@/components/sections/podcast-preview";
import { WritingPreview } from "@/components/sections/writing-preview";
import { CurrentResearch } from "@/components/sections/current-research";
import { Books } from "@/components/sections/books";
import { Tools } from "@/components/sections/tools";
import { Timeline } from "@/components/sections/timeline";
import { Contact } from "@/components/sections/contact";
import { Newsletter } from "@/components/sections/newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WhyVC />
      <ResearchPreview />
      <StartupsPreview />
      <Experience />
      <PodcastPreview />
      <WritingPreview />
      <CurrentResearch />
      <Books />
      <Tools />
      <Timeline />
      <Newsletter />
      <Contact />
    </>
  );
}
