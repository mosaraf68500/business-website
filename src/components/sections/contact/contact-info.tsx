import { Clock, Globe, Mail, MessageCircle, Phone, type LucideIcon } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { siteSettings } from "@/config/site";


interface ContactChannel {
  icon: LucideIcon;
  label: string;
  value: string;
  description: string;
}

const channels: ContactChannel[] = [
  { icon: Mail, label: "Email Us", value: siteSettings.email, description: "We reply within 24 hours" },
  { icon: Phone, label: "Hotline", value: siteSettings.phone, description: siteSettings.callHours },
  ...(siteSettings.whatsappUrl
    ? [
        {
          icon: MessageCircle,
          label: "WhatsApp",
          value: siteSettings.whatsappNumber,
          description: "Chat with us anytime",
        },
      ]
    : []),
  { icon: Globe, label: "Fully Remote", value: "We work online with clients worldwide", description: "No office visit needed — everything happens online" },
  { icon: Clock, label: "Working Hours", value: siteSettings.workingDays, description: siteSettings.weekend },
];

/** "Contact Information" sidebar: contact channels + quick-chat card. */
export function ContactInfo() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="space-y-8"
    >
      <div>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-2">Contact Information</h2>
        <p className="text-muted-foreground">Reach out through any of these channels.</p>
      </div>

      <div className="space-y-5">
        {channels.map(({ icon: Icon, label, value, description }, i) => (
          <MotionDiv
            key={label}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card hover:border-accent/30 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Icon size={20} className="text-accent" />
            </div>
            <div>
              <p className="text-sm font-semibold">{label}</p>
              <p className="text-sm text-foreground/80">{value}</p>
              {description && <p className="text-sm text-muted-foreground mt-0.5">{description}</p>}
            </div>
          </MotionDiv>
        ))}
      </div>

      <div className="rounded-xl border border-accent/20 bg-accent/5 p-5">
        <div className="flex items-center gap-3 mb-2">
          <MessageCircle size={20} className="text-accent" />
          <h4 className="font-heading font-bold text-sm">Prefer a Quick Chat?</h4>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          Schedule a free 30-minute consultation to discuss your project requirements.
        </p>
        <a
          href={`mailto:${siteSettings.email}`}
          className="inline-flex items-center text-xs font-semibold text-accent hover:underline"
        >
          Email Us →
        </a>
      </div>
    </MotionDiv>
  );
}
