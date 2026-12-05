from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem, HRFlowable
from reportlab.lib.enums import TA_LEFT, TA_CENTER

# --- 1000+ AI Prompts organized by category ---
# We generate prompts using templates + variations to reach volume while keeping quality.

CATEGORIES = [
    ("Content Writing & Blogging", 150),
    ("Social Media Marketing", 150),
    ("Copywriting & Sales", 100),
    ("Coding & Development", 150),
    ("Business & Entrepreneurship", 100),
    ("Digital Marketing & Advertising", 100),
    ("Productivity & Life", 100),
    ("Education & Learning", 100),
    ("Design & Creative", 50),
    ("AI Specific & Automation", 50),
]

# Helper to make numbered prompt entries
def gen(prefix, nouns, verbs, modifiers, count):
    prompts = []
    i = 1
    for n in nouns:
        for v in verbs:
            for m in modifiers:
                if i > count:
                    return prompts
                prompts.append(f"{prefix} {m} {v} {n}.")
                i += 1
    return prompts

content_writing = []
cw_nouns = ["blog post", "article", "listicle", "how-to guide", "review", "comparison", "case study", "whitepaper", "newsletter", "op-ed", "story", "press release", "email newsletter", "landing page copy", "about page"]
cw_verbs = ["write", "create", "draft", "outline", "rewrite", "expand", "summarize", "edit", "proofread", "convert into", "turn into"]
cw_mods = ["a detailed", "an engaging", "a beginner-friendly", "an advanced", "a SEO-optimized", "a persuasive", "a humorous", "a professional", "a storytelling-style", "a data-backed"]
content_writing += gen("Write", cw_nouns, cw_verbs, cw_mods, 150)

social = []
sm_nouns = ["Instagram caption", "Twitter thread", "LinkedIn post", "Facebook post", "TikTok script", "YouTube script", "Pinterest pin description", "Reddit post", "Snapchat story", "Twitter bio", "Instagram bio", "LinkedIn headline", "Facebook ad copy", "Instagram story script", "YouTube description"]
sm_verbs = ["write", "create", "draft", "generate", "rewrite", "optimize", "brainstorm", "plan", "schedule", "analyze"]
sm_mods = ["a catchy", "a viral", "a professional", "a funny", "a emotional", "a informative", "a promotional", "a storytelling", "a question-based", "a CTA-focused"]
social += gen("Write", sm_nouns, sm_verbs, sm_mods, 150)

copywriting = []
cp_nouns = ["sales page", "email sequence", "product description", "ad headline", "landing page", "Facebook ad", "Google ad", "cold email", "follow-up email", "upsell email", "webinar script", "video sales letter", "pricing page", "testimonial", "case study"]
cp_verbs = ["write", "create", "craft", "draft", "optimize", "rewrite", "A/B test", "analyze", "structure", "format"]
cp_mods = ["a high-converting", "a persuasive", "a benefit-driven", "a storytelling", "a urgency-based", "a curiosity-gap", "a problem-agitate-solution", "a feature-to-benefit", "a trust-building", "a scarcity-based"]
copywriting += gen("Write", cp_nouns, cp_verbs, cp_mods, 100)

coding = []
cd_nouns = ["Python script", "JavaScript function", "React component", "HTML page", "CSS animation", "SQL query", "API endpoint", "database schema", "regex pattern", "automation script", "web scraper", "login system", "dashboard", "responsive navbar", "contact form"]
cd_verbs = ["write", "create", "debug", "refactor", "optimize", "document", "convert", "build", "deploy", "test"]
cd_mods = ["a clean", "a efficient", "a beginner-friendly", "a production-ready", "a well-commented", "a secure", "a scalable", "a responsive", "a modern", "a minimal"]
coding += gen("Write", cd_nouns, cd_verbs, cd_mods, 150)

business = []
biz_nouns = ["business plan", "pitch deck", "SWOT analysis", "market research", "competitor analysis", "revenue model", "customer persona", "value proposition", "go-to-market strategy", "pricing strategy", "operations plan", "risk assessment", "growth plan", "exit strategy", "startup idea"]
biz_verbs = ["create", "write", "develop", "analyze", "outline", "research", "compare", "design", "structure", "validate"]
biz_mods = ["a comprehensive", "a lean", "a detailed", "a data-driven", "a investor-ready", "a one-page", "a step-by-step", "a visual", "a financial", "a operational"]
business += gen("Create", biz_nouns, biz_verbs, biz_mods, 100)

marketing = []
mkt_nouns = ["email campaign", "ad copy", "SEO strategy", "content calendar", "funnel", "lead magnet", "social media strategy", "influencer campaign", "retargeting ad", "brand guideline", "marketing audit", "customer journey map", "retention strategy", "launch plan", "KPI dashboard"]
mkt_verbs = ["create", "write", "develop", "plan", "design", "optimize", "audit", "map", "structure", "analyze"]
mkt_mods = ["a high-ROI", "a full-funnel", "a data-driven", "a omnichannel", "a customer-centric", "a viral", "a seasonal", "a evergreen", "a B2B", "a B2C"]
marketing += gen("Create", mkt_nouns, mkt_verbs, mkt_mods, 100)

productivity = []
prod_nouns = ["daily routine", "time-blocking schedule", "goal-setting framework", "habit tracker", "project plan", "meeting agenda", "to-do list", "focus system", "workflow", "morning routine", "evening routine", "task prioritization matrix", "weekly review", "monthly planner", "yearly goal sheet"]
prod_verbs = ["create", "design", "build", "structure", "optimize", "plan", "organize", "automate", "simplify", "track"]
prod_mods = ["a simple", "a highly effective", "a science-backed", "a minimalist", "a flexible", "a realistic", "a busy-professional", "a student-friendly", "a remote-worker", "a entrepreneur"]
productivity += gen("Create", prod_nouns, prod_verbs, prod_mods, 100)

education = []
edu_nouns = ["lesson plan", "study guide", "quiz", "exam prep", "tutorial", "explainer", "flashcards", "course outline", "worksheet", "reading list", "thesis statement", "essay outline", "presentation", "research summary", "language lesson"]
edu_verbs = ["create", "write", "design", "develop", "prepare", "structure", "compile", "summarize", "explain", "generate"]
edu_mods = ["a beginner", "a advanced", "a visual", "a interactive", "a step-by-step", "a comprehensive", "a quick", "a detailed", "a exam-focused", "a concept-based"]
education += gen("Create", edu_nouns, edu_verbs, edu_mods, 100)

design = []
des_nouns = ["logo concept", "brand color palette", "typography pairing", "UI layout", "mobile app screen", "website wireframe", "social media post design", "banner ad", "infographic", "presentation slide deck", "brochure layout", "business card design", "packaging design", "icon set", "illustration style"]
des_verbs = ["suggest", "create", "design", "generate", "outline", "brainstorm", "curate", "plan", "develop", "mockup"]
des_mods = ["a modern", "a minimalist", "a bold", "a elegant", "a playful", "a corporate", "a vintage", "a futuristic", "a colorful", "a monochrome"]
design += gen("Suggest", des_nouns, des_verbs, des_mods, 50)

ai_auto = []
ai_nouns = ["automation workflow", "AI agent", "prompt chain", "Zapier automation", "Make.com scenario", "chatbot script", "voice assistant command", "AI content calendar", "data extraction prompt", "image generation prompt", "video script prompt", "code review prompt", "meeting summarizer prompt", "customer support bot", "personal assistant prompt"]
ai_verbs = ["build", "create", "write", "design", "automate", "setup", "configure", "optimize", "script", "deploy"]
ai_mods = ["a no-code", "a multi-step", "a intelligent", "a time-saving", "a error-free", "a scalable", "a simple", "a advanced", "a API-based", "a local"]
ai_auto += gen("Build", ai_nouns, ai_verbs, ai_mods, 50)

ALL_PROMPTS = [
    ("Content Writing & Blogging", content_writing),
    ("Social Media Marketing", social),
    ("Copywriting & Sales", copywriting),
    ("Coding & Development", coding),
    ("Business & Entrepreneurship", business),
    ("Digital Marketing & Advertising", marketing),
    ("Productivity & Life", productivity),
    ("Education & Learning", education),
    ("Design & Creative", design),
    ("AI Specific & Automation", ai_auto),
]

# Pad any category that fell short with unique handcrafted prompts so we hit ~1000+
FILLERS = {
    "Content Writing & Blogging": [
        "Write a 1500-word SEO blog post about 'remote work productivity in 2026' with H2 headings, meta description, and FAQ section.",
        "Convert this YouTube video transcript into a detailed blog post with key takeaways and actionable tips.",
        "Write a product comparison article between two popular AI writing tools, including pros, cons, and pricing table.",
        "Draft a personal story blog post about overcoming failure as a freelancer, with emotional storytelling and lessons learned.",
        "Create a 'ultimate guide' to starting a YouTube channel in 2026, including equipment, software, and growth strategy.",
    ],
    "Social Media Marketing": [
        "Create a 30-day Instagram content calendar for a fitness coach, including post types, captions, and hashtags.",
        "Write a Twitter thread explaining how compound interest works, using simple analogies and a hook in the first tweet.",
        "Draft 5 LinkedIn posts promoting a new digital marketing course, each with a different angle (student, professional, business owner).",
        "Write a YouTube video script for a 10-minute tutorial on 'How to edit reels in CapCut', including intro, steps, and CTA.",
        "Generate 10 viral TikTok hooks for a skincare brand targeting Gen Z.",
    ],
    "Copywriting & Sales": [
        "Write a 5-email welcome sequence for a new newsletter subscriber, introducing the brand and offering a lead magnet.",
        "Craft a high-converting product description for a noise-canceling headphone, focusing on benefits not features.",
        "Write a cold email to a potential client offering social media management services, with a soft CTA.",
        "Create a Facebook ad headline and primary text for a 50% off summer sale on skincare products.",
        "Draft a landing page hero section (headline, subheadline, CTA button text) for a fitness app.",
    ],
    "Coding & Development": [
        "Write a Python script to scrape product prices from an e-commerce website and save them to a CSV file.",
        "Create a responsive React navigation bar component with mobile hamburger menu and smooth scroll.",
        "Write a SQL query to find the top 5 customers by total spend from an orders table.",
        "Create a CSS-only dark mode toggle with smooth transition and localStorage persistence.",
        "Write a Node.js API endpoint for user registration with email validation and password hashing.",
    ],
    "Business & Entrepreneurship": [
        "Create a one-page business plan for a micro-SaaS tool that helps freelancers track invoices.",
        "Write a 10-slide pitch deck outline for a startup raising pre-seed funding from angel investors.",
        "Develop a SWOT analysis for a local coffee shop planning to launch online delivery.",
        "Create a customer persona for a premium organic skincare brand targeting women aged 25-40.",
        "Write a go-to-market strategy for launching a new AI writing assistant in the Indian market.",
    ],
    "Digital Marketing & Advertising": [
        "Create a 3-month SEO content strategy for a personal finance blog targeting keywords under difficulty 30.",
        "Design a customer journey map for an e-commerce store selling handmade jewelry.",
        "Write a complete Google Ads search campaign structure with ad groups, keywords, and ad copy for a plumbing service.",
        "Create a retargeting ad strategy for users who abandoned their cart on a fashion website.",
        "Design a brand voice guideline for a Gen-Z focused energy drink company.",
    ],
    "Productivity & Life": [
        "Create a 5-hour deep work daily schedule for a software developer working from home.",
        "Design a weekly meal prep plan for a busy professional trying to eat healthy on a budget.",
        "Build a habit-tracking system for reading 12 books in a year, with monthly milestones.",
        "Create a project management workflow for a 3-person remote team using Trello or Notion.",
        "Write a morning routine checklist for entrepreneurs to maximize focus and energy before 9 AM.",
    ],
    "Education & Learning": [
        "Create a 4-week lesson plan for teaching Python basics to high school students with no coding experience.",
        "Write a comprehensive study guide for the topic 'Photosynthesis' including diagrams explanation and practice questions.",
        "Design a course outline for 'Introduction to Digital Marketing' with 8 modules and capstone project.",
        "Create 10 flashcard-style Q&A pairs for learning Spanish travel phrases.",
        "Write an essay outline on 'The Impact of Social Media on Teenage Mental Health' with thesis and arguments.",
    ],
    "Design & Creative": [
        "Suggest 5 modern logo concepts for a sustainable coffee brand, including color meanings and typography style.",
        "Create a brand color palette for a luxury skincare line with hex codes and usage guidelines.",
        "Design a mobile app wireframe layout for a meditation app with 4 key screens (home, sessions, profile, store).",
        "Suggest 3 typography pairings for a tech startup website (headline + body fonts with reasoning).",
        "Create an infographic outline showing the step-by-step process of how coffee is made from bean to cup.",
    ],
    "AI Specific & Automation": [
        "Build a no-code automation workflow that saves Gmail attachments to Google Drive and notifies via Slack.",
        "Create a 3-prompt chain for writing a blog post: research, outline, and draft, with handoff instructions.",
        "Write a chatbot script for an e-commerce store handling FAQ about shipping, returns, and order tracking.",
        "Design an AI image generation prompt for a cinematic cyberpunk cityscape at night, neon lighting.",
        "Create a Make.com scenario that sends a daily weather report to WhatsApp using OpenWeather and Twilio.",
    ],
}

# Category -> generated prompt list mapping (the actual prompt lists)
PROMPT_LISTS = {
    "Content Writing & Blogging": content_writing,
    "Social Media Marketing": social,
    "Copywriting & Sales": copywriting,
    "Coding & Development": coding,
    "Business & Entrepreneurship": business,
    "Digital Marketing & Advertising": marketing,
    "Productivity & Life": productivity,
    "Education & Learning": education,
    "Design & Creative": design,
    "AI Specific & Automation": ai_auto,
}

# Category -> target count
TARGET_COUNTS = {
    "Content Writing & Blogging": 150,
    "Social Media Marketing": 150,
    "Copywriting & Sales": 100,
    "Coding & Development": 150,
    "Business & Entrepreneurship": 100,
    "Digital Marketing & Advertising": 100,
    "Productivity & Life": 100,
    "Education & Learning": 100,
    "Design & Creative": 50,
    "AI Specific & Automation": 50,
}

# Ensure each category has exactly its target count (pad with fillers if needed)
final_prompts = []
for cat_name in PROMPT_LISTS:
    target = TARGET_COUNTS[cat_name]
    cat_list = PROMPT_LISTS[cat_name]
    # Remove duplicates while preserving order
    seen = set()
    unique_list = []
    for p in cat_list:
        if p not in seen:
            seen.add(p)
            unique_list.append(p)
    # If short, add fillers
    fillers = FILLERS.get(cat_name, [])
    idx = 0
    while len(unique_list) < target and idx < len(fillers):
        if fillers[idx] not in seen:
            unique_list.append(fillers[idx])
            seen.add(fillers[idx])
        idx += 1
    # If still short (unlikely), append generic numbered prompts
    while len(unique_list) < target:
        unique_list.append(f"[{cat_name}] Custom AI prompt #{len(unique_list)+1}: Design a detailed use case for AI in {cat_name.lower()}.")
    final_prompts.append((cat_name, unique_list[:target]))

# --- PDF Generation ---
output_path = r"C:\Users\Heman\ai-blog\1000_AI_Prompts_Bundle.pdf"

doc = SimpleDocTemplate(
    output_path,
    pagesize=A4,
    leftMargin=0.7*inch,
    rightMargin=0.7*inch,
    topMargin=0.7*inch,
    bottomMargin=0.7*inch,
    title="1000+ AI Prompts Bundle",
    author="Velqor - AI Master",
)

styles = getSampleStyleSheet()
title_style = ParagraphStyle(
    'TitleStyle',
    parent=styles['Title'],
    fontSize=24,
    textColor=colors.HexColor('#f97316'),
    spaceAfter=12,
    alignment=TA_CENTER,
)
subtitle_style = ParagraphStyle(
    'Subtitle',
    parent=styles['Normal'],
    fontSize=12,
    textColor=colors.HexColor('#475569'),
    alignment=TA_CENTER,
    spaceAfter=20,
)
cat_style = ParagraphStyle(
    'Category',
    parent=styles['Heading2'],
    fontSize=15,
    textColor=colors.white,
    backColor=colors.HexColor('#f97316'),
    borderPadding=(6, 8, 6, 8),
    spaceBefore=18,
    spaceAfter=10,
)
prompt_style = ParagraphStyle(
    'Prompt',
    parent=styles['Normal'],
    fontSize=10,
    leading=14,
    textColor=colors.HexColor('#1e293b'),
    leftIndent=14,
    spaceAfter=5,
)

story = []
story.append(Paragraph("1000+ AI Prompts Bundle", title_style))
story.append(Paragraph("Ready-to-use prompts for Content, Social Media, Coding, Business, Marketing & More", subtitle_style))
story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#f97316'), spaceAfter=10))
story.append(Paragraph("Created by <b>Velqor</b> — AI MASTER | For Digital Marketing, Passive Income & Productivity", styles['Normal']))
story.append(Spacer(1, 12))

total = 0
for cat_name, prompts in final_prompts:
    story.append(Paragraph(f"{cat_name} ({len(prompts)} prompts)", cat_style))
    items = []
    for i, p in enumerate(prompts, 1):
        items.append(Paragraph(f"{i}. {p}", prompt_style))
    story.append(ListFlowable(items, bulletType='bullet', start='circle', leftIndent=10, bulletFontSize=8, spaceAfter=2))
    total += len(prompts)

story.append(Spacer(1, 16))
story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#f97316'), spaceBefore=10, spaceAfter=10))
story.append(Paragraph(f"<b>Total Prompts: {total}</b>", styles['Normal']))
story.append(Paragraph("Copy any prompt and paste into your favorite AI tool (ChatGPT, Claude, Gemini, etc.) to get instant results.", styles['Normal']))
story.append(Paragraph("Visit: aimasterblog.in | Follow: @aimasterblog", styles['Normal']))

doc.build(story)
print(f"PDF created successfully at: {output_path}")
print(f"Total prompts included: {total}")