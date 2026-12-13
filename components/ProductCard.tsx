import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.slug}`} className="card">
      <div className="card-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="badge">{product.badge}</span>}
      </div>
      <div className="card-body">
        <span className="card-cat">{product.category}</span>
        <span className="card-name">{product.name}</span>
        <span className="card-price">{formatPrice(product.price)}</span>
      </div>
    </Link>
  );
}
