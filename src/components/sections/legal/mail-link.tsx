import { siteSettings } from "@/config/site";

/** Inline accent `mailto:` link to the site's contact email. */
export function MailLink({ email = siteSettings.email }: { email?: string }) {
  return (
    <a href={`mailto:${email}`} className="text-accent hover:underline font-medium">
      {email}
    </a>
  );
}
