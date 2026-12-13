import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductCard } from "@/components/ProductCard";
import { formatPrice, getProduct, products } from "@/lib/products";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found — Naari" };
  return {
    title: `${product.name} — Naari`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products
    .filter((item) => item.slug !== product.slug && item.category === product.category)
    .slice(0, 3);

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/shop">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="pdp">
        <div className="pdp-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={product.name} />
        </div>

        <div className="pdp-info">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="pdp-price">{formatPrice(product.price)}</p>
          <p className="pdp-desc">{product.description}</p>

          <AddToCart product={product} />

          <details className="detail-block" open>
            <summary>Details</summary>
            <ul>
              {product.details.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>

          <details className="detail-block">
            <summary>Shipping &amp; returns</summary>
            <ul>
              <li>Dispatched from Jaipur in 3 working days.</li>
              <li>Free shipping over ₹5,000, otherwise ₹199.</li>
              <li>15-day return window on unworn pieces.</li>
            </ul>
          </details>

          <details className="detail-block">
            <summary>Jewellery care</summary>
            <ul>
              <li>Keep away from perfume and water.</li>
              <li>Store in the Naari pouch supplied with your order.</li>
              <li>Wipe with a soft dry cloth after wear.</li>
            </ul>
          </details>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div>
              <span className="eyebrow">More in {product.category}</span>
              <h2>You may also like</h2>
            </div>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
