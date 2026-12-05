"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

import { whatsappLink } from "./contact";

const INITIAL_BUBBLE_MS = 8000;
const BUBBLE_INTERVAL_MS = 25000;
const BUBBLE_VISIBLE_MS = 6000;

/**
 * Pulsing WhatsApp button (bottom-right) with a chat bubble that re-appears
 * every 25s until the visitor dismisses it.
 */
export function DokanFloatingWhatsApp() {
  const [bubbleVisible, setBubbleVisible] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setBubbleVisible(false), INITIAL_BUBBLE_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (dismissed) return;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setBubbleVisible(true);
      hideTimer = setTimeout(() => setBubbleVisible(false), BUBBLE_VISIBLE_MS);
    }, BUBBLE_INTERVAL_MS);
    return () => {
      clearInterval(interval);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [dismissed]);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {bubbleVisible && !dismissed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ type: "spring", damping: 18 }}
            className="bg-card border border-border rounded-2xl rounded-br-sm shadow-2xl p-3 pr-8 max-w-[260px] relative"
          >
            <button
              type="button"
              onClick={() => {
                setBubbleVisible(false);
                setDismissed(true);
              }}
              className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground"
              aria-label="Close"
            >
              <X size={11} />
            </button>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">অনলাইন · এখনই রিপ্লাই</span>
            </div>
            <p className="text-xs font-bangla-display leading-snug">
              👋 হাই! ফ্রি কনসালটেশন চান? এখনই WhatsApp এ মেসেজ দিন — ২ মিনিটে রিপ্লাই!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex flex-col gap-2.5">
        <motion.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-green-500 text-white flex items-center justify-center shadow-2xl shadow-green-500/40"
          aria-label="WhatsApp"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          animate={{
            boxShadow: [
              "0 10px 30px hsl(142 76% 36% / 0.4)",
              "0 10px 40px hsl(142 76% 36% / 0.7)",
              "0 10px 30px hsl(142 76% 36% / 0.4)",
            ],
          }}
          transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
        >
          <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center border-2 border-background">
            1
          </span>
          <MessageCircle size={26} className="relative z-10" strokeWidth={2.4} />
        </motion.a>
      </div>
    </div>
  );
}
