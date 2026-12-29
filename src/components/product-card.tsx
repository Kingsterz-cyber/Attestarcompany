import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { categoryName, type Product } from "../lib/catalog";
import {
  ProductPrice,
  ProductOrderControls,
} from "./order-experience";

export function ProductCard({ product: p }: { product: Product }) {
  const imageAlt = [
    p.brand,
    p.name,
    p.part ? `part number ${p.part}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const productLabel = [
    p.name,
    p.part ? `(${p.part})` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className="product-card">
      <Link
        to="/products/$id"
        params={{ id: p.id }}
        className="product-image"
        aria-label={`View ${productLabel} details`}
      >
        <img
          src={p.image}
          alt={imageAlt}
          width={400}
          height={320}
          loading="lazy"
          decoding="async"
        />

        <span className="product-badge">
          {categoryName(p.category)}
        </span>

        <span className="image-arrow" aria-hidden="true">
          <ArrowUpRight size={17} />
        </span>
      </Link>

      <div className="product-info">
        <div className="product-title-row">
          <h3>
            <Link
              to="/products/$id"
              params={{ id: p.id }}
            >
              {p.name}
            </Link>
          </h3>

          {p.part && (
            <span className="part-pill numeric">
              {p.part}
            </span>
          )}
        </div>

        <p>
          {p.brand ? `${p.brand} · ` : ""}
          {p.summary ??
            "Ask us to confirm fitment with your engine details."}
        </p>

        <div className="product-purchase">
          <ProductPrice product={p} />
        </div>

        <ProductOrderControls product={p} />
      </div>
    </article>
  );
}
