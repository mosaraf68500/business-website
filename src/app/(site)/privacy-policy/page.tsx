import { Shield } from "lucide-react";

import { LegalPageLayout, type LegalSection } from "@/components/sections/legal/legal-page-layout";
import { MailLink } from "@/components/sections/legal/mail-link";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}. Learn how we collect, use, and protect your personal information.`,
  path: "/privacy-policy",
});

const sections: LegalSection[] = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    content: (
      <p>
        We collect information you provide directly, such as your name, email address, phone number, and company name
        when you fill out contact forms, book a call, or request a quote. We also automatically collect certain
        technical data including IP address, browser type, and usage patterns through cookies and analytics tools.
      </p>
    ),
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    content: (
      <>
        <p>We use collected information to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Respond to your inquiries and provide requested services</li>
          <li>Schedule and manage meetings and consultations</li>
          <li>Send project updates and relevant communications</li>
          <li>Improve our website and services</li>
          <li>Comply with legal obligations</li>
        </ul>
      </>
    ),
  },
  {
    id: "data-sharing",
    title: "Data Sharing",
    content: (
      <p>
        We do not sell or rent your personal information to third parties. We may share data with trusted service
        providers who assist in operating our website and delivering services, subject to confidentiality agreements.
      </p>
    ),
  },
  {
    id: "data-security",
    title: "Data Security",
    content: (
      <p>
        We implement industry-standard security measures to protect your personal information, including encryption,
        secure servers, and access controls. However, no method of transmission over the internet is 100% secure.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    content: (
      <p>
        Our website uses cookies and similar technologies to enhance your browsing experience, analyze site traffic,
        and personalize content. You can control cookie preferences through your browser settings.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your Rights",
    content: (
      <p>
        You have the right to access, correct, or delete your personal data. You may also opt out of marketing
        communications at any time. To exercise these rights, contact us at <MailLink />.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated
        revision date.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact Us",
    content: (
      <p>
        If you have questions about this Privacy Policy, please contact us at <MailLink />.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="February 26, 2026"
      icon={<Shield size={24} />}
      sections={sections}
    />
  );
}
