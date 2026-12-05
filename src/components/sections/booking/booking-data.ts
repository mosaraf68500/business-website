import type { LucideIcon } from "lucide-react";
import { Clock, Globe, MessageSquare, Phone, Shield, Video, Zap } from "lucide-react";


export const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
] as const;

export const TIME_SLOT_GROUPS = [
  { label: "Morning", slots: TIME_SLOTS.filter((slot) => slot.includes("AM")) },
  { label: "Afternoon", slots: TIME_SLOTS.filter((slot) => slot.includes("PM")) },
];

export type CallTypeId = "video" | "phone" | "chat";

export interface CallType {
  id: CallTypeId;
  icon: LucideIcon;
  label: string;
  desc: string;
}

export const CALL_TYPES: CallType[] = [
  { id: "video", icon: Video, label: "Video Call", desc: "Google Meet / Zoom" },
  { id: "phone", icon: Phone, label: "Phone Call", desc: "We'll call you" },
  { id: "chat", icon: MessageSquare, label: "Chat", desc: "WhatsApp / Messenger" },
];

export const BOOKING_PERKS: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Shield, title: "100% Free", desc: "No obligation, no hidden fees" },
  { icon: Clock, title: "30 Min Session", desc: "Focused consultation on your needs" },
  { icon: Globe, title: "Any Timezone", desc: "We work across all time zones" },
  { icon: Zap, title: "Quick Follow-up", desc: "Get a proposal within 24 hours" },
];

/** True when `slot` (e.g. "02:30 PM") on `date` is already in the past. */
export function isSlotInPast(slot: string, date: Date | undefined, now: Date = new Date()): boolean {
  if (!date || now.toDateString() !== date.toDateString()) return false;
  const [time, meridiem] = slot.split(" ");
  const [h, m] = time.split(":");
  let hours = parseInt(h, 10);
  const minutes = parseInt(m, 10);
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;
  return hours < now.getHours() || (hours === now.getHours() && minutes <= now.getMinutes());
}
