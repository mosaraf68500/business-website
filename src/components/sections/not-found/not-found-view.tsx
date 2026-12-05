"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, House, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

const spring = { type: "spring", stiffness: 100, damping: 30 } as const;
const slowSpring = { type: "spring", stiffness: 50, damping: 30 } as const;

/** Mouse-parallax 404 screen (rendered without the site chrome, like the original). */
export function NotFoundView() {
  const pathname = usePathname();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      setOffset({
        x: (event.clientX / window.innerWidth - 0.5) * 20,
        y: (event.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, hsl(var(--primary)), transparent 70%)" }}
          animate={{ x: offset.x * 0.5, y: offset.y * 0.5 }}
          transition={slowSpring}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, hsl(var(--accent)), transparent 70%)" }}
          animate={{ x: offset.x * -0.3, y: offset.y * -0.3 }}
          transition={slowSpring}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mb-6"
        >
          <motion.h1
            className="text-[10rem] sm:text-[14rem] font-black leading-none tracking-tighter"
            style={{
              background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            animate={{ x: offset.x * 0.15, y: offset.y * 0.15 }}
            transition={spring}
          >
            404
          </motion.h1>
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ x: offset.x * -0.1, y: offset.y * -0.1 }}
            transition={spring}
          >
            <Search size={80} className="text-muted-foreground/20 sm:size-[120px]" strokeWidth={1} />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4 mb-10"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Page not found</h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-md mx-auto leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>
          <p className="text-xs text-muted-foreground/60 font-mono">{pathname}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/">
              <House size={18} />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <Link href="/contact">
              <ArrowLeft size={18} />
              Contact Us
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
