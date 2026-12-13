import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop all jewellery — Naari",
  description: "Earrings, necklaces, rings and bracelets, handmade in Jaipur.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const initialCategory = params.category ?? "All";

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">Collections</span>
          <h1>All jewellery</h1>
          <p className="muted" style={{ marginTop: "0.8rem", maxWidth: "52ch" }}>
            Every piece is made to order in our Jaipur studio and ships within
            three working days.
          </p>
        </div>
      </section>

      <div className="container">
        <ShopClient key={initialCategory} initialCategory={initialCategory} />
      </div>
    </>
  );
}
