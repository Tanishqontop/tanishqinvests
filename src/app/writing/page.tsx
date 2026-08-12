import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { getAllPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays on investing, markets, founder psychology, and what makes great companies.",
};

export default function WritingPage() {
  const posts = getAllPosts("writing");

  return (
    <div className="section-padding pt-24">
      <div className="container-narrow">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Writing</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Essays on investing frameworks, market trends, and lessons from
          founder conversations.
        </p>

        <div className="mt-16 divide-y divide-border">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/writing/${post.slug}`}
              className="group block py-8 transition-colors"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="text-xs text-muted-foreground">
                    {post.category} · {post.date}
                  </span>
                  <h2 className="mt-1 text-xl font-semibold group-hover:underline">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-muted-foreground">{post.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="mt-2 flex shrink-0 items-center gap-1 text-sm text-muted-foreground sm:mt-0">
                  <Clock className="h-4 w-4" />
                  {post.readingTime}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
