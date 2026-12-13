"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { categories, products, type Product } from "@/lib/products";

export function ShopClient({ initialCategory }: { initialCategory: string }) {
  const [active, setActive] = useState<string>(
    categories.includes(initialCategory as (typeof categories)[number])
      ? initialCategory
      : "All",
  );

  const visible = useMemo<Product[]>(
    () =>
      active === "All"
        ? products
        : products.filter((product) => product.category === active),
    [active],
  );

  return (
    <div className="shop-layout">
      <div style={{ width: "100%" }}>
        <div className="filters" role="group" aria-label="Filter by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`chip${active === category ? " active" : ""}`}
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
          <span className="result-count">
            {visible.length} {visible.length === 1 ? "piece" : "pieces"}
          </span>
        </div>

        <div className="product-grid">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
