"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { site } from "@/content/site";
import { useCart } from "@/context/CartContext";

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        <Logo />

        <nav
          aria-label="Main"
          className="order-3 -mx-1 flex w-full gap-5 overflow-x-auto px-1 text-sm md:order-none md:ml-auto md:w-auto md:overflow-visible"
        >
          {site.nav.map((item) => {
            // Menu items that jump to a spot on the home page ("/#collection") never show as "current".
            const active = !item.href.includes("#") && (pathname === item.href || pathname.startsWith(item.href + "/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 py-1 transition-colors ${
                  active ? "border-primary text-fg" : "border-transparent text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Cart: on phones it sits on the logo row (order-2), on larger screens at the end of the menu. */}
        <Link
          href="/order"
          aria-label={count > 0 ? `Your cart, ${count} ${count === 1 ? "item" : "items"}` : "Your cart, empty"}
          className="relative order-2 flex shrink-0 items-center gap-2 rounded-full border border-primary px-3.5 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-on-primary md:order-none"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 8z" />
            <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
          </svg>
          <span>Cart</span>
          {count > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-bold text-on-primary">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
