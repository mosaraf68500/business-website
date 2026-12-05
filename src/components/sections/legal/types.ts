import type { ReactNode } from "react";

export interface LegalSection {
  /** Anchor id used by the table of contents. */
  id: string;
  title: string;
  content: ReactNode;
}
