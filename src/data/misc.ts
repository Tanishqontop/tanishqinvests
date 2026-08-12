import type { Book, Tool, TimelineItem, MarketReport } from "@/lib/types";

export const books: Book[] = [
  { title: "Zero to One", author: "Peter Thiel", cover: "/books/zero-to-one.jpg" },
  { title: "Secrets of Sand Hill Road", author: "Scott Kupor", cover: "/books/secrets-of-sand-hill-road.jpg" },
  { title: "Venture Deals", author: "Brad Feld", cover: "/books/venture-deals.jpg" },
  { title: "The Hard Thing About Hard Things", author: "Ben Horowitz", cover: "/books/hard-thing-about-hard-things.jpg" },
  { title: "Poor Charlie's Almanack", author: "Charlie Munger", cover: "/books/poor-charlies-almanack.jpg" },
  { title: "The Intelligent Investor", author: "Benjamin Graham", cover: "/books/intelligent-investor.jpg" },
];

export const tools: Tool[] = [
  { name: "Excel", icon: "table" },
  { name: "PowerPoint", icon: "presentation" },
  { name: "Notion", icon: "book-open" },
  { name: "Python", icon: "code" },
  { name: "SQL", icon: "database" },
  { name: "React", icon: "layout" },
  { name: "Node", icon: "server" },
  { name: "GitHub", icon: "github" },
  { name: "Cursor", icon: "terminal" },
];

export const timeline: TimelineItem[] = [
  {
    year: "2019",
    title: "Education",
    description: "Started Computer Science degree. Discovered startups through hackathons and YC essays.",
  },
  {
    year: "2021",
    title: "Engineering",
    description: "Freelance development for early-stage founders. First exposure to founder psychology.",
  },
  {
    year: "2022",
    title: "Enterprise Software",
    description: "SDE at Digiferate. Learned B2B sales cycles and customer discovery.",
  },
  {
    year: "2023",
    title: "Growth",
    description: "Growth role at CreatorHub. Deep dive into creator economy and distribution.",
  },
  {
    year: "2024",
    title: "Research",
    description: "Started writing investment memos and market research on AI, SaaS, and creator economy.",
  },
  {
    year: "2025",
    title: "Podcast",
    description: "Launched Founder Conversations to learn directly from builders.",
  },
  {
    year: "2026",
    title: "Investment Writing",
    description: "Publishing structured investment theses and tracking 50+ startups.",
  },
];

export const marketReports: MarketReport[] = [
  {
    slug: "indian-ai-landscape",
    title: "Indian AI Startups Landscape",
    summary:
      "Mapping 40+ AI companies in India across infrastructure, applications, and vertical solutions.",
    topics: ["AI", "India", "Infrastructure"],
    readingTime: "12 min",
  },
  {
    slug: "creator-economy",
    title: "Creator Economy Deep Dive",
    summary:
      "Market sizing, monetization models, and infrastructure plays in the $250B creator economy.",
    topics: ["Creator Economy", "Platforms", "Monetization"],
    readingTime: "15 min",
  },
  {
    slug: "voice-ai",
    title: "Voice AI Market Map",
    summary:
      "TTS, STT, conversational AI, and the race to own the voice interface.",
    topics: ["Voice AI", "Conversational AI", "Enterprise"],
    readingTime: "8 min",
  },
  {
    slug: "ai-coding-tools",
    title: "Developer Tools in the AI Era",
    summary:
      "How AI is reshaping IDEs, CI/CD, and the entire developer workflow stack.",
    topics: ["DevTools", "AI", "Infrastructure"],
    readingTime: "11 min",
  },
  {
    slug: "future-of-saas",
    title: "Enterprise Software Trends",
    summary:
      "Platform consolidation, AI copilots, and the shift from seats to outcomes-based pricing.",
    topics: ["Enterprise", "SaaS", "AI"],
    readingTime: "13 min",
  },
];
