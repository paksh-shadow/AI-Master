import { Analytics } from '@vercel/analytics/react';
import Script from 'next/script';

// Dynamic metadata for all routes - handles both post pages and blog listing
export async function generateMetadata({
  params,
}) {
  // Blog post page
  if (params?.slug) {
    const { getPostBySlug } = await import('@/lib/posts');
    const post = getPostBySlug(params.slug);

    if (post) {
      const cs = {
        "AI Tools":   { accent: "#f97316", bg: "rgba(249,115,22,0.12)" },
        Tutorials:    { accent: "#22d3ee", bg: "rgba(34,211,238,0.12)" },
        "AI Agents":  { accent: "#f472b6", bg: "rgba(244,114,182,0.12)" },
        "Cyber Security": { accent: "#e11d48", bg: "rgba(225,29,72,0.12)" },
        "Deep Dive":    { accent: "#a78bfa", bg: "rgba(167,139,250,0.12)" },
        "AI Business":{ accent: "#f97316", bg: "rgba(249,115,22,0.12)" },
        Education:    { accent: "#34d399", bg: "rgba(52,211,153,0.12)" },
      }[post.category] || { accent: "#f97316", bg: "rgba(249,115,22,0.12)" };

      return {
        title: `${post.title} | AI MASTER`,
        description: post.excerpt || (post.content ? post.content.substring(0, 200) : ""),
        openGraph: {
          title: post.title,
          description: post.excerpt || (post.content ? post.content.substring(0, 200) : ""),
          url: `https://aimasterblog.in/blog/${post.slug}`,
          images: post.cover && post.cover.includes('.') ? [`https://aimasterblog.in/blogs/${post.cover}`] : undefined,
        },
        twitter: {
          card: "summary_large_image",
          title: post.title,
          description: post.excerpt || (post.content ? post.content.substring(0, 200) : ""),
          image: post.cover && post.cover.includes('.') ? `https://aimasterblog.in/blogs/${post.cover}` : undefined,
        },
      };
    }
  }

  // Blog listing page (homepage and /blog)
  return {
    title: "AI MASTER - Blog",
    description: "Latest AI tools, tutorials, and guides — read articles on AI Master Blog",
    openGraph: {
      title: "AI Master - Blog",
      description: "Latest AI tools, tutorials, and guides — read articles on AI Master Blog",
      url: "https://aimasterblog.in/blog",
    },
    twitter: {
      card: "summary_large_image",
      title: "AI Master - Blog",
      description: "Latest AI tools, tutorials, and guides — read articles on AI Master Blog",
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="n5mvpFVWwTDSVwOa1opgQ9f6yqtp4sCKYbhmUweGgpQ" />
        <Script
          src="/nap5k-script.js"
          strategy="afterInteractive"
        />
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-Y9XB5WXDL2" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Y9XB5WXDL2');
          `}
        </Script>
        {process.env.NEXT_PUBLIC_ENABLE_EZOIC === 'true' && (
          <Script
            src="//www.ezojs.com/ezoic/sa.min.js"
            strategy="afterInteractive"
          />
        )}
        {/* BIEA Verification Script */}
        <Script
          data-cfasync="false"
          src="https://bicea.org/14/6c62a656e483fbfc354c4d4bc6d44329"
          strategy="afterInteractive"
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}