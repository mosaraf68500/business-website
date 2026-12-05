"use client";

import type { ChangeEvent } from "react";
import { format } from "date-fns";
import { CircleCheck } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { CALL_TYPES } from "./booking-data";
import type { BookingDetails, BookingErrors } from "./booking-validation";
import { FieldError } from "./field-error";

interface DetailsStepProps {
  callType: string;
  date: Date | undefined;
  time: string;
  details: BookingDetails;
  errors: BookingErrors;
  submitting: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBack: () => void;
}

interface TextFieldProps {
  id: keyof BookingDetails;
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  error?: string;
  onChange: DetailsStepProps["onChange"];
}

function TextField({ id, label, placeholder, type, value, error, onChange }: TextFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className={cn(error && "border-destructive")}
      />
      <FieldError message={error} />
    </div>
  );
}

/** Step 2: contact details + summary of the chosen slot. */
export function DetailsStep({ callType, date, time, details, errors, submitting, onChange, onBack }: DetailsStepProps) {
  const callTypeLabel = CALL_TYPES.find((type) => type.id === callType)?.label;

  return (
    <MotionDiv initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
      {date && time && (
        <div className="rounded-xl bg-accent/5 border border-accent/15 p-4 flex flex-wrap items-center gap-4 text-sm">
          <span className="font-semibold">{callTypeLabel}</span>
          <span className="text-muted-foreground">•</span>
          <span>{format(date, "EEE, MMM d, yyyy")}</span>
          <span className="text-muted-foreground">•</span>
          <span>{time}</span>
          <button type="button" onClick={onBack} className="ml-auto text-accent text-xs font-semibold hover:underline">
            Change
          </button>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <TextField id="name" label="Full Name *" placeholder="John Doe" value={details.name} error={errors.name} onChange={onChange} />
        <TextField
          id="email"
          label="Email Address *"
          type="email"
          placeholder="john@example.com"
          value={details.email}
          error={errors.email}
          onChange={onChange}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <TextField
          id="phone"
          label="Phone Number"
          placeholder="+880 1234-567890"
          value={details.phone}
          error={errors.phone}
          onChange={onChange}
        />
        <TextField
          id="company"
          label="Company Name"
          placeholder="Acme Inc."
          value={details.company}
          error={errors.company}
          onChange={onChange}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">What would you like to discuss?</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your project, goals, or any specific questions..."
          rows={4}
          value={details.message}
          onChange={onChange}
        />
        <FieldError message={errors.message} />
      </div>

      <div className="flex justify-between gap-4">
        <Button type="button" variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button
          type="submit"
          disabled={submitting}
          className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 shadow-xl shadow-accent/25"
        >
          Confirm Booking <CircleCheck size={16} className="ml-2" />
        </Button>
      </div>
    </MotionDiv>
  );
}
