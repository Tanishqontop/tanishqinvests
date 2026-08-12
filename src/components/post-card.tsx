import Link from "next/link";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ResearchPost } from "@/lib/types";
import { getPostHref } from "@/lib/routes";

interface PostCardProps {
  post: ResearchPost;
  headingLevel?: "h2" | "h3";
}

export function PostCard({ post, headingLevel = "h3" }: PostCardProps) {
  const href = getPostHref(
    post.type === "memo" ? "memos" : post.type === "writing" ? "writing" : "research",
    post.slug
  );
  const Heading = headingLevel;

  return (
    <Link
      href={href}
      className="group flex h-full cursor-pointer flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/20 hover:bg-hover"
    >
      <div className="mb-3 flex items-center justify-between">
        <Badge variant="secondary" className="text-xs font-normal">
          {post.category}
        </Badge>
        <Badge variant="outline" className="text-xs font-normal">
          {post.status}
        </Badge>
      </div>
      <Heading className="mb-2 text-lg font-semibold group-hover:underline">
        {post.title}
      </Heading>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
        {post.summary}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {post.topics.slice(0, 2).map((topic) => (
            <span key={topic} className="text-xs text-muted-foreground">
              {topic}
            </span>
          ))}
        </div>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          {post.readingTime}
        </span>
      </div>
    </Link>
  );
}
