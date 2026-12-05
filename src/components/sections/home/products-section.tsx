import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { getStartingPrice } from "@/data/pricing";
import { products } from "@/data/products/catalog";
import type { PricingProduct } from "@/types/content";

import { SectionBadge } from "./section-badge";

/**
 * "Products That Power Growth": compact product cards from the catalogue.
 * Grid on desktop, swipeable snap carousel on mobile so six products
 * don't turn into one very long scroll.
 */
export async function ProductsSection() {
  const items = await Promise.all(
    products.map(async (p) => ({ ...p, from: await getStartingPrice(p.slug as PricingProduct) })),
  );

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">
        <MotionDiv
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionBadge>Our Products</SectionBadge>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            Products That <span className="text-accent">Power Growth</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-lg">
            Ready-to-launch solutions with clear, upfront pricing.
          </p>
        </MotionDiv>

        <div className="-mx-4 px-4 md:mx-0 md:px-0 flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((product) => (
            <Link
              key={product.slug}
              href={product.href}
              className="group snap-start shrink-0 w-[82%] sm:w-[60%] md:w-auto rounded-2xl bg-card border border-border p-6 flex flex-col hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white text-accent transition-colors">
                  <product.icon size={22} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading text-lg font-bold leading-tight">{product.title}</h3>
                  {product.from && <p className="text-sm font-semibold text-accent mt-1">{product.from}</p>}
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-4">{product.desc}</p>
              <ul className="space-y-2 mb-5 flex-1">
                {product.features.slice(0, 3).map((f) => (
                  <li key={f.text} className="flex items-center gap-2 text-sm text-foreground/80">
                    <Check size={15} className="text-accent shrink-0" />
                    {f.text}
                  </li>
                ))}
              </ul>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                View details
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
        <p className="md:hidden text-center text-xs text-muted-foreground mt-2">Swipe to see all {items.length} products →</p>
      </div>
    </section>
  );
}
