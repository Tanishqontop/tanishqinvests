"use client";

import Link from "next/link";
import { ArrowDown, Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";
import { HERO_STATS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="section-padding flex min-h-[90vh] items-center pt-16">
      <div className="container-narrow">
        <FadeIn>
          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            Tanishq Pratap
          </h1>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mt-4 text-xl text-muted-foreground md:text-2xl">
            Aspiring Venture Capital Analyst
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Researching startups, AI, creator economy, and emerging
            technologies.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            I combine technical experience, startup growth, and founder
            conversations to identify businesses with long-term potential.
          </p>
        </FadeIn>

        <FadeIn delay={0.4} className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/research"
            className={cn(buttonVariants({ size: "lg" }), "rounded-md")}
          >
            View Research
            <ArrowDown className="ml-2 h-4 w-4" />
          </Link>
          <Link
            href="/resume.pdf"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-md"
            )}
          >
            <Download className="mr-2 h-4 w-4" />
            Download Resume
          </Link>
        </FadeIn>

        <FadeIn delay={0.5} className="mt-16">
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {HERO_STATS.map((stat) => (
              <span
                key={stat}
                className="text-sm text-muted-foreground before:mr-2 before:inline-block before:h-1 before:w-1 before:rounded-full before:bg-foreground before:align-middle"
              >
                {stat}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
