import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/post-card";
import { getAllPosts, researchSlugExists } from "@/lib/content";
import { getPostHref } from "@/lib/routes";
import { marketReports } from "@/data/misc";

export const metadata: Metadata = {
  title: "Research",
  description: "Market maps, sector deep dives, and investment analysis on startups, AI, and emerging technologies.",
};

export default function ResearchPage() {
  const posts = getAllPosts("research");
  const reports = marketReports.filter((report) => researchSlugExists(report.slug));

  return (
    <div className="section-padding pt-24">
      <div className="container-wide">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Research</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Market maps, sector deep dives, and structured analysis on the
          technologies and companies shaping the next decade.
        </p>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} headingLevel="h2" />
          ))}
        </div>

        {reports.length > 0 && (
        <div className="mt-24">
          <h2 className="text-2xl font-bold tracking-tight">Market Research</h2>
          <p className="mt-2 text-muted-foreground">
            Sector reports and landscape maps.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {reports.map((report) => (
              <Link
                key={report.slug}
                href={getPostHref("research", report.slug)}
                className="group cursor-pointer rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/20 hover:bg-hover"
              >
                <h3 className="font-semibold group-hover:underline">
                  {report.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {report.summary}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex gap-2">
                    {report.topics.map((t) => (
                      <span key={t} className="text-xs text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {report.readingTime}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
