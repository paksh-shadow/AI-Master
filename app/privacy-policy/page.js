import LegalLayout from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: `Learn how ${siteConfig.name} collects, uses, and protects your information.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="December 30, 2026">
      <p>
        At {siteConfig.name}, your privacy is important to us. This Privacy Policy explains what
        information we collect when you visit {siteConfig.url} and how we use it.
      </p>

      <h2>1. Information We Collect</h2>
      <ul>
        <li>
          <strong>Personal information:</strong> your name and email address, only if you
          contact us voluntarily.
        </li>
        <li>
          <strong>Log data:</strong> IP address, browser type, device, pages visited, and time
          spent, collected automatically.
        </li>
        <li>
          <strong>Cookies:</strong> small files stored on your device to improve your experience
          and measure traffic.
        </li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To operate and improve our website and content.</li>
        <li>To respond to your messages and support requests.</li>
        <li>To analyze traffic and understand how readers use the site.</li>
        <li>To show relevant advertising, where applicable.</li>
      </ul>

      <h2>3. Cookies and Third-Party Services</h2>
      <p>
        We use third-party services such as Google Analytics and Vercel Analytics, and may use
        Google AdSense. These services may use cookies to collect information about your visits
        to this and other websites. Google uses cookies to serve ads based on your prior visits.
        You can opt out of personalized advertising by visiting Google Ads Settings. You can
        also disable cookies in your browser settings.
      </p>

      <h2>4. Payments and Digital Product Checkout (Topmate)</h2>
      <p>
        When you purchase a digital product (such as <em>The 1,000 AI Prompts Playbook</em>),
        checkout and payment processing are handled by <strong>Topmate</strong>, a third-party
        platform. {siteConfig.name} does not collect, process, or store your credit/debit card
        numbers, UPI PINs, or net-banking credentials. Please review Topmate&apos;s own privacy
        policy and terms during checkout. For download or corrupt-file assistance, email{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>

      <h2>5. Third-Party Links</h2>
      <p>
        Our site may contain links to other websites. We are not responsible for the privacy
        practices or content of those sites.
      </p>

      <h2>6. Data Security</h2>
      <p>
        We take reasonable steps to protect your information, but no method of transmission over
        the internet is 100% secure.
      </p>

      <h2>7. Children&apos;s Privacy</h2>
      <p>
        Our website is not directed to children under 13, and we do not knowingly collect
        personal information from them.
      </p>

      <h2>8. Your Rights</h2>
      <p>
        You may request access to, correction of, or deletion of your personal data by
        contacting us.
      </p>

      <h2>9. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be posted on this page
        with a new &quot;Last updated&quot; date.
      </p>

      <h2>10. Contact Us</h2>
      <p>
        If you have questions about this policy, email us at{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalLayout>
  );
}
