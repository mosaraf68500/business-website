"use client";

import { useEffect } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { Calendar, CircleCheck, Clock, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { MotionDiv, MotionH2, MotionP } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { CALL_TYPES } from "./booking-data";
import { fireSideCannons } from "./confetti";

interface BookingSuccessProps {
  callType: string;
  date: Date | undefined;
  time: string;
  email: string;
  onBookAnother: () => void;
}

function SummaryTile({
  icon: Icon,
  label,
  value,
  valueClassName,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  valueClassName: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-muted/40">
      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
        <Icon size={20} className="text-accent" />
      </div>
      <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{label}</p>
      <p className={valueClassName}>{value}</p>
    </div>
  );
}

/** "You're All Set!" confirmation screen with confetti. */
export function BookingSuccess({ callType, date, time, email, onBookAnother }: BookingSuccessProps) {
  const selectedType = CALL_TYPES.find((type) => type.id === callType);

  useEffect(() => fireSideCannons(), []);

  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 lg:pt-40 lg:pb-24">
      <div className="container mx-auto max-w-2xl px-4">
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <MotionDiv
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
            className="relative mx-auto mb-8 w-24 h-24"
          >
            <div className="absolute inset-0 rounded-full bg-accent/10 animate-ping" style={{ animationDuration: "2s" }} />
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center shadow-lg shadow-accent/25">
              <CircleCheck className="text-accent-foreground" size={44} strokeWidth={2.5} />
            </div>
          </MotionDiv>

          <MotionH2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-3"
          >
            You&apos;re All Set!
          </MotionH2>
          <MotionP
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="text-muted-foreground text-base sm:text-lg max-w-md mx-auto mb-10"
          >
            Your consultation has been scheduled. We&apos;ll reach out at the time below.
          </MotionP>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8 mb-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-4">
              <SummaryTile
                icon={selectedType?.icon ?? Phone}
                label="Call Type"
                value={selectedType?.label ?? callType}
                valueClassName="font-semibold text-sm capitalize"
              />
              <SummaryTile
                icon={Calendar}
                label="Date"
                value={date ? format(date, "EEE, MMM d, yyyy") : ""}
                valueClassName="font-semibold text-sm text-accent"
              />
              <SummaryTile icon={Clock} label="Time" value={time} valueClassName="font-semibold text-sm" />
            </div>
            <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <CircleCheck size={14} className="text-accent" />
              <span>
                Confirmation sent to <span className="font-medium text-foreground">{email}</span>
              </span>
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-3 items-center justify-center"
          >
            <Button onClick={onBookAnother} variant="outline" className="px-6 rounded-xl">
              Book Another Call
            </Button>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 px-6 rounded-xl">
              <Link href="/">Back to Home</Link>
            </Button>
          </MotionDiv>
        </MotionDiv>
      </div>
    </section>
  );
}
