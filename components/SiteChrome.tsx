"use client";
import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";

export function SiteChrome() {
  return usePathname().startsWith("/admin") ? null : <SiteFooter />;
}
