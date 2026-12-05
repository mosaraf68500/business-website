import type { SiteStat } from "@/types/content";

/** Fallback stats from the original site (the live site reads `site_stats`). */
export const siteStats: SiteStat[] = [
  { value: 250, suffix: "+", label: "Projects Delivered", iconName: "Briefcase" },
  { value: 120, suffix: "+", label: "Happy Clients", iconName: "Users" },
  { value: 8, suffix: "+", label: "Years in Business", iconName: "Clock" },
  { value: 15, suffix: "+", label: "Countries Served", iconName: "Globe" },
];

export async function getSiteStats(): Promise<SiteStat[]> {
  return siteStats;
}
