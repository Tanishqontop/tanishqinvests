import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPostBySlug, getContentSlugs } from "@/lib/content";
import { ArticleLayout } from "@/components/article-layout";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getContentSlugs("research").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug("research", slug);
  if (!post) return {};
  const fm = post.frontmatter;
  return {
    title: fm.title as string,
    description: fm.summary as string,
    openGraph: {
      title: fm.title as string,
      description: fm.summary as string,
      type: "article",
    },
  };
}

export default async function ResearchArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug("research", slug);
  if (!post) notFound();

  const fm = post.frontmatter;

  return (
    <ArticleLayout
      title={fm.title as string}
      summary={fm.summary as string}
      category={fm.category as string}
      date={fm.date as string}
      readingTime={fm.readingTime as string}
      topics={fm.topics as string[]}
      verdict={fm.verdict as string | undefined}
      content={post.content}
      backHref="/research"
      backLabel="Back to Research"
    />
  );
}
