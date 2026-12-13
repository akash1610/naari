"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=Earrings", label: "Earrings" },
  { href: "/shop?category=Necklaces", label: "Necklaces" },
];

export function Header() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="announce">Complimentary shipping on orders over ₹5,000</div>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="logo" aria-label="Naari home">
            Naari
          </Link>

          <nav className="nav-links" aria-label="Main">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={
                  link.href === "/" && pathname === "/" ? "active" : undefined
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link href="/cart" className="cart-link">
              Cart
              <span className="cart-count" aria-live="polite">
                {ready ? count : 0}
              </span>
            </Link>

            <button
              type="button"
              className="burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <span />
            </button>
          </div>
        </div>

        {open && (
          <div className="mobile-menu">
            <nav aria-label="Mobile">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/cart" onClick={() => setOpen(false)}>
                Cart
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
