import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Play, FileText } from "lucide-react";
import { podcastEpisodes, insights } from "@/data/podcast";

function WatchLink({
  href,
  className,
}: {
  href: string;
  className?: string;
}) {
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <Play className="h-4 w-4" /> Watch
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      <Play className="h-4 w-4" /> Watch
    </Link>
  );
}

export const metadata: Metadata = {
  title: "Founder Conversations",
  description: "Podcast conversations with founders, operators, and builders on how great companies are built.",
};

export default function PodcastPage() {
  return (
    <div className="section-padding pt-24">
      <div className="container-wide">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Founder Conversations
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          I host conversations with founders, operators, and builders to
          understand how great companies are built-the decisions, mistakes,
          and insights that don&apos;t make it into press releases.
        </p>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {podcastEpisodes.map((ep) => (
            <div
              key={ep.slug}
              className="flex h-full flex-col rounded-lg border border-border bg-card p-6"
            >
              <div className="relative mb-4 aspect-video overflow-hidden rounded-md bg-muted">
                <Image
                  src={ep.thumbnail}
                  alt={`${ep.title} with ${ep.guest}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {ep.guest} · {ep.role}, {ep.company}
              </p>
              <h2 className="mt-1 mb-3 text-lg font-semibold">{ep.title}</h2>
              <div className="mb-4 flex-1">
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  Lessons Learned
                </p>
                <ul className="space-y-1.5">
                  {ep.lessonsLearned.map((lesson) => (
                    <li
                      key={lesson}
                      className="text-sm leading-relaxed text-muted-foreground before:mr-2 before:content-['·']"
                    >
                      {lesson}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-4 border-t border-border pt-4">
                <WatchLink
                  href={ep.watchUrl}
                  className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-muted-foreground"
                />
                {ep.notesUrl && (
                  <Link
                    href={ep.notesUrl}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <FileText className="h-4 w-4" /> Read Notes
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <h2 className="text-2xl font-bold tracking-tight">Key Insights</h2>
          <p className="mt-2 text-muted-foreground">
            Patterns and lessons distilled from founder conversations.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {insights.map((insight) => (
              <div
                key={insight.title}
                className="rounded-lg border border-border bg-card p-6"
              >
                <span className="text-xs font-medium text-muted-foreground">
                  {insight.category}
                </span>
                <h3 className="mt-1 mb-2 text-base font-semibold">
                  {insight.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {insight.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
