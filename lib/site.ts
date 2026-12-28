export const siteConfig = {
  name: "AI MASTER",
  tagline: "Practical AI guides, tutorials, and tool reviews in Hindi + English",
  url: "https://www.aimasterblog.in",
  ogImage: "/blogs/micro-saas-cover.png",
  twitter: "@aimasterblog",
  github: "paksh-shadow/AI-Master",
  author: "Velqor",
  email: "shadowpaksh@gmail.com",
  description:
    "Practical AI tutorials, tool reviews, and industry insights in Hinglish & English for Indian and global professionals, freelancers, students, and builders.",
  keywords: [
    "AI",
    "AI Tools",
    "Hinglish AI Blog",
    "AI Tutorials India",
    "Machine Learning",
    "Generative AI",
    "AI Agents",
  ],
  socials: [
    { label: "Instagram", handle: "@ai_masterblog", href: "https://instagram.com/ai_masterblog" },
    { label: "X", handle: "@aimasterblog", href: "https://x.com/aimasterblog" },
    { label: "LinkedIn", handle: "AI MASTER", href: "https://linkedin.com/company/aimasterblog" },
    { label: "YouTube", handle: "@aimasterblog", href: "https://youtube.com/@aimasterblog" },
  ],
  ebook: {
    title: "The 1,000 AI Prompts Playbook (2027 Edition)",
    shortTitle: "1,000 AI Prompts",
    priceInr: 199,
    pages: 93,
    promptsCount: 1000,
    chaptersCount: 10,
    buyUrl: "https://topmate.io/ai_masterblog/2485044",
    profileUrl: "https://topmate.io/ai_masterblog",
    coverImage: "/ebooks/topmate-cover-1280x720.png",
    thumbnailImage: "/ebooks/topmate-thumbnail-1080x1080.png",
  },
};

export const CATEGORIES = [
  "AI Tools",
  "Tutorials",
  "AI Agents",
  "Cyber Security",
  "Deep Dive",
  "AI Business",
  "Education",
] as const;

export const CATEGORY_STYLES: Record<string, { accent: string; bg: string }> = {
  "AI Tools": { accent: "#f97316", bg: "rgba(249,115,22,0.12)" },
  Tutorials: { accent: "#22d3ee", bg: "rgba(34,211,238,0.12)" },
  "AI Agents": { accent: "#f472b6", bg: "rgba(244,114,182,0.12)" },
  "Cyber Security": { accent: "#fb7185", bg: "rgba(225,29,72,0.14)" },
  "Deep Dive": { accent: "#a78bfa", bg: "rgba(167,139,250,0.12)" },
  "AI Business": { accent: "#fbbf24", bg: "rgba(251,191,36,0.12)" },
  Education: { accent: "#34d399", bg: "rgba(52,211,153,0.12)" },
  Productivity: { accent: "#fbbf24", bg: "rgba(251,191,36,0.12)" },
  Industry: { accent: "#f472b6", bg: "rgba(244,114,182,0.12)" },
};
