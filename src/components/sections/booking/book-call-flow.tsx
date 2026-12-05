"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

import { MotionDiv } from "@/components/shared/motion";
import { cn } from "@/lib/utils";
import { BookingSuccess } from "./booking-success";
import {
  EMPTY_DETAILS,
  hasScheduleErrors,
  validateBooking,
  type BookingDetails,
  type BookingErrors,
  type BookingField,
} from "./booking-validation";
import { DetailsStep } from "./details-step";
import { ScheduleStep } from "./schedule-step";

type Step = 1 | 2;

const STEPS: { id: Step; label: string }[] = [
  { id: 1, label: "Pick Date & Time" },
  { id: 2, label: "Your Details" },
];

interface BookCallFlowProps {
  /** Server-rendered hero + perks, hidden once the booking is confirmed. */
  intro: ReactNode;
}

/**
 * Two-step "Schedule a Call" booking flow. On success the whole page content is
 * replaced by the confirmation screen (as in the original).
 */
export function BookCallFlow({ intro }: BookCallFlowProps) {
  const [step, setStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [callType, setCallType] = useState("");
  const [details, setDetails] = useState<BookingDetails>(EMPTY_DETAILS);
  const [errors, setErrors] = useState<BookingErrors>({});

  const clearError = (field: BookingField) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  const handleDetailChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
    clearError(name as BookingField);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBooking({ ...details, callType, date, time });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      if (hasScheduleErrors(validation)) setStep(1);
      return;
    }

    setSubmitting(true);
    // TODO(backend): persist the booking (original: insert into `call_bookings` with
    // name, email, phone, company, call_type, booking_date "yyyy-MM-dd", booking_time, message)
    // and show a destructive "Something went wrong" toast on failure.
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitting(false);
    setSubmitted(true);
    window.scrollTo({ top: 0 });
  };

  const reset = () => {
    setSubmitted(false);
    setStep(1);
    setDate(undefined);
    setTime("");
    setCallType("");
    setDetails(EMPTY_DETAILS);
  };

  if (submitted) {
    return <BookingSuccess callType={callType} date={date} time={time} email={details.email} onBookAnother={reset} />;
  }

  return (
    <>
      {intro}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto max-w-6xl">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-border bg-card p-6 sm:p-10 lg:p-14"
          >
            <div className="flex items-center justify-center gap-3 mb-10">
              {STEPS.map(({ id, label }) => (
                <button key={id} type="button" onClick={() => setStep(id)} className="flex items-center gap-2">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                      step >= id ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {id}
                  </div>
                  <span
                    className={cn(
                      "text-sm font-medium hidden sm:inline",
                      step >= id ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {label}
                  </span>
                  {id === 1 && <div className="w-8 h-px bg-border" />}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {step === 1 && (
                <ScheduleStep
                  callType={callType}
                  date={date}
                  time={time}
                  errors={errors}
                  onCallTypeChange={(value) => {
                    setCallType(value);
                    clearError("callType");
                  }}
                  onDateChange={(value) => {
                    setDate(value);
                    clearError("date");
                  }}
                  onTimeChange={(value) => {
                    setTime(value);
                    clearError("time");
                  }}
                  onNext={() => setStep(2)}
                />
              )}
              {step === 2 && (
                <DetailsStep
                  callType={callType}
                  date={date}
                  time={time}
                  details={details}
                  errors={errors}
                  submitting={submitting}
                  onChange={handleDetailChange}
                  onBack={() => setStep(1)}
                />
              )}
            </form>
          </MotionDiv>
        </div>
      </section>
    </>
  );
}
