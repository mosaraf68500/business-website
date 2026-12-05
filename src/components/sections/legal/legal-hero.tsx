import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

interface LegalHeroProps {
  title: string;
  lastUpdated: string;
  icon: ReactNode;
}

export function LegalHero({ title, lastUpdated, icon }: LegalHeroProps) {
  return (
    <section className="relative pt-32 pb-16 sm:pb-20 lg:pb-24 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              {icon}
            </div>
            <div>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">{title}</h1>
              <p className="text-sm text-muted-foreground mt-1">Last updated: {lastUpdated}</p>
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
