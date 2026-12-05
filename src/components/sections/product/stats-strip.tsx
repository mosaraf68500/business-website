import { MotionDiv } from "@/components/shared/motion";

export interface ProductStat {
  value: string;
  label: string;
}

/** Bordered four-up row of headline numbers below the product hero. */
export function ProductStatsStrip({ stats }: { stats: ProductStat[] }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 border-y border-border bg-muted/30">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <MotionDiv
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-heading text-3xl md:text-4xl font-bold text-accent mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
