import { isValidEmail } from "@/lib/validation";

export interface BookingDetails {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

export interface BookingDraft extends BookingDetails {
  callType: string;
  date: Date | undefined;
  time: string;
}

export type BookingField = keyof BookingDraft;
export type BookingErrors = Partial<Record<BookingField, string>>;

export const EMPTY_DETAILS: BookingDetails = { name: "", email: "", phone: "", company: "", message: "" };

/** Mirrors the original zod schema (same limits and messages). */
export function validateBooking(draft: BookingDraft): BookingErrors {
  const errors: BookingErrors = {};
  const name = draft.name.trim();
  const email = draft.email.trim();

  if (!name) errors.name = "Name is required";
  else if (name.length > 100) errors.name = "Name must be at most 100 characters";

  if (!email || email.length > 255 || !isValidEmail(email)) errors.email = "Valid email required";
  if (draft.phone.trim().length > 20) errors.phone = "Phone must be at most 20 characters";
  if (draft.company.trim().length > 100) errors.company = "Company must be at most 100 characters";
  if (draft.message.trim().length > 1000) errors.message = "Message must be at most 1000 characters";

  if (!draft.callType) errors.callType = "Please select a call type";
  if (!draft.date) errors.date = "Please select a date";
  if (!draft.time) errors.time = "Please select a time slot";

  return errors;
}

/** Errors that live on step 1 (schedule) – the form jumps back there if any is present. */
export const hasScheduleErrors = (errors: BookingErrors) => Boolean(errors.callType || errors.date || errors.time);
