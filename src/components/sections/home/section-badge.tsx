import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Small pill label shown above home page section headings ("Our Services", "Testimonials", …). */
export function SectionBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4 border border-accent/10",
        className,
      )}
    >
      {children}
    </span>
  );
}
