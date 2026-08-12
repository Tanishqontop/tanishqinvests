import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeading, FadeIn } from "@/components/motion";
import { PostCard } from "@/components/post-card";
import { getAllPosts } from "@/lib/content";

export function ResearchPreview() {
  const posts = getAllPosts("research").slice(0, 6);

  return (
    <section id="research" className="section-padding border-t border-border">
      <div className="container-wide">
        <div className="flex items-end justify-between">
          <SectionHeading
            title="Research"
            subtitle="Market maps, sector deep dives, and investment analysis."
          />
          <Link
            href="/research"
            className="hidden items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground md:flex"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.05} className="h-full">
              <PostCard post={post} />
            </FadeIn>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/research"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            View all research
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
