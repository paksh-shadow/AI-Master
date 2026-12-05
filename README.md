# AI-Master - AI Blog

A comprehensive blog about AI tools, tutorials, deep dives, and industry insights.

## 📝 Overview

This repository contains **27 blog posts** covering various AI topics, from basic concepts to advanced implementations. All posts are written in **Hinglish** (Hindi + English) and are **AdSense friendly**.

## 📊 Statistics

- **Total Posts**: 27 blog posts
- **Categories**: 6 main categories (Deep Dive, Education, Tutorials, Productivity, AI Tools, Industry)
- **Topics**: AI tools, tutorials, ethics, regulation, coding, healthcare, manufacturing, and more
- **Language**: Hinglish (Hindi + English script)
- **AdSense Status**: Friendly - all guidelines followed
- **Platform**: Next.js 14 (App Router)
- **Hosted**: Vercel (https://aimasterblog.in)
- **GitHub**: https://github.com/paksh-shadow/AI-Master

## 🏷️ Categories

| Category | Posts |
|----------|-------|
| Deep Dive | 5 |
| Education | 7 |
| Tutorials | 5 |
| Productivity | 3 |
| AI Tools | 4 |
| Industry | 3 |

## 🚀 Quick Start

### View All Posts

```bash
# Browse the blog
https://aimasterblog.in/blog

# Specific categories (via URL params)
https://aimasterblog.in/blog?category=Education
https://aimasterblog.in/blog?category=AI%20Tools
```

### Recent Posts

- [MiniMax M4 Model Guide](content/blogs/minimax-m4-model-guide.md) - Latest (Dec 2026)
- [AI Regulation and Ethics](content/blogs/ai-regulation-ethics.md) - 1500+ words guide
- [Vibe Coding Guide](content/blogs/vibe-coding-guide.md) - Mar 2026
- [When AI Meets Human](content/blogs/when-ai-meets-human.md)

### Search Posts

All posts are in `content/blogs/` directory. Each `.md` file contains:
- Title, category, date, author
- Excerpt and cover image (emoji)
- Keywords for SEO
- Human-readable content in Hinglish

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Content**: Markdown files in `content/blogs/`
- **Deployment**: Vercel
- **Analytics**: Google Analytics 4
- **SEO**: Meta tags, descriptions, keywords

## 📁 Repository Structure

```
ai-blog/
├── content/
│   └── blogs/
│       ├── AI-80s-Style.md
│       ├── AI-Agents.md
│       ├── AI-Healthcare.md
│       ├── AI-Manufacturing.md
│       ├── AI-Se-day-ka-work.md
│       ├── BRICS-Summit-AI.md
│       ├── GTA-6clips.md
│       ├── Meeting-AI.md
│       ├── UPI-AI-Agent.md
│       ├── Wipro-AI.md
│       ├── ai-se-financial-system-ko-risk.md
│       ├── claude-fable.md
│       ├── computer-use-api-guide.md
│       ├── eight-post.md
│       ├── fifth-post.md
│       ├── fourth-post.md
│       ├── google-gemini-ai.md
│       ├── micro-saas-with-ai-guide.md
│       ├── multimodal-ai-complete-guide.md
│       ├── seventh-post.md
│       ├── sixth-post.md
│       ├── third-post.md
│       ├── vibe-coding-guide.md
│       ├── when-ai-meets-human.md
│       ├── ai-regulation-ethics.md
│       ├── ai-regulation-ethics-plain.txt
│       ├── edge-ai-local-llms.md
│       ├── minimax-m4-model-guide.md
│       └── post-index.md
├── app/
│   ├── blog/
│   │   └── page.js  (Fixed: server component)
│   └── api/posts/
│       └── route.js
├── components/
├── lib/
│   └── posts.js
├── next-env.d.ts
├── package.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
├── postcss.config.mjs
├── tailwind.config.mjs
├── sitemap.config.js
├── README.md
├── CHANGES-SUMMARY.md
└── cleanup-blog.bat
```

## 📈 SEO Features

✅ Meta descriptions on every post  
✅ Keyword optimization  
✅ Proper heading structure (H1, H2, H3)  
✅ Mobile-first responsive design  
✅ Fast loading images  
✅ Clean URL structure  
✅ Social sharing ready  
✅ Google Analytics integrated  
✅ Google Search Console ready  
✅ AdSense compliant content  

## 🤝 Contributing

1. **Add new posts**: Create `.md` file in `content/blogs/`
2. **Follow format**: Use frontmatter structure (title, category, date, author, excerpt, keywords, cover)
3. **Write in Hinglish**: Mix Hindi and English naturally
4. **1500+ words**: Aim for comprehensive guides
5. **Update index**: Update `post-index.md` and `README.md`
6. **Commit & push**: Vercel auto-deploys on push

## 📄 License

This project is open source. All content is created by **Velqor** for the **AI-Master** blog.

## 📞 Contact

- **Author**: Velqor
- **GitHub**: https://github.com/paksh-shadow
- **Blog**: https://aimasterblog.in
- **Twitter**: @AI_Master_Blog

---

## 🔧 Technical Notes

### Server Component Architecture

The `/blog` page uses a server component (`app/blog/page.js`) which:
- Fetches posts directly via `getAllPosts()` from `lib/posts.js`
- Renders content on the server for better SEO
- Avoids client-side hydration issues
- Ensures consistent data rendering

### Category Filtering

Currently, all posts are displayed on the blog page. Category filtering can be implemented via URL query parameters for a future enhancement.

---

*Generated with [Claude Code](https://claude.com/claude-code) | Session: 2026-12-05 | Author: Velqor*