import { siteConfig } from "@/config/site";

/** Minimal footer used instead of the site footer on the landing page. */
export function DokanFooter() {
  return (
    <footer className="bg-background py-8 border-t border-border">
      <div className="container mx-auto text-center text-sm text-muted-foreground">
        <div className="font-bangla-display font-bold text-lg text-foreground mb-2">{siteConfig.name}</div>
        <p>
          © {new Date().getFullYear()} {siteConfig.name} — সর্বস্বত্ব সংরক্ষিত
        </p>
      </div>
    </footer>
  );
}
