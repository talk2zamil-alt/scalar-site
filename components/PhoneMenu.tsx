"use client";
import Link from "next/link";
import { useRef } from "react";
import { navLinks } from "@/lib/site";

// The menu that phones show instead of the row of links.
export default function PhoneMenu() {
  const menu = useRef<HTMLDetailsElement>(null);

  function close() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details className="phone-menu" ref={menu}>
      <summary aria-label="Menu">
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path className="when-closed" d="M3 6h18M3 12h18M3 18h18" />
          <path className="when-open" d="M5 5l14 14M19 5L5 19" />
        </svg>
      </summary>
      <nav aria-label="Phone menu">
        <Link href="/" onClick={close}>
          Home
        </Link>
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={close}>
            {link.label}
          </Link>
        ))}
      </nav>
    </details>
  );
}
