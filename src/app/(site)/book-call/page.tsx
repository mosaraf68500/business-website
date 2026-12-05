import { BookCallFlow } from "@/components/sections/booking/book-call-flow";
import { BookingHero } from "@/components/sections/booking/booking-hero";
import { BookingPerks } from "@/components/sections/booking/booking-perks";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Schedule a Call — Free Consultation",
  description:
    "Book a free 30-minute consultation with MS Web Solution. Choose your preferred date, time, and call type. No obligation.",
  path: "/book-call",
  keywords: "schedule call, free consultation, book meeting, MS Web Solution consultation",
});

export default function BookCallPage() {
  return (
    <BookCallFlow
      intro={
        <>
          <BookingHero />
          <BookingPerks />
        </>
      }
    />
  );
}
