"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  CreditCard,
  Heart,
  MapPin,
  Package,
  Smartphone,
  Star,
  Truck,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface CheckoutStep {
  id: number;
  label: string;
  icon: LucideIcon;
}

const STEPS: CheckoutStep[] = [
  { id: 0, label: "প্রোডাক্ট", icon: Package },
  { id: 1, label: "চেকআউট", icon: MapPin },
  { id: 2, label: "পেমেন্ট", icon: CreditCard },
];

const ADDRESS_FIELDS = [
  { label: "নাম", value: "রাহুল আহমেদ" },
  { label: "মোবাইল", value: "+880 1712 345678" },
  { label: "ঠিকানা", value: "১২৩ গুলশান এভিনিউ, ঢাকা" },
];

const PAYMENT_METHODS = [
  { name: "bKash", color: "bg-pink-500", selected: true },
  { name: "Nagad", color: "bg-orange-500", selected: false },
  { name: "Card / SSLCommerz", color: "bg-primary", selected: false },
  { name: "Cash on Delivery", color: "bg-emerald-500", selected: false },
];

const UNIT_PRICE = 1490;
const QUANTITY = 1;
const DELIVERY_CHARGE = 60;
const TOTAL = UNIT_PRICE * QUANTITY + DELIVERY_CHARGE;

const STEP_DURATION_MS = 2800;
const SUCCESS_DURATION_MS = 2400;

const slideIn = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.3 },
};

/**
 * Auto-playing phone-style storefront demo for the hero: product → checkout →
 * payment → "order successful", then loops.
 */
export function CheckoutMockup() {
  const [step, setStep] = useState(0);
  const [success, setSuccess] = useState(false);

  // Advance through the steps; after the last one show the success screen.
  useEffect(() => {
    if (success) return;
    const timer = setTimeout(() => {
      if (step < STEPS.length - 1) setStep((current) => current + 1);
      else setSuccess(true);
    }, STEP_DURATION_MS);
    return () => clearTimeout(timer);
  }, [step, success]);

  // Restart the loop after the success screen has been shown.
  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => {
      setSuccess(false);
      setStep(0);
    }, SUCCESS_DURATION_MS);
    return () => clearTimeout(timer);
  }, [success]);

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/20 blur-2xl rounded-3xl" />
      <div className="relative mx-auto max-w-[380px] rounded-[2rem] border border-border bg-card shadow-2xl overflow-hidden">
        {/* Store header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-border bg-card">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs">
              দ
            </div>
            <span className="font-semibold text-sm">আমার দোকান</span>
          </div>
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
          </div>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between px-5 py-3 bg-muted/30 border-b border-border">
          {STEPS.map(({ id, label, icon: Icon }, index) => {
            const active = step === index;
            const done = step > index || success;
            return (
              <div key={id} className="flex items-center gap-2 flex-1">
                <motion.div
                  animate={{
                    scale: active ? 1.05 : 1,
                    backgroundColor: done || active ? "hsl(var(--primary))" : "hsl(var(--muted))",
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                >
                  {done ? (
                    <Check size={14} className="text-primary-foreground" />
                  ) : (
                    <Icon size={13} className={active ? "text-primary-foreground" : "text-muted-foreground"} />
                  )}
                </motion.div>
                <span
                  className={cn(
                    "text-xs font-medium font-bangla-display",
                    active || done ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {label}
                </span>
                {index < STEPS.length - 1 && (
                  <div className="flex-1 h-px bg-border mx-1 relative overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-primary"
                      initial={{ width: "0%" }}
                      animate={{ width: step > index ? "100%" : "0%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Screen */}
        <div className="p-5 min-h-[260px] bg-background relative">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-background"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.1 }}
                  className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-3"
                >
                  <Check size={32} strokeWidth={3} />
                </motion.div>
                <div className="font-bold text-base font-bangla-display">অর্ডার সফল! 🎉</div>
                <div className="text-xs text-muted-foreground mt-1 font-bangla-display">৩-৭ দিনে কুরিয়ারে পৌঁছে যাবে</div>
              </motion.div>
            ) : step === 0 ? (
              <motion.div key="product" {...slideIn} className="space-y-3">
                <div className="relative h-32 rounded-xl bg-gradient-to-br from-primary/20 via-accent/15 to-primary/10 overflow-hidden flex items-center justify-center">
                  <Package size={42} className="text-primary/60" />
                  <button
                    type="button"
                    aria-label="Add to wishlist"
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-card/90 backdrop-blur flex items-center justify-center"
                  >
                    <Heart size={13} className="text-muted-foreground" />
                  </button>
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-emerald-500 text-white text-xs font-bold">
                    -25%
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-sm font-bangla-display">প্রিমিয়াম পাঞ্জাবি</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="flex">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star key={index} size={10} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">(৪.৯ · ১২৮ রিভিউ)</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-base text-primary">৳{UNIT_PRICE}</span>
                  <span className="text-xs text-muted-foreground line-through">৳{Math.round(UNIT_PRICE * 1.33)}</span>
                </div>
              </motion.div>
            ) : step === 1 ? (
              <motion.div key="address" {...slideIn} className="space-y-2.5">
                {ADDRESS_FIELDS.map((field, index) => (
                  <motion.div
                    key={field.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="rounded-lg border border-border bg-card px-3 py-2"
                  >
                    <div className="text-xs text-muted-foreground font-bangla-display">{field.label}</div>
                    <div className="text-xs font-medium font-bangla-display">{field.value}</div>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/5 border border-primary/20 text-xs"
                >
                  <Truck size={14} className="text-primary" />
                  <span className="font-bangla-display">ক্যাশ অন ডেলিভারি উপলব্ধ</span>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div key="payment" {...slideIn} className="space-y-2">
                {PAYMENT_METHODS.map((method, index) => (
                  <motion.div
                    key={method.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className={cn(
                      "flex items-center gap-3 p-2.5 rounded-lg border transition-colors",
                      method.selected ? "border-primary bg-primary/5" : "border-border bg-card",
                    )}
                  >
                    <div className={cn("w-8 h-8 rounded-md flex items-center justify-center text-white", method.color)}>
                      <Smartphone size={14} />
                    </div>
                    <span className="text-xs font-semibold flex-1">{method.name}</span>
                    <div
                      className={cn(
                        "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                        method.selected ? "border-primary bg-primary" : "border-border",
                      )}
                    >
                      {method.selected && <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground" />}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action button */}
        {!success && (
          <div className="p-4 border-t border-border bg-card">
            <motion.button
              key={step}
              type="button"
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 1 }}
              className="w-full bg-primary text-primary-foreground rounded-xl py-2.5 text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-primary/90 transition-colors"
            >
              {step === 0 && <span className="font-bangla-display">এখনই অর্ডার করুন</span>}
              {step === 1 && <span className="font-bangla-display">পেমেন্টে যান</span>}
              {step === 2 && <span className="font-bangla-display">৳{TOTAL} পে করুন</span>}
              <ChevronRight size={15} />
            </motion.button>
          </div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
        className="hidden sm:flex absolute -bottom-3 -left-3 lg:-left-6 bg-card border border-border rounded-xl p-2.5 shadow-xl items-center gap-2.5"
      >
        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
          <Package size={16} className="text-primary" />
        </div>
        <div>
          <div className="font-bold text-xs font-bangla-display">৫০০+ দোকান</div>
          <div className="text-xs text-muted-foreground font-bangla-display">সফলভাবে চালু</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
        className="hidden sm:flex absolute -top-3 -right-3 lg:-right-6 bg-card border border-border rounded-xl p-2.5 shadow-xl items-center gap-2"
      >
        <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center">
          <Check size={16} className="text-emerald-500" />
        </div>
        <div>
          <div className="font-bold text-xs font-bangla-display">ইজি চেকআউট</div>
          <div className="text-xs text-muted-foreground">3-step flow</div>
        </div>
      </motion.div>
    </div>
  );
}
