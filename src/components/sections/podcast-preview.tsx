import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, FileText } from "lucide-react";
import { SectionHeading, FadeIn } from "@/components/motion";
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
        <Play className="h-3 w-3" /> Watch
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      <Play className="h-3 w-3" /> Watch
    </Link>
  );
}

export function PodcastPreview() {
  return (
    <section className="section-padding border-t border-border bg-card">
      <div className="container-wide">
        <div className="flex items-end justify-between">
          <SectionHeading
            title="Founder Conversations"
            subtitle="Learning how great companies are built-directly from the people building them."
          />
          <Link
            href="/podcast"
            className="hidden items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground md:flex"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mb-16 grid gap-4 md:grid-cols-3">
          {podcastEpisodes.map((ep, i) => (
            <FadeIn key={ep.slug} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-lg border border-border bg-background p-6">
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
                <h3 className="mt-1 mb-3 text-base font-semibold">{ep.title}</h3>
                <ul className="mb-4 flex-1 space-y-1">
                  {ep.lessonsLearned.map((lesson) => (
                    <li
                      key={lesson}
                      className="text-xs leading-relaxed text-muted-foreground before:mr-1.5 before:content-['·']"
                    >
                      {lesson}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-3">
                  <WatchLink
                    href={ep.watchUrl}
                    className="inline-flex items-center gap-1 text-xs font-medium transition-colors hover:text-muted-foreground"
                  />
                  {ep.notesUrl && (
                    <Link
                      href={ep.notesUrl}
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <FileText className="h-3 w-3" /> Read Notes
                    </Link>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <SectionHeading title="Key Insights" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight, i) => (
            <FadeIn key={insight.title} delay={i * 0.05}>
              <div className="rounded-lg border border-border bg-background p-5">
                <span className="text-xs text-muted-foreground">
                  {insight.category}
                </span>
                <h3 className="mt-1 mb-2 text-sm font-semibold">
                  {insight.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {insight.summary}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
