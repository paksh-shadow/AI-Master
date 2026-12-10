import { Analytics } from '@vercel/analytics/react';
import Script from 'next/script';

export const metadata = {
  title: "AI MASTER - AI Blog",
  description: "Best AI tools, tutorials, and AI earning guides for 2026-2027",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="n5mvpFVWwTDSVwOa1opgQ9f6yqtp4sCKYbhmUweGgpQ" />
        <meta name="monetag" content="49cea518a61aa42cd958da4f33edbeaf" />
        <script>(function(s){if(typeof document!=='undefined'){s.dataset.zone='12466853',s.src='https://nap5k.com/tag.min.js',[document.documentElement,document.body].filter(Boolean).pop().appendChild(document.createElement('script'))}})()</script>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-Y9XB5WXDL2" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Y9XB5WXDL2');
          `}
        </Script>
        {/* Ezoic Integration Script */}
        <Script
          src="//www.ezojs.com/ezoic/sa.min.js"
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