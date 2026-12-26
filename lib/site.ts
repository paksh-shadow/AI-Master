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
    "Practical AI tutorials, tool reviews, and industry insights in Hinglish for Indian professionals, freelancers, students, and builders.",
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
    { label: "Instagram", handle: "@aimasterblog", href: "https://instagram.com/aimasterblog" },
    { label: "X", handle: "@aimasterblog", href: "https://x.com/aimasterblog" },
    { label: "LinkedIn", handle: "AI MASTER", href: "https://linkedin.com/company/aimasterblog" },
    { label: "YouTube", handle: "@aimasterblog", href: "https://youtube.com/@aimasterblog" },
  ],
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
