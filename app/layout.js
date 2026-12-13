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
        {/* Ezoic Integration Script */}
        <Script
          src="//www.ezojs.com/ezoic/sa.min.js"
          strategy="afterInteractive"
        />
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