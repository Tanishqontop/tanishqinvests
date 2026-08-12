import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getAllPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Investment Memos",
  description: "Structured investment analysis on companies across AI, developer tools, voice AI, and emerging sectors.",
};

export default function InvestmentMemosPage() {
  const memos = getAllPosts("memos");

  return (
    <div className="section-padding pt-24">
      <div className="container-wide">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Investment Memos
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Structured analysis covering company overview, market dynamics,
          competitive landscape, financial signals, and investment thesis.
        </p>

        <div className="mt-16 space-y-6">
          {memos.map((memo) => (
            <Link
              key={memo.slug}
              href={`/investment-memos/${memo.slug}`}
              className="group block rounded-lg border border-border bg-card p-8 transition-colors hover:border-foreground/20 hover:bg-hover"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <Badge variant="secondary">{memo.category}</Badge>
                    {memo.topics.map((topic) => (
                      <Badge key={topic} variant="outline" className="font-normal">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                  <h2 className="text-xl font-semibold group-hover:underline md:text-2xl">
                    {memo.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-muted-foreground">
                    {memo.summary}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {memo.readingTime}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
