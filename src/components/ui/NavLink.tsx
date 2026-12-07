"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { scrollToTopIfCurrent } from "./ScrollToTop";

/** next/link that scrolls back to the top when it points at the page you're already on. */
export function NavLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      onClick={(e) => {
        scrollToTopIfCurrent(href, pathname);
        onClick?.(e);
      }}
      {...rest}
    />
  );
}
