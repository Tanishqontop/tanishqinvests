import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { ShareButton } from "@/components/share-button";
import { Badge } from "@/components/ui/badge";
import { ReadingProgress } from "@/components/reading-progress";
import { TableOfContents } from "@/components/table-of-contents";
import { mdxComponents } from "@/components/mdx-components";

interface ArticleLayoutProps {
  title: string;
  summary?: string;
  category?: string;
  date?: string;
  readingTime?: string;
  topics?: string[];
  verdict?: string;
  content: string;
  backHref: string;
  backLabel: string;
}

export function ArticleLayout({
  title,
  summary,
  category,
  date,
  readingTime,
  topics,
  verdict,
  content,
  backHref,
  backLabel,
}: ArticleLayoutProps) {
  return (
    <>
      <ReadingProgress />
      <article className="section-padding pt-24">
        <div className="container-wide">
          <Link
            href={backHref}
            className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>

          <div className="grid gap-12 xl:grid-cols-[1fr_200px]">
            <div className="max-w-3xl">
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {category && (
                  <Badge variant="secondary">{category}</Badge>
                )}
                {verdict && (
                  <Badge variant="outline">{verdict}</Badge>
                )}
              </div>

              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                {title}
              </h1>

              {summary && (
                <p className="mt-4 text-lg text-muted-foreground">{summary}</p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {date && <span>{date}</span>}
                {readingTime && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {readingTime}
                  </span>
                )}
                <ShareButton title={title} />
              </div>

              {topics && topics.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-border px-3 py-0.5 text-xs text-muted-foreground"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              <div className="prose-investor mt-12">
                <MDXRemote
                  source={content}
                  components={mdxComponents}
                  options={{
                    mdxOptions: {
                      remarkPlugins: [remarkGfm],
                    },
                  }}
                />
              </div>
            </div>

            <aside className="hidden xl:block">
              <div className="sticky top-24">
                <TableOfContents content={content} />
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
