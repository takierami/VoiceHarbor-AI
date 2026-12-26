"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { attribution, track } from "@/lib/events";
import { brand } from "@/lib/brand";
export function Attribution() {
  const path = usePathname();
  useEffect(() => {
    attribution();
    function click(event: MouseEvent) {
      const href =
        event.target instanceof Element
          ? event.target.closest("a")?.getAttribute("href")
          : null;
      if (href === brand.booking) track("booking_clicked");
      if (href === brand.quote) track("quote_requested");
    }
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [path]);
  return null;
}
