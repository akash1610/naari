"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { formatPrice, FREE_SHIPPING_OVER, SHIPPING_FEE, getProduct } from "@/lib/products";

export default function CartPage() {
  const { items, ready, subtotal, setQty, remove } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [detail, setDetail] = useState<string | null>(null);

  const shipping = subtotal >= FREE_SHIPPING_OVER || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  async function startCheckout() {
    setLoading(true);
    setError(null);
    setDetail(null);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((line) => ({ slug: line.slug, qty: line.qty })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setDetail(typeof data?.detail === "string" ? data.detail : null);
        throw new Error(data?.error ?? "Checkout failed.");
      }
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("Checkout failed.");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Checkout failed.");
      setLoading(false);
    }
  }

  if (!ready) {
    return (
      <div className="container">
        <div className="empty-state">
          <p className="muted">Loading your bag…</p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <span className="eyebrow">Your bag</span>
          <h2>Your bag is empty</h2>
          <p className="muted">
            Add a piece you love and it will wait here for you.
          </p>
          <Link href="/shop" className="btn">
            Shop jewellery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="page-head" style={{ borderBottom: 0 }}>
        <span className="eyebrow">Your bag</span>
        <h1>Checkout</h1>
      </section>

      <div className="cart-layout">
        <div>
          {items.map((line) => {
            const product = getProduct(line.slug);
            if (!product) return null;
            return (
              <div key={line.slug} className="cart-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image} alt={product.name} />
                <div>
                  <p className="line-cat">{product.category}</p>
                  <h3>
                    <Link href={`/product/${product.slug}`}>{product.name}</Link>
                  </h3>
                  <div className="line-controls">
                    <div className="stepper" aria-label={`Quantity for ${product.name}`}>
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQty(line.slug, line.qty - 1)}
                      >
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQty(line.slug, line.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => remove(line.slug)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="line-price">{formatPrice(product.price * line.qty)}</div>
              </div>
            );
          })}
        </div>

        <aside className="summary">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          <button
            type="button"
            className="btn btn-block"
            onClick={startCheckout}
            disabled={loading}
          >
            {loading ? "Opening secure checkout…" : "Pay securely"}
          </button>

          {error && <p className="error-note">{error}</p>}
          {detail && <p className="error-note" style={{ fontSize: "0.78rem" }}>{detail}</p>}

          <p className="secure-note">
            Payments are processed by Stripe. Cards, UPI and net banking.
            <br />
            You will finish payment on Stripe&apos;s secure page.
          </p>
        </aside>
      </div>
    </div>
  );
}
