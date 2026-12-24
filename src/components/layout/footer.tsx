import Link from "next/link";
import { ArrowRight, Facebook, Globe, Instagram, Linkedin, Mail, Phone, Twitter } from "lucide-react";

import { Logo } from "@/components/shared/logo";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";
import { Reveal } from "@/components/shared/reveal";
import { MotionDiv } from "@/components/shared/motion";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { footerQuickLinks, footerServiceLinks } from "@/config/navigation";
import { products } from "@/data/products/catalog";
import { siteSettings } from "@/config/site";

const socials = [
  { icon: Facebook, url: siteSettings.facebookUrl, label: "Facebook" },
  { icon: Twitter, url: siteSettings.twitterUrl, label: "Twitter" },
  { icon: Linkedin, url: siteSettings.linkedinUrl, label: "LinkedIn" },
  { icon: Instagram, url: siteSettings.instagramUrl, label: "Instagram" },
].filter((s) => s.url);

const productFooterLinks = products.map((p) => ({ label: p.title, href: p.href }));
const telHref = `tel:${siteSettings.phone.replace(/[^+\d]/g, "")}`;

function FooterLinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-3 text-sm">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            className="text-white/65 hover:text-accent-bright transition-colors flex items-center gap-1 group py-0.5"
          >
            <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="bg-foreground text-white/80 pt-20 pb-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 lg:gap-8 mb-16">
          <Reveal className="col-span-2 lg:col-span-3">
            <div className="mb-5">
              <Logo variant="light" className="h-10" />
            </div>
            <p className="text-sm leading-relaxed text-white/65 mb-5">
              A fully remote web &amp; software studio. We build websites, online stores and AI tools for businesses worldwide.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Icon size={16} className="text-white/70" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white mb-5">Quick Links</h4>
            <FooterLinkList links={footerQuickLinks} />
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white mb-5">Services</h4>
            <FooterLinkList links={footerServiceLinks} />
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white mb-5">Products</h4>
            <FooterLinkList links={productFooterLinks} />
          </Reveal>

          <Reveal delay={0.25} className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h4 className="font-heading font-bold text-white mb-5">Get in Touch</h4>
            <div className="space-y-3 text-sm text-white/65 mb-6">
              <a href={`mailto:${siteSettings.email}`} className="flex items-start gap-3 hover:text-accent-bright transition-colors">
                <Mail size={16} className="mt-0.5 text-accent-bright flex-shrink-0" />
                {siteSettings.email}
              </a>
              <div className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 text-accent-bright flex-shrink-0" />
                <span>
                  <a href={telHref} className="hover:text-accent-bright transition-colors">
                    {siteSettings.phone}
                  </a>
                  <span className="block text-xs text-white/50 mt-0.5">
                    Call or{" "}
                    <a
                      href={siteSettings.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#25D366] hover:underline"
                    >
                      <WhatsAppIcon size={12} /> WhatsApp
                    </a>
                  </span>
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Globe size={16} className="mt-0.5 text-accent-bright flex-shrink-0" />
                {siteSettings.addressShort}
              </div>
            </div>
            <p className="text-xs text-white/60 mb-3 font-medium">Subscribe to our newsletter</p>
            <NewsletterForm />
          </Reveal>
        </div>

        <MotionDiv
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/55"
        >
          <span>© {new Date().getFullYear()} MS Web Solution. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </MotionDiv>
      </div>
    </footer>
  );
}
