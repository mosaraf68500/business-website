"use client";

import { ArrowRight, Clock } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { CALL_TYPES, TIME_SLOT_GROUPS, isSlotInPast } from "./booking-data";
import type { BookingErrors } from "./booking-validation";
import { FieldError } from "./field-error";

/** Calendar styling of the original booking page, mapped to react-day-picker v9 class keys. */
const bookingCalendarClassNames = {
  months: "relative flex flex-col w-full",
  month: "space-y-4 w-full",
  month_caption: "flex justify-center pt-1 relative items-center h-10",
  caption_label: "text-base font-semibold",
  nav: "absolute inset-x-1 top-1 z-10 flex items-center justify-between",
  button_previous:
    "h-9 w-9 bg-transparent p-0 opacity-50 hover:opacity-100 inline-flex items-center justify-center rounded-lg border border-border hover:bg-accent/10 transition-colors",
  button_next:
    "h-9 w-9 bg-transparent p-0 opacity-50 hover:opacity-100 inline-flex items-center justify-center rounded-lg border border-border hover:bg-accent/10 transition-colors",
  month_grid: "w-full border-collapse",
  weekdays: "grid grid-cols-7",
  weekday: "text-muted-foreground font-medium text-sm py-2 text-center",
  week: "grid grid-cols-7 mt-1",
  day: "text-center text-sm p-0.5 relative focus-within:relative focus-within:z-20",
  day_button:
    "h-11 w-full rounded-lg font-normal hover:bg-accent/10 transition-colors inline-flex items-center justify-center cursor-pointer",
  selected:
    "[&>button]:bg-accent [&>button]:text-accent-foreground [&>button]:hover:bg-accent [&>button]:hover:text-accent-foreground [&>button]:focus:bg-accent [&>button]:focus:text-accent-foreground [&>button]:font-semibold",
  today:
    "[&:not([data-selected])>button]:bg-accent/10 [&:not([data-selected])>button]:text-accent [&>button]:font-semibold",
  outside: "text-muted-foreground opacity-30",
  disabled: "text-muted-foreground opacity-30 [&>button]:cursor-default [&>button]:hover:bg-transparent",
  range_end: "day-range-end",
  range_middle: "[&>button]:bg-accent [&>button]:text-accent-foreground",
  hidden: "invisible",
};

const isBeforeToday = (date: Date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
};

interface ScheduleStepProps {
  callType: string;
  date: Date | undefined;
  time: string;
  errors: BookingErrors;
  onCallTypeChange: (value: string) => void;
  onDateChange: (value: Date | undefined) => void;
  onTimeChange: (value: string) => void;
  onNext: () => void;
}

/** Step 1: call type, date and time slot. */
export function ScheduleStep({
  callType,
  date,
  time,
  errors,
  onCallTypeChange,
  onDateChange,
  onTimeChange,
  onNext,
}: ScheduleStepProps) {
  return (
    <MotionDiv initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
      <div>
        <Label className="text-base font-semibold mb-4 block">How would you like to connect?</Label>
        <div className="grid sm:grid-cols-3 gap-3">
          {CALL_TYPES.map(({ id, icon: Icon, label, desc }) => {
            const active = callType === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => onCallTypeChange(id)}
                className={cn(
                  "flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left",
                  active ? "border-accent bg-accent/5" : "border-border hover:border-accent/30",
                )}
              >
                <Icon size={20} className={active ? "text-accent" : "text-muted-foreground"} />
                <div>
                  <p className="text-sm font-semibold">{label}</p>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
              </button>
            );
          })}
        </div>
        <FieldError message={errors.callType} className="mt-2" />
      </div>

      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-3">
          <Label className="text-base font-semibold mb-4 block">Select a Date</Label>
          <div className="rounded-xl border border-border bg-background p-3">
            <Calendar
              mode="single"
              selected={date}
              onSelect={onDateChange}
              disabled={isBeforeToday}
              className="p-3 pointer-events-auto w-full"
              classNames={bookingCalendarClassNames}
            />
          </div>
          <FieldError message={errors.date} className="mt-2" />
        </div>

        <div className="lg:col-span-2">
          <Label className="text-base font-semibold mb-4 block">Select a Time Slot</Label>
          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
            {TIME_SLOT_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  {group.label}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {group.slots.map((slot) => {
                    const past = isSlotInPast(slot, date);
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={past}
                        aria-pressed={time === slot}
                        onClick={() => onTimeChange(slot)}
                        className={cn(
                          "flex items-center justify-center gap-2 px-3 py-3 rounded-xl border text-sm font-medium transition-all",
                          past
                            ? "border-border text-muted-foreground/40 cursor-not-allowed bg-muted/30"
                            : time === slot
                              ? "border-accent bg-accent text-accent-foreground shadow-md shadow-accent/20"
                              : "border-border hover:border-accent/40 text-muted-foreground hover:text-foreground hover:bg-accent/5",
                        )}
                      >
                        <Clock size={14} />
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <FieldError message={errors.time} className="mt-2" />
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="button" onClick={onNext} className="bg-accent text-accent-foreground hover:bg-accent/90 px-8">
          Next Step <ArrowRight size={16} className="ml-2" />
        </Button>
      </div>
    </MotionDiv>
  );
}
