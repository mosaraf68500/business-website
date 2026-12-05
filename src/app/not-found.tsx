import type { Metadata } from "next";

import { NotFoundView } from "@/components/sections/not-found/not-found-view";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

/** Global 404. The original renders it without Navbar/Footer, so no SiteShell here. */
export default function NotFound() {
  return <NotFoundView />;
}
