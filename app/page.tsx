import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

const featuredSlugs = [
  "aabha-kundan-choker",
  "sona-jhumka",
  "noor-layered-necklace",
  "noor-emerald-ring",
];

export default function HomePage() {
  const featured = featuredSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is (typeof products)[number] => Boolean(product));

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Est. 2019 · Jaipur</span>
          <h1>
            Heirlooms,
            <br />
            for the everyday.
          </h1>
          <p className="lede">
            Hand-finished gold, freshwater pearls and small gemstones. Made in
            small batches, worn every day, kept for a lifetime.
          </p>
          <div className="hero-cta">
            <Link href="/shop" className="btn">
              Shop the collection
            </Link>
            <Link href="#story" className="btn btn-outline">
              Our story
            </Link>
          </div>
        </div>

        <div className="hero-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero.jpg" alt="Model wearing a Naari gold and pearl necklace" />
        </div>
      </section>

      <section className="trust">
        <div className="container trust-inner">
          <div className="trust-item">
            <strong>Handmade</strong>
            In Jaipur
          </div>
          <div className="trust-item">
            <strong>Free shipping</strong>
            Orders over ₹5,000
          </div>
          <div className="trust-item">
            <strong>15-day returns</strong>
            No questions asked
          </div>
          <div className="trust-item">
            <strong>Secure payment</strong>
            Cards, UPI, net banking
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">The edit</span>
              <h2>New &amp; noted</h2>
              <p>Four pieces our studio keeps coming back to this season.</p>
            </div>
            <Link href="/shop" className="link-underline">
              View all pieces
            </Link>
          </div>

          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="story" style={{ background: "var(--sand)" }}>
        <div className="container story">
          <div className="story-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/editorial.jpg" alt="Hands wearing Naari gold rings and a bracelet" />
          </div>
          <div className="story-copy">
            <span className="eyebrow">Our story</span>
            <h2>Made by hand, worn close to the skin.</h2>
            <p>
              Naari began at a small workbench in Johari Bazaar. Our first piece
              was a pearl drop earring, made for a friend&apos;s wedding. Today a
              team of nine karigars still cuts, sets and polishes every order by
              hand.
            </p>
            <p>
              We work with recycled gold, freshwater pearls and stones bought
              directly from family-run dealers. Nothing is mass produced. Every
              piece comes with a card that names the karigar who made it.
            </p>
            <Link href="/shop" className="link-underline">
              Shop the studio
            </Link>
          </div>
        </div>
      </section>

      <section className="quote">
        <div className="container">
          <span className="eyebrow">From our wearers</span>
          <blockquote>
            &ldquo;I wore the Sona jhumkas for fourteen hours straight at my
            sister&apos;s sangeet. Still light. Still perfect.&rdquo;
          </blockquote>
          <cite>Ananya R. · Mumbai</cite>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="newsletter-inner">
            <span className="eyebrow">The Naari letter</span>
            <h2>New pieces, before they sell out.</h2>
            <p className="muted">
              One email a month. Studio notes and first look at new drops.
            </p>
            <form className="newsletter-form" action="#" aria-label="Newsletter signup">
              <input type="email" placeholder="Your email address" required />
              <button type="submit" className="btn">
                Join
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
