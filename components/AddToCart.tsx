"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { formatPrice, FREE_SHIPPING_OVER, type Product } from "@/lib/products";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div>
      <div className="qty-row">
        <div className="stepper" aria-label="Quantity">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((value) => Math.max(1, value - 1))}
          >
            −
          </button>
          <span aria-live="polite">{qty}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((value) => Math.min(20, value + 1))}
          >
            +
          </button>
        </div>
        <span className="muted" style={{ fontSize: "0.82rem" }}>
          {formatPrice(product.price)} each
        </span>
      </div>

      <button
        type="button"
        className="btn btn-block"
        style={{ marginTop: "1rem" }}
        onClick={() => {
          add(product.slug, qty);
          setAdded(true);
        }}
      >
        Add to bag
      </button>

      {added && (
        <p className="added-note" style={{ marginTop: "0.8rem" }} aria-live="polite">
          Added to your bag.{" "}
          <Link href="/cart" className="link-underline">
            View bag
          </Link>
        </p>
      )}

      <div className="pdp-meta">
        <span>
          Free shipping on orders over {formatPrice(FREE_SHIPPING_OVER)}.
        </span>
        <span>Ships in 3 working days from Jaipur.</span>
        <span>15-day returns. Free resizing on rings.</span>
      </div>
    </div>
  );
}
