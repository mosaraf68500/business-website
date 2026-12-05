"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/shared/logo";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";
import { siteSettings } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  mainNav,
  productLinks,
  serviceLinks,
  type MegaMenuType,
  type MenuLink,
} from "@/config/navigation";
import { cn } from "@/lib/utils";

const linkUnderline =
  "relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full";

const getMegaLinks = (type: MegaMenuType) => (type === "services" ? serviceLinks : productLinks);

function MegaMenuCard({ item, onClose }: { item: MenuLink; onClose: () => void }) {
  const Icon = item.icon;
  return (
    <Link href={item.href} onClick={onClose}>
      <div className="group flex items-start gap-3 p-3 rounded-xl hover:bg-accent/5 transition-colors">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
          <Icon size={18} className="text-accent group-hover:text-accent-foreground transition-colors" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold group-hover:text-accent transition-colors">{item.title}</p>
          <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{item.desc}</p>
        </div>
      </div>
    </Link>
  );
}

function MobileMenuLink({ item, onClose }: { item: MenuLink; onClose: () => void }) {
  const Icon = item.icon;
  return (
    <Link href={item.href} onClick={onClose}>
      <div className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-accent/5 transition-colors">
        <div className="w-8 h-8 rounded-md bg-accent/10 flex items-center justify-center flex-shrink-0">
          <Icon size={14} className="text-accent" />
        </div>
        <div>
          <p className="text-sm font-medium">{item.title}</p>
          <p className="text-xs text-muted-foreground">{item.desc}</p>
        </div>
      </div>
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<MegaMenuType | null>(null);
  const [mobileMega, setMobileMega] = useState<MegaMenuType | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pathname = usePathname();

  // Close menus on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setMobileMega(null);
    setActiveMega(null);
  }, [pathname]);

  // Lock page scroll behind the full-screen mobile menu; Esc closes it.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setActiveMega(null);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMega = (type: MegaMenuType) => {
    clearTimeout(closeTimer.current);
    setActiveMega(type);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveMega(null), 200);
  };
  const closeMega = () => setActiveMega(null);
  const closeMobile = () => {
    setMobileOpen(false);
    setMobileMega(null);
  };

  const elevated = scrolled || activeMega;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-3 px-4 transition-all duration-300">
      <div
        className={cn(
          "container mx-auto flex items-center justify-between py-2.5 px-6 rounded-full transition-all duration-300",
          elevated
            ? "bg-background/95 backdrop-blur-xl shadow-lg border border-border/50"
            : "bg-background/80 backdrop-blur-md shadow-md border border-border/30",
        )}
      >
        <Link href="/" className="flex items-center flex-shrink-0">
          <Logo className="h-9 sm:h-10 lg:h-12" />
        </Link>

        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {mainNav.map((item) =>
            item.megaType ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => openMega(item.megaType!)}
                onMouseLeave={scheduleClose}
              >
                <button
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-accent transition-colors",
                    linkUnderline,
                  )}
                  onClick={() => setActiveMega(activeMega === item.megaType ? null : item.megaType!)}
                  aria-expanded={activeMega === item.megaType}
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={cn("transition-transform duration-200", activeMega === item.megaType && "rotate-180")}
                  />
                </button>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={cn("text-sm font-medium text-muted-foreground hover:text-accent transition-colors", linkUnderline)}
              >
                {item.label}
              </Link>
            ),
          )}
          <Button
            asChild
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20"
          >
            <Link href="/book-call">Get a Quote</Link>
          </Button>
        </div>

        <button
          className="lg:hidden text-foreground w-11 h-11 -mr-2 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {activeMega && (
          <motion.div
            key={activeMega}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-[calc(100%-4px)] px-4 hidden lg:block"
            onMouseEnter={() => openMega(activeMega)}
            onMouseLeave={scheduleClose}
          >
            <div className="container mx-auto bg-background rounded-2xl border border-border shadow-2xl shadow-foreground/5">
              <div className="px-6 py-8">
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-8">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground/60 font-semibold mb-4 px-1">
                      {activeMega === "services" ? "Core Services" : "Our Products"}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {getMegaLinks(activeMega).map((link) => (
                        <MegaMenuCard key={link.title} item={link} onClose={closeMega} />
                      ))}
                    </div>
                  </div>
                  <div className="col-span-4 border-l border-border pl-8 flex flex-col justify-center">
                    <div className="rounded-xl bg-accent/5 border border-accent/15 p-4">
                      <p className="text-sm font-heading font-bold mb-1">Need a Custom Solution?</p>
                      <p className="text-xs text-muted-foreground mb-3">Let&apos;s discuss your unique requirements.</p>
                      <Link
                        href="/book-call"
                        onClick={closeMega}
                        className="inline-flex items-center text-xs font-semibold text-accent hover:underline"
                      >
                        Get a Free Quote <ArrowRight size={12} className="ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 -z-10 pt-[84px] overflow-y-auto overscroll-contain bg-background"
          >
            <div className="container mx-auto flex flex-col gap-1 px-6 pt-4 pb-28 min-h-full">
              {mainNav.map((item) =>
                item.megaType ? (
                  <div key={item.label}>
                    <button
                      onClick={() => setMobileMega(mobileMega === item.megaType ? null : item.megaType!)}
                      className="flex items-center justify-between w-full text-lg font-semibold text-foreground hover:text-accent transition-colors py-3 border-b border-border/60"
                      aria-expanded={mobileMega === item.megaType}
                    >
                      {item.label}
                      <ChevronDown
                        size={16}
                        className={cn("transition-transform duration-200", mobileMega === item.megaType && "rotate-180")}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileMega === item.megaType && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-2 pb-2 space-y-1">
                            {getMegaLinks(item.megaType!).map((link) => (
                              <MobileMenuLink key={link.title} item={link} onClose={closeMobile} />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMobile}
                    className={cn(
                      "text-lg font-semibold hover:text-accent transition-colors py-3 border-b border-border/60",
                      pathname === item.href ? "text-accent" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <div className="mt-auto pt-8 space-y-3">
                <Button asChild size="lg" className="bg-accent text-accent-foreground w-full h-12">
                  <Link href="/book-call" onClick={closeMobile}>
                    Get a Free Quote
                  </Link>
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={siteSettings.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-12 rounded-md bg-[#25D366] text-white font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon size={18} /> WhatsApp
                  </a>
                  <a
                    href={`tel:${siteSettings.phone.replace(/[^+\d]/g, "")}`}
                    className="h-12 rounded-md border-2 border-border font-semibold text-sm flex items-center justify-center gap-2 hover:border-accent hover:text-accent transition-colors"
                  >
                    <Phone size={18} /> Call Us
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
