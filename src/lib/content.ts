import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { ResearchPost } from "@/lib/types";

const CONTENT_DIR = path.join(process.cwd(), "content");

export function getContentSlugs(type: "research" | "memos" | "writing"): string[] {
  const dir = path.join(CONTENT_DIR, type);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getPostBySlug(
  type: "research" | "memos" | "writing",
  slug: string
) {
  const filePath = path.join(CONTENT_DIR, type, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  return {
    slug,
    content,
    frontmatter: {
      ...data,
      readingTime: stats.text,
    } as Record<string, unknown>,
  };
}

export function researchSlugExists(slug: string): boolean {
  return getContentSlugs("research").includes(slug);
}

export function getAllPosts(type: "research" | "memos" | "writing"): ResearchPost[] {
  const slugs = getContentSlugs(type);
  return slugs
    .map((slug) => {
      const post = getPostBySlug(type, slug);
      if (!post) return null;
      const fm = post.frontmatter;
      return {
        slug,
        category: (fm.category as string) || "Research",
        title: (fm.title as string) || slug,
        summary: (fm.summary as string) || "",
        readingTime: (fm.readingTime as string) || "5 min read",
        status: (fm.status as ResearchPost["status"]) || "Published",
        topics: (fm.topics as string[]) || [],
        date: (fm.date as string) || "",
        type: type === "memos" ? "memo" : type === "writing" ? "writing" : "research",
      } satisfies ResearchPost;
    })
    .filter(Boolean)
    .sort((a, b) => (b!.date > a!.date ? 1 : -1)) as ResearchPost[];
}

export function getAllSearchableContent() {
  const research = getAllPosts("research");
  const memos = getAllPosts("memos");
  const writing = getAllPosts("writing");
  return [...research, ...memos, ...writing];
}

export function getRelatedPosts(
  type: "research" | "memos" | "writing",
  slug: string,
  limit = 3
) {
  const all = getAllPosts(type).filter((p) => p.slug !== slug);
  return all.slice(0, limit);
}
