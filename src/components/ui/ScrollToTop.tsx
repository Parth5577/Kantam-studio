"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

/**
 * Guarantees every page change starts at the very top of the new page.
 * Jumps instantly (no smooth scroll) so the header/hero are always what you see first.
 * Links with a #hash (e.g. /about#services) are left alone so they still land on that section.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

/** For links to the page you're already on: scroll back to the top instead of doing nothing. */
export function scrollToTopIfCurrent(href: string, pathname: string) {
  if (href === pathname) window.scrollTo({ top: 0, behavior: "smooth" });
}
