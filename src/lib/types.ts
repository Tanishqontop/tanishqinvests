export type ContentStatus = "Published" | "Draft" | "In Progress";

export interface ResearchPost {
  slug: string;
  category: string;
  title: string;
  summary: string;
  readingTime: string;
  status: ContentStatus;
  topics: string[];
  date: string;
  type: "research" | "memo" | "writing";
}

export interface Startup {
  company: string;
  sector: string;
  stage: string;
  hq: string;
  funding: string;
  leadInvestors: string;
  whyInteresting: string;
  status: "Watching" | "Researching" | "Met Founder";
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  focus: string[];
  description: string;
}

export interface PodcastEpisode {
  slug: string;
  guest: string;
  role: string;
  company: string;
  title: string;
  lessonsLearned: string[];
  thumbnail: string;
  watchUrl: string;
  notesUrl?: string;
}

export interface Insight {
  title: string;
  summary: string;
  category: string;
}

export interface Book {
  title: string;
  author: string;
  cover: string;
}

export interface Tool {
  name: string;
  icon: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface MarketReport {
  slug: string;
  title: string;
  summary: string;
  topics: string[];
  readingTime: string;
}
