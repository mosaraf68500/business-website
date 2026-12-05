import type { TrustedLogo } from "@/types/content";

/**
 * Real client logos (name + image URL). While this list is empty the home
 * hero shows a "Clients in N countries" row instead — never fake logos.
 */
export const trustedLogos: TrustedLogo[] = [];

export async function getTrustedLogos(): Promise<TrustedLogo[]> {
  return trustedLogos;
}
