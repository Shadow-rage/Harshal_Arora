"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

type Item = { href: string; label: string };

export function NavLinks({ items, onNavigate }: { items: Item[]; onNavigate?: () => void }) {
  const path = usePathname();
  return <ul>{items.map(({ href, label }) => <li key={href}>
    {href.endsWith(".pdf") ? <a href={href} onClick={onNavigate}>{label}</a> :
      <Link href={href} onClick={onNavigate} aria-current={path === href || (href === "/work" && path.startsWith("/projects/")) ? "page" : undefined}>{label}</Link>}
  </li>)}</ul>;
}

export function MobileNavigation({ items }: { items: Item[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);
  function close() { if (menu.current) menu.current.open = false; }
  return <details className="mobile-nav" ref={menu} onKeyDown={event => {
    if (event.key === "Escape" && menu.current?.open) { close(); toggle.current?.focus(); }
  }}>
    <summary ref={toggle}>Menu <span aria-hidden="true">☰</span></summary>
    <nav aria-label="Mobile navigation"><NavLinks items={items} onNavigate={close} /></nav>
  </details>;
}