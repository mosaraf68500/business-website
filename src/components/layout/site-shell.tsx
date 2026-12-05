import type { ReactNode } from "react";

import { FloatingContact } from "@/components/layout/floating-contact";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

/** Standard page chrome: fixed navbar, page content, footer, floating contact. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
