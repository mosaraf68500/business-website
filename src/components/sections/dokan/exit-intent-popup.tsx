"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Gift, MessageCircle, Phone, X } from "lucide-react";

import { dokanPhone, dokanTelLink, whatsappLink } from "./contact";

const SESSION_KEY = "dokan_exit_shown";
const FALLBACK_DELAY_MS = 45_000;
const OFFER_SECONDS = 15 * 60;
const COUPON_MESSAGE =
  "আসসালামু আলাইকুম! আমি EXTRA10 কুপন কোড ব্যবহার করে অতিরিক্ত ১০% ছাড় নিতে চাই। বিস্তারিত জানান।";

function readShownFlag(): boolean {
  try {
    return Boolean(sessionStorage.getItem(SESSION_KEY));
  } catch {
    return false;
  }
}

function writeShownFlag() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Storage unavailable (private mode etc.) – the popup may show again, which is fine.
  }
}

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * "Extra 10% off" coupon modal. Opens once per session when the cursor leaves
 * the top of the viewport (exit intent) or after 45s, then counts down 15 min.
 */
export function DokanExitIntentPopup() {
  const [open, setOpen] = useState(false);
  const [triggered, setTriggered] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(OFFER_SECONDS);

  useEffect(() => {
    if (triggered) return;
    if (readShownFlag()) {
      setTriggered(true);
      return;
    }
    const trigger = () => {
      setOpen(true);
      setTriggered(true);
      writeShownFlag();
    };
    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) trigger();
    };
    const timer = setTimeout(trigger, FALLBACK_DELAY_MS);
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      document.removeEventListener("mouseleave", onMouseLeave);
      clearTimeout(timer);
    };
  }, [triggered]);

  useEffect(() => {
    if (!open) return;
    const interval = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(interval);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 22, stiffness: 280 }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md bg-card border-2 border-primary/30 rounded-3xl shadow-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={close}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center"
              aria-label="Close"
            >
              <X size={16} />
            </button>

            <div className="relative bg-gradient-to-br from-primary via-primary to-primary/70 text-primary-foreground p-6 pt-7 text-center overflow-hidden">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: "radial-gradient(circle at 30% 30%, white 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <motion.div
                initial={{ rotate: -12, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ delay: 0.2, type: "spring", damping: 12 }}
                className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/20 backdrop-blur mb-3 relative"
              >
                <Gift size={28} />
              </motion.div>
              <div className="font-bangla-display text-sm font-semibold opacity-90 mb-1">⚡ এক্সক্লুসিভ অফার শুধু আপনার জন্য</div>
              <h3 className="font-bangla-display text-2xl sm:text-3xl font-bold leading-tight">
                অতিরিক্ত <span className="underline decoration-yellow-300 decoration-4 underline-offset-2">১০% ছাড়!</span>
              </h3>
              <p className="text-xs sm:text-sm opacity-90 mt-2 font-bangla-display">WhatsApp এ এই কুপন কোডটি ব্যবহার করুন</p>
            </div>

            <div className="p-5 sm:p-6 text-center">
              <div className="border-2 border-dashed border-primary rounded-xl py-3 px-4 bg-primary/5 mb-4">
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-0.5">কুপন কোড</div>
                <div className="text-2xl font-bold text-primary font-mono tracking-widest">EXTRA10</div>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs mb-4 text-red-600 dark:text-red-400 font-semibold">
                <Clock size={14} />
                <span className="font-bangla-display">অফার শেষ হবে:</span>
                <span className="font-mono font-bold text-base bg-red-500/10 px-2 py-0.5 rounded">
                  {pad(Math.floor(secondsLeft / 60))}:{pad(secondsLeft % 60)}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mb-5 font-bangla-display leading-relaxed">
                এখনই WhatsApp এ মেসেজ দিন। আমাদের টিম ২ মিনিটে রিপ্লাই দিবে এবং আপনার ডিসকাউন্ট কনফার্ম করবে।
              </p>
              <a
                href={whatsappLink(COUPON_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 rounded-xl text-sm sm:text-base shadow-lg shadow-green-500/30 transition-colors mb-2 font-bangla-display"
              >
                <MessageCircle size={18} /> WhatsApp এ ছাড় নিন
              </a>
              <a
                href={dokanTelLink}
                onClick={close}
                className="flex items-center justify-center gap-2 w-full border border-border hover:border-primary hover:bg-primary/5 text-foreground font-semibold py-2.5 rounded-xl text-xs sm:text-sm transition-colors font-bangla-display"
              >
                <Phone size={14} /> অথবা কল করুন: {dokanPhone}
              </a>
              <p className="text-xs text-muted-foreground mt-3">✅ এককালীন পেমেন্ট · কোনো লুকানো খরচ নেই · ১০০% সিকিউর</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
