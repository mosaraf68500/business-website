import Link from "next/link";
import { Check, X } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PricingPlan } from "@/types/content";

/**
 * How a plan's `period` is rendered next to its price. The three product pages
 * of the original site each use a slightly different variant:
 *
 * - `"slash"`  – inline after the price, prefixed with "/ " (eCommerce): `৳25,000 / one-time`
 * - `"plain"`  – inline after the price, no prefix, omitted when empty (AI Chatbot)
 * - `"below"`  – on its own line under the price in smaller text (e.g. custom eCommerce)
 */
export type PricingPeriodStyle = "slash" | "plain" | "below";

export interface PricingCta {
  label: string;
  href: string;
}

export interface PricingSectionProps {
  /** Plans to render (usually from `getPricingPlans(product)`), in display order. */
  plans: PricingPlan[];
  /**
   * Shows the spinner instead of the cards. The original fetched plans on the
   * client; keep this for a future client-side data source. When `false` and
   * `plans` is empty the grid simply renders empty (original behaviour).
   */
  loading?: boolean;
  /** Section anchor id – hero "View Pricing" buttons link to `#pricing`. */
  id?: string;
  /** Extra classes for the `<section>`, e.g. `"bg-muted/40"` for a tinted background. */
  className?: string;
  /** Small pill label above the heading. */
  eyebrow?: string;
  /** Heading text before the accent-coloured part, e.g. `"Choose Your"`. */
  title?: string;
  /** Accent-coloured last part of the heading, e.g. `"Plan"`. */
  highlight?: string;
  /** Sub-heading paragraph. */
  description?: string;
  periodStyle?: PricingPeriodStyle;
  /** Button shown at the bottom of every card. */
  cta?: PricingCta;
  /** Render the "Need a custom plan? Contact us…" note under the cards. */
  showCustomPlanNote?: boolean;
}

const DEFAULT_CTA: PricingCta = { label: "Get Started", href: "/book-call" };

/**
 * Product pricing grid used on all product pages:
 * section heading, 3-column plan cards (highlighted plan scaled up with a badge),
 * feature check-lists and a CTA per plan.
 */
export function PricingSection({
  plans,
  loading = false,
  id = "pricing",
  className,
  eyebrow = "Pricing",
  title = "Choose Your",
  highlight = "Plan",
  description = "Transparent pricing with no hidden fees. Pick the plan that fits your business and scale as you grow.",
  periodStyle = "slash",
  cta = DEFAULT_CTA,
  showCustomPlanNote = true,
}: PricingSectionProps) {
  return (
    <section id={id} className={cn("py-16 sm:py-20 lg:py-24", className)}>
      <div className="container mx-auto">
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
            {eyebrow}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            {title} <span className="text-accent">{highlight}</span>
          </h2>
          {description && <p className="text-muted-foreground max-w-2xl mx-auto">{description}</p>}
        </MotionDiv>

        <div className="grid md:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-3 flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
          ) : (
            plans.map((plan, index) => (
              <PricingCard key={plan.planName} plan={plan} index={index} periodStyle={periodStyle} cta={cta} />
            ))
          )}
        </div>

        {showCustomPlanNote && (
          <p className="text-center text-xs text-muted-foreground mt-8">
            Need a custom plan?{" "}
            <Link href="/contact" className="text-accent hover:underline font-semibold">
              Contact us
            </Link>{" "}
            for a tailored quote.
          </p>
        )}
      </div>
    </section>
  );
}

interface PricingCardProps {
  plan: PricingPlan;
  index: number;
  periodStyle: PricingPeriodStyle;
  cta: PricingCta;
}

function PricingCard({ plan, index, periodStyle, cta }: PricingCardProps) {
  const highlighted = Boolean(plan.isHighlighted);

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12 }}
      className={cn(
        "relative rounded-2xl border p-6 flex flex-col",
        highlighted ? "border-accent bg-accent/5 shadow-xl shadow-accent/10 scale-[1.02]" : "border-border bg-card",
      )}
    >
      {highlighted && plan.badgeText && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold">
          {plan.badgeText}
        </span>
      )}

      <div className="mb-6">
        <h3 className="font-heading font-bold text-lg mb-1">{plan.planName}</h3>
        <p className="text-xs text-muted-foreground mb-4">{plan.description}</p>
        <div className="flex items-baseline gap-1">
          <span className="font-heading text-4xl font-black text-accent">{plan.price}</span>
          {periodStyle === "slash" && plan.period && (
            <span className="text-xs text-muted-foreground">/ {plan.period}</span>
          )}
          {periodStyle === "plain" && plan.period && <span className="text-xs text-muted-foreground">{plan.period}</span>}
        </div>
        {periodStyle === "below" && <span className="text-xs text-muted-foreground">{plan.period}</span>}
      </div>

      <div className="space-y-3 flex-1 mb-6">
        {plan.features.map((feature) => (
          <div key={feature.text} className="flex items-center gap-2.5">
            {feature.included ? (
              <Check size={14} className="text-accent flex-shrink-0" />
            ) : (
              <X size={14} className="text-muted-foreground/30 flex-shrink-0" />
            )}
            <span className={cn("text-sm", !feature.included && "text-muted-foreground/50")}>{feature.text}</span>
          </div>
        ))}
      </div>

      <Button
        asChild
        className={
          highlighted
            ? "bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20 w-full"
            : "bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground w-full"
        }
      >
        <Link href={cta.href}>{cta.label}</Link>
      </Button>
    </MotionDiv>
  );
}
