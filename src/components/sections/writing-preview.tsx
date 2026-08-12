import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeading, FadeIn } from "@/components/motion";
import { getAllPosts } from "@/lib/content";

export function WritingPreview() {
  const posts = getAllPosts("writing").slice(0, 4);

  return (
    <section className="section-padding border-t border-border">
      <div className="container-narrow">
        <div className="flex items-end justify-between">
          <SectionHeading
            title="Writing"
            subtitle="Essays on investing, markets, and what makes great companies."
          />
          <Link
            href="/writing"
            className="hidden items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground md:flex"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="divide-y divide-border">
          {posts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.05}>
              <Link
                href={`/writing/${post.slug}`}
                className="group flex items-center justify-between py-5 transition-colors"
              >
                <div>
                  <h3 className="font-semibold group-hover:underline">
                    {post.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                    {post.summary}
                  </p>
                </div>
                <span className="ml-4 flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {post.readingTime}
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
