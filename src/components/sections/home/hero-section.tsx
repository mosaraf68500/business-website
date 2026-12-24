import Link from "next/link";
import { ArrowRight, CircleCheck, Globe } from "lucide-react";

import { MotionDiv, MotionImg, MotionSpan } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { getSiteStats } from "@/data/stats";
import { getTrustedLogos } from "@/data/trusted-logos";

const highlights = [
  "Free consultation within 24h",
  "Transparent ৳ pricing",
  "Full source-code ownership",
  "Support on WhatsApp",
];

/** Countries we serve — shown until real client logos are added to `trusted-logos.ts`. */
const clientCountries = [
  { flag: "🇧🇩", name: "Bangladesh" },
  { flag: "🇬🇧", name: "United Kingdom" },
  { flag: "🇺🇸", name: "United States" },
  { flag: "🇦🇪", name: "UAE" },
  { flag: "🇸🇦", name: "Saudi Arabia" },
  { flag: "🇨🇦", name: "Canada" },
  { flag: "🇦🇺", name: "Australia" },
];

const statValue = (stats: Awaited<ReturnType<typeof getSiteStats>>, label: string) => {
  const stat = stats.find((s) => s.label === label);
  return stat ? `${stat.value}${stat.suffix}` : "";
};

/** Home hero: headline, CTAs, highlight list, hero image with floating stat cards and the "Trusted by" strip. */
export async function HeroSection() {
  const [logos, stats] = await Promise.all([getTrustedLogos(), getSiteStats()]);
  const projects = statValue(stats, "Projects Delivered");
  const clients = statValue(stats, "Happy Clients");
  const countries = statValue(stats, "Countries Served");

  return (
    <section className="relative flex items-center overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16 md:pt-36 lg:pt-40 lg:pb-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-bl from-accent/[0.06] via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[60%] bg-gradient-to-tr from-accent/[0.04] via-transparent to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, hsl(var(--accent)) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <MotionDiv
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <MotionSpan
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/[0.08] text-accent text-xs sm:text-sm font-semibold mb-6 border border-accent/15"
            >
              <Globe size={14} className="flex-shrink-0" />
              100% Remote · Serving Clients Worldwide
            </MotionSpan>

            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold leading-[1.08] mb-6 tracking-tight">
              Websites, Stores &amp; AI That{" "}
              <span className="text-accent">Grow Your Business</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              Custom websites, eCommerce stores, landing pages and AI chatbots — designed, built and supported 100% online,
              for businesses in Bangladesh and around the world.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground text-sm sm:text-base px-8 h-12 hover:bg-accent/90 group shadow-xl shadow-accent/20 w-full sm:w-auto"
              >
                <Link href="/book-call">
                  Start Your Project
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-sm sm:text-base px-8 h-12 border-border text-foreground hover:border-accent hover:text-accent hover:bg-accent/5 group w-full sm:w-auto"
              >
                <Link href="/portfolio">View Our Work</Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0">
              {highlights.map((text, i) => (
                <MotionDiv
                  key={text}
                  className="flex items-center gap-2.5 text-sm text-foreground/70"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <CircleCheck size={16} className="text-accent flex-shrink-0" />
                  {text}
                </MotionDiv>
              ))}
            </div>
          </MotionDiv>

          <MotionDiv
            className="relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative w-full max-w-lg mx-auto">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-accent/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-home.jpg"
                  alt="Digital workspace with holographic displays showing code and analytics"
                  width={1024}
                  height={1024}
                  className="w-full h-auto rounded-3xl"
                />
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              </div>

              <MotionDiv
                className="absolute -top-4 -right-4 bg-card rounded-2xl shadow-xl border border-border p-4 z-10"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <span className="text-accent font-bold text-sm">{projects}</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold">Projects</p>
                    <p className="text-xs text-muted-foreground">Delivered</p>
                  </div>
                </div>
              </MotionDiv>

              <MotionDiv
                className="absolute -bottom-4 -left-4 bg-card rounded-2xl shadow-xl border border-border p-4 z-10"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <span className="text-accent font-bold text-sm">{clients}</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold">Happy Clients</p>
                    <p className="text-xs text-muted-foreground">Worldwide</p>
                  </div>
                </div>
              </MotionDiv>
            </div>
          </MotionDiv>
        </div>

        <MotionDiv
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 pt-8 border-t border-border/50"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground/60 mb-5 font-medium text-center">
            {logos.length > 0 ? `Trusted by ${clients} companies worldwide` : `Clients in ${countries} countries`}
          </p>
          {logos.length === 0 && (
            <ul className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
              {clientCountries.map((c) => (
                <li
                  key={c.name}
                  className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground"
                >
                  <span aria-hidden>{c.flag}</span>
                  {c.name}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap justify-center gap-8 lg:gap-12 items-center">
            {logos.map((logo, i) =>
              logo.logoUrl ? (
                <MotionImg
                  key={logo.name}
                  src={logo.logoUrl}
                  alt={logo.name}
                  className="h-8 sm:h-10 w-auto opacity-80 hover:opacity-100 transition-opacity cursor-default"
                  loading="lazy"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.8, y: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ delay: 0.9 + i * 0.08 }}
                />
              ) : (
                // Text wordmark placeholder until real logo images are provided.
                <MotionSpan
                  key={logo.name}
                  className="font-heading text-lg sm:text-xl font-bold tracking-tight text-muted-foreground cursor-default whitespace-nowrap"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.8, y: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ delay: 0.9 + i * 0.08 }}
                >
                  {logo.name}
                </MotionSpan>
              ),
            )}
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
