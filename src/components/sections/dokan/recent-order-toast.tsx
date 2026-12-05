"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, ShoppingBag, X } from "lucide-react";

interface RecentOrder {
  name: string;
  city: string;
  item: string;
  time: string;
}

/** Social-proof notifications (static sample data, as on the original page). */
const RECENT_ORDERS: RecentOrder[] = [
  { name: "রহিম উদ্দিন", city: "ঢাকা", item: "কমপ্লিট দোকান প্যাকেজ", time: "২ মিনিট আগে" },
  { name: "সুমাইয়া আক্তার", city: "চট্টগ্রাম", item: "ফ্যাশন থিম দোকান", time: "৫ মিনিট আগে" },
  { name: "করিম হোসেন", city: "সিলেট", item: "ল্যান্ডিং পেজ", time: "৭ মিনিট আগে" },
  { name: "নুসরাত জাহান", city: "রাজশাহী", item: "প্রিমিয়াম দোকান", time: "১১ মিনিট আগে" },
  { name: "আব্দুল্লাহ আল মামুন", city: "খুলনা", item: "গ্রোসারি দোকান", time: "১৪ মিনিট আগে" },
  { name: "তানিয়া ইসলাম", city: "বরিশাল", item: "কসমেটিকস দোকান", time: "১৮ মিনিট আগে" },
  { name: "মাহমুদুল হাসান", city: "ময়মনসিংহ", item: "ইলেকট্রনিক্স স্টোর", time: "২২ মিনিট আগে" },
  { name: "ফারিয়া রহমান", city: "রংপুর", item: "ঘড়ি ও জুয়েলারি দোকান", time: "২৬ মিনিট আগে" },
  { name: "জাকির হোসেন", city: "কুমিল্লা", item: "কমপ্লিট দোকান প্যাকেজ", time: "৩০ মিনিট আগে" },
  { name: "শাহরিয়ার কবির", city: "নারায়ণগঞ্জ", item: "ল্যান্ডিং পেজ", time: "৩৫ মিনিট আগে" },
];

const FIRST_TOAST_DELAY_MS = 4500;
const ROTATE_INTERVAL_MS = 7000;
const SWAP_GAP_MS = 600;

/** "New order" toast (bottom-left) cycling through recent orders until closed. */
export function DokanRecentOrderToast() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(false);

  // Show the first toast after a delay, then every 7s hide it and show the next one.
  useEffect(() => {
    if (closed) return;
    let timer: ReturnType<typeof setTimeout>;
    const show = () => {
      setVisible(true);
      timer = setTimeout(hide, ROTATE_INTERVAL_MS);
    };
    const hide = () => {
      setVisible(false);
      timer = setTimeout(() => {
        setIndex((current) => (current + 1) % RECENT_ORDERS.length);
        show();
      }, SWAP_GAP_MS);
    };
    timer = setTimeout(show, FIRST_TOAST_DELAY_MS);
    return () => clearTimeout(timer);
  }, [closed]);

  if (closed) return null;
  const order = RECENT_ORDERS[index];

  return (
    <div className="fixed bottom-5 left-5 z-40 max-w-[300px] sm:max-w-[340px] pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 18, stiffness: 220 }}
            className="pointer-events-auto bg-card border border-border rounded-2xl shadow-2xl p-3 pr-8 flex items-center gap-3 relative"
          >
            <button
              type="button"
              onClick={() => setClosed(true)}
              className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground"
              aria-label="Close"
            >
              <X size={12} />
            </button>
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center relative">
              <ShoppingBag size={18} />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-card animate-pulse" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-semibold mb-0.5">
                <CircleCheck size={11} /> নতুন অর্ডার
              </div>
              <p className="text-xs font-semibold leading-tight font-bangla-display truncate">
                {order.name} ({order.city})
              </p>
              <p className="text-xs text-muted-foreground leading-tight font-bangla-display truncate">
                অর্ডার করেছেন: <span className="font-medium text-foreground">{order.item}</span>
              </p>
              <p className="text-xs text-muted-foreground/70 mt-0.5">{order.time} · ✅ Verified</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
