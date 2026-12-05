import { FileText } from "lucide-react";

import { LegalPageLayout, type LegalSection } from "@/components/sections/legal/legal-page-layout";
import { MailLink } from "@/components/sections/legal/mail-link";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";

const company = siteConfig.name;

export const metadata = createMetadata({
  title: "Terms of Service",
  description: `Terms of Service for ${company}. Read our terms and conditions for using our services.`,
  path: "/terms-of-service",
});

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    content: (
      <p>
        By accessing or using the services provided by {company}, you agree to be bound by these Terms of Service. If
        you do not agree, please do not use our services.
      </p>
    ),
  },
  {
    id: "services",
    title: "Services",
    content: (
      <p>
        {company} provides IT services including but not limited to web development, UI/UX design, software
        development, digital marketing, graphics design, video editing, e-commerce solutions, and AI chatbot
        development. Service specifics are outlined in individual project agreements.
      </p>
    ),
  },
  {
    id: "client-obligations",
    title: "Client Obligations",
    content: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Provide accurate and complete information as required for service delivery</li>
        <li>Respond to communications in a timely manner</li>
        <li>Make payments according to agreed-upon terms</li>
        <li>Provide necessary access, materials, and approvals for project completion</li>
      </ul>
    ),
  },
  {
    id: "payment",
    title: "Payment Terms",
    content: (
      <p>
        Payment terms are specified in individual project proposals and invoices. Unless otherwise agreed, invoices
        are due within 15 days of issuance. Late payments may incur additional charges.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Intellectual Property",
    content: (
      <p>
        Upon full payment, clients receive ownership rights to deliverables as specified in the project agreement.{" "}
        {company} retains the right to showcase completed work in its portfolio unless otherwise agreed in writing.
      </p>
    ),
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    content: (
      <p>
        Both parties agree to keep confidential any proprietary information shared during the engagement. This
        obligation survives the termination of the service agreement.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    content: (
      <p>
        {company} shall not be liable for any indirect, incidental, or consequential damages arising from the use of
        our services. Our total liability shall not exceed the amount paid for the specific service in question.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Termination",
    content: (
      <p>
        Either party may terminate a service agreement with 30 days written notice. Upon termination, the client is
        responsible for payment of all work completed up to the termination date.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law",
    content: (
      <p>
        These terms are governed by the laws of Bangladesh. Any disputes shall be resolved through arbitration in
        Dhaka, Bangladesh.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <p>
        For questions about these Terms, contact us at <MailLink />.
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      lastUpdated="February 26, 2026"
      icon={<FileText size={24} />}
      sections={sections}
    />
  );
}
