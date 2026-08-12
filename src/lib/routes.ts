const RESEARCH_HREF_OVERRIDES: Record<string, string> = {
  "cursor-investment-memo": "/investment-memos/cursor",
};

export function getPostHref(
  type: "research" | "memos" | "writing",
  slug: string
): string {
  if (type === "memos") return `/investment-memos/${slug}`;
  if (type === "writing") return `/writing/${slug}`;
  if (RESEARCH_HREF_OVERRIDES[slug]) return RESEARCH_HREF_OVERRIDES[slug];
  return `/research/${slug}`;
}
