import type { PodcastEpisode, Insight } from "@/lib/types";

export const podcastEpisodes: PodcastEpisode[] = [
  {
    slug: "lucidream-billion-dollar-ai",
    guest: "Alon Michael",
    role: "Founder",
    company: "Lucidream",
    title: "He's Building a Billion-Dollar AI Company",
    lessonsLearned: [
      "AI can turn one podcast episode into a week of multi-platform content",
      "Creators win by owning distribution, not renting platform attention",
      "The future of content is infrastructure - not more editing tools",
    ],
    thumbnail: "/podcast/lucidream-billion-dollar-ai.jpg",
    watchUrl: "https://www.youtube.com/watch?v=f-GAaYvMtnk",
    notesUrl: "/research/creator-economy",
  },
  {
    slug: "saas-founder-fundraising",
    guest: "Arjun Mehta",
    role: "Founder",
    company: "FlowStack (B2B SaaS)",
    title: "Raising a Seed Round in a Downturn",
    lessonsLearned: [
      "Investors fund momentum, not potential",
      "Your first 10 customers matter more than your pitch deck",
      "Capital efficiency is the new growth at all costs",
    ],
    thumbnail: "/podcast/flowstack.jpg",
    watchUrl: "#",
    notesUrl: "/writing/how-i-analyze-startups",
  },
  {
    slug: "ai-startup-operator",
    guest: "Sarah Chen",
    role: "Head of Product",
    company: "VoiceFlow AI",
    title: "Shipping AI Products That Users Actually Pay For",
    lessonsLearned: [
      "AI demos convert; AI products retain through workflow integration",
      "Enterprise buyers care about reliability, not model benchmarks",
      "The best AI companies look like SaaS companies with AI inside",
    ],
    thumbnail: "/podcast/voiceflow.jpg",
    watchUrl: "#",
    notesUrl: "/research/voice-ai",
  },
];

export const insights: Insight[] = [
  {
    title: "What I Learned Interviewing 20+ Founders",
    summary:
      "The best founders have an unfair insight about their market-not just passion. They can articulate why now, why them, and why this approach wins.",
    category: "Founder Psychology",
  },
  {
    title: "Lessons About Hiring at Early Stage",
    summary:
      "First 10 hires define culture more than any values document. Founders who hire generalists early and specialists later scale faster.",
    category: "Operations",
  },
  {
    title: "Lessons About Product-Market Fit",
    summary:
      "PMF isn't a moment-it's a gradient. The signal is when customers pull the product from you, not when you push it to them.",
    category: "Product",
  },
  {
    title: "Lessons About Fundraising",
    summary:
      "Fundraising is a sales process with a 6-month cycle. The best founders treat investor conversations as market research, not validation.",
    category: "Fundraising",
  },
  {
    title: "Lessons About Growth",
    summary:
      "Distribution is harder than product. Every successful company I studied had a unique channel insight-not just a great product.",
    category: "Growth",
  },
];
