import type { ReactNode } from "react";

/** Landing pages render their own chrome – no Navbar, Footer or FloatingContact. */
export default function LandingLayout({ children }: { children: ReactNode }) {
  return children;
}
