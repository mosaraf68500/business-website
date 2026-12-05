import { MotionDiv } from "@/components/shared/motion";
import { techStack, type TechItem } from "@/data/tech-stack";

function TechChip({ tech }: { tech: TechItem }) {
  return (
    <div className="flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-xl bg-card border border-border hover:border-accent/30 hover:shadow-md transition-all">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={tech.icon} alt="" className="w-8 h-8" loading="lazy" />
      <span className="text-base font-medium whitespace-nowrap">{tech.name}</span>
    </div>
  );
}

function EdgeFades() {
  return (
    <>
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
    </>
  );
}

/** One marquee row. Content is doubled and shifted by exactly -50%, so the loop is seamless at any width. */
function MarqueeRow({ items, reverse, duration }: { items: TechItem[]; reverse?: boolean; duration: number }) {
  // Repeat the set so one copy is always wider than the widest viewport.
  const base = [...items, ...items];
  const track = [...base, ...base];
  return (
    <div className="relative">
      <EdgeFades />
      <MotionDiv
        className="flex w-max gap-4 pr-4"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ x: { repeat: Infinity, repeatType: "loop", duration, ease: "linear" } }}
      >
        {track.map((tech, i) => (
          <TechChip key={`${tech.name}-${i}`} tech={tech} />
        ))}
      </MotionDiv>
    </div>
  );
}

/** "Our Tech Stack" – two marquee rows with different technologies, scrolling in opposite directions. */
export function TechStackSection() {
  const half = Math.ceil(techStack.length / 2);
  const rowA = techStack.slice(0, half);
  const rowB = techStack.slice(half);

  return (
    <section className="py-16 sm:py-20 lg:py-24 overflow-hidden" aria-label="Technologies we use">
      <div className="container mx-auto mb-10">
        <MotionDiv
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4 border border-accent/10">
            Our Tech Stack
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            Technologies We <span className="text-accent">Master</span>
          </h2>
        </MotionDiv>
      </div>

      <div className="space-y-4">
        <MarqueeRow items={rowA} duration={40} />
        <MarqueeRow items={rowB} duration={45} reverse />
      </div>
    </section>
  );
}
