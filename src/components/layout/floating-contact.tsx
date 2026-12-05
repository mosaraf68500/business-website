"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Headset, Mail, Phone, X } from "lucide-react";

import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";
import { siteSettings } from "@/config/site";
import { cn } from "@/lib/utils";

interface ContactAction {
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  href: string;
  color: string;
  newTab: boolean;
  /** Vertical slot relative to the main button: negative = above, positive = below. */
  slot: number;
}

const HIDDEN_PREFIXES = ["/manage-console", "/ecommerce-dokan"];
/** Distance in px between stacked buttons. */
const SLOT_GAP = 60;

const actions: ContactAction[] = [
  {
    label: "WhatsApp",
    icon: WhatsAppIcon,
    href: siteSettings.whatsappUrl,
    color: "bg-[#25D366] text-white",
    newTab: true,
    slot: -2,
  },
  {
    label: "Call Us",
    icon: Phone,
    href: `tel:${siteSettings.phone.replace(/[^+\d]/g, "")}`,
    color: "bg-accent text-accent-foreground",
    newTab: false,
    slot: -1,
  },
  {
    label: "Email",
    icon: Mail,
    href: `mailto:${siteSettings.email}`,
    color: "bg-[#EA4335] text-white",
    newTab: false,
    slot: 1,
  },
].filter((a) => a.href);

/**
 * Floating contact launcher pinned to the vertical centre of the right edge.
 * Clicking it fans out WhatsApp / Call / Email icon buttons above and below.
 * A separate scroll-to-top button sits at the bottom-right.
 */
export function FloatingContact() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (HIDDEN_PREFIXES.some((p) => pathname.startsWith(p))) return null;

  return (
    <>
      {/* Contact launcher — centre right */}
      <div ref={rootRef} className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-12 h-12 sm:w-14 sm:h-14">
        <AnimatePresence>
          {open &&
            actions.map((action, i) => {
              const Icon = action.icon;
              return (
                <motion.a
                  key={action.label}
                  href={action.href}
                  target={action.newTab ? "_blank" : undefined}
                  rel={action.newTab ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  aria-label={action.label}
                  initial={{ opacity: 0, y: 0, scale: 0.4 }}
                  animate={{ opacity: 1, y: action.slot * SLOT_GAP, scale: 1 }}
                  exit={{ opacity: 0, y: 0, scale: 0.4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24, delay: i * 0.03 }}
                  className="group absolute left-0 top-0 sm:left-1 sm:top-1 w-12 h-12"
                >
                  <span
                    className={cn(
                      "w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform",
                      action.color,
                    )}
                  >
                    <Icon size={22} />
                  </span>
                  <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-foreground text-background text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {action.label}
                  </span>
                </motion.a>
              );
            })}
        </AnimatePresence>

        <motion.button
          onClick={() => setOpen(!open)}
          className={cn(
            "relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-2xl flex items-center justify-center transition-colors",
            open ? "bg-foreground text-background" : "bg-accent text-accent-foreground shadow-accent/30",
          )}
          whileTap={{ scale: 0.9 }}
          aria-label={open ? "Close contact options" : "Contact us"}
          aria-expanded={open}
        >
          {!open && (
            <span className="hidden md:block absolute inset-0 rounded-full bg-accent/30 motion-safe:animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_3]" aria-hidden />
          )}
          <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.2 }} className="relative">
            {open ? <X size={22} /> : <Headset size={22} />}
          </motion.span>
        </motion.button>
      </div>

      {/* Scroll to top — bottom right */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed right-4 sm:right-6 bottom-6 z-40 w-11 h-11 rounded-full border border-border bg-card shadow-lg flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
