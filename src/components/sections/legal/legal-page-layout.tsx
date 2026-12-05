import type { ReactNode } from "react";

import { LegalContent } from "./legal-content";
import { LegalHero } from "./legal-hero";
import type { LegalSection } from "./types";

export type { LegalSection } from "./types";

interface LegalPageLayoutProps {
  title: string;
  /** Human-readable date, e.g. "February 26, 2026". */
  lastUpdated: string;
  /** Icon element shown next to the title (24px lucide icon). */
  icon: ReactNode;
  sections: LegalSection[];
}

/** Shared layout for Privacy Policy / Terms of Service style pages. */
export function LegalPageLayout({ title, lastUpdated, icon, sections }: LegalPageLayoutProps) {
  return (
    <>
      <LegalHero title={title} lastUpdated={lastUpdated} icon={icon} />
      <LegalContent sections={sections} />
    </>
  );
}
