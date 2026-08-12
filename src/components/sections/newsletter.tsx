"use client";

import { SectionHeading, FadeIn } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  return (
    <section className="section-padding border-t border-border">
      <div className="container-narrow">
        <FadeIn>
          <div className="rounded-lg border border-border bg-card p-8 md:p-12">
            <SectionHeading
              title="Stay Updated"
              subtitle="Get notified when I publish new research and investment memos."
              className="mb-6"
            />
            <form
              className="flex flex-col gap-3 sm:flex-row sm:max-w-md"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                type="email"
                placeholder="your@email.com"
                className="flex-1"
                aria-label="Email address"
              />
              <Button type="submit" className="shrink-0">
                Subscribe
              </Button>
            </form>
            <p className="mt-3 text-xs text-muted-foreground">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
