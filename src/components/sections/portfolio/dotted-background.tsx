import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Decorative hero backdrop: optional blurred blobs (children) plus a faint dot grid. */
export function DottedBackground({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <div className={cn("absolute inset-0 -z-10", className)}>
      {children}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, hsl(var(--accent)) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
    </div>
  );
}
