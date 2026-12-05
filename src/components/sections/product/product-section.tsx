import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { ProductSectionHeading } from "./section-heading";

interface ProductSectionProps {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  /** Extra section classes, e.g. "bg-muted/40". */
  className?: string;
  headingClassName?: string;
  descriptionClassName?: string;
  children: ReactNode;
}

/** Standard product-page section: padded container with a centered heading. */
export function ProductSection({
  className,
  headingClassName,
  descriptionClassName,
  children,
  ...heading
}: ProductSectionProps) {
  return (
    <section className={cn("py-16 sm:py-20 lg:py-24", className)}>
      <div className="container mx-auto">
        <ProductSectionHeading
          {...heading}
          className={headingClassName}
          descriptionClassName={descriptionClassName}
        />
        {children}
      </div>
    </section>
  );
}
