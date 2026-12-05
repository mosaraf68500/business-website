"use client";

import { Fragment, useEffect, useState } from "react";
import { Flame } from "lucide-react";

const HOUR = 3_600_000;
const MINUTE = 60_000;

/** Milliseconds left until 23:59:59 today (local time). */
function msUntilEndOfDay(): number {
  const end = new Date();
  end.setHours(23, 59, 59, 0);
  return Math.max(0, end.getTime() - Date.now());
}

const pad = (value: number) => String(value).padStart(2, "0");

/** Red "today's offer ends in HH:MM:SS" bar. Counts down to midnight. */
export function DokanCountdownBar() {
  // Start at null so the server render and first client render match.
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    setRemaining(msUntilEndOfDay());
    const timer = setInterval(() => setRemaining(msUntilEndOfDay()), 1000);
    return () => clearInterval(timer);
  }, []);

  const ms = remaining ?? 0;
  const parts = [Math.floor(ms / HOUR), Math.floor((ms % HOUR) / MINUTE), Math.floor((ms % MINUTE) / 1000)].map(pad);

  return (
    <div className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white py-2 px-3 text-xs sm:text-sm overflow-hidden">
      <div className="container mx-auto flex items-center justify-center gap-2 flex-wrap text-center font-medium">
        <Flame size={14} className="animate-pulse flex-shrink-0" />
        <span className="font-bangla-display">আজকের অফার শেষ হবে:</span>
        <div className="flex items-center gap-1 font-mono font-bold">
          {parts.map((part, index) => (
            <Fragment key={index}>
              {index > 0 && <span>:</span>}
              <span className="bg-white/20 backdrop-blur px-2 py-0.5 rounded">{part}</span>
            </Fragment>
          ))}
        </div>
        <span className="hidden sm:inline font-bangla-display">— এখনই WhatsApp এ অর্ডার করুন!</span>
      </div>
    </div>
  );
}
