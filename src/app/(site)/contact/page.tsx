import { ContactForm } from "@/components/sections/contact/contact-form";
import { ContactHero } from "@/components/sections/contact/contact-hero";
import { ContactHighlights } from "@/components/sections/contact/contact-highlights";
import { ContactInfo } from "@/components/sections/contact/contact-info";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact Us — Get a Free Quote",
  description:
    "Get in touch with MS Web Solution for web development, software, digital marketing, and design services. Request a free quote or schedule a consultation today.",
  path: "/contact",
  keywords: "contact MS Web Solution, get a quote, IT services, web development contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactHighlights />
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
