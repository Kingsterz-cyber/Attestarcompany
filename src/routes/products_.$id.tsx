import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useRef } from "react";
import { ArrowUpRight, ArrowLeft, Info } from "lucide-react";
import { useRevealOnScroll } from "../lib/motion";
import {
  products,
  categoryName,
  productImageAlt,
  productSeoTitle,
  productSeoDescription,
} from "../lib/catalog";
import { ProductPrice, ProductOrderControls } from "../components/order-experience";
import { ProductCard } from "../components/product-card";
import { breadcrumbData, jsonLd, pageHead, publicUrl } from "../lib/site";

export const Route = createFileRoute("/products_/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return pageHead(
        "Component not found",
        "This generator component could not be found. Browse the Attestar parts catalogue.",
        "/products",
        { noindex: true },
      );
    const p = loaderData;
    const path = `/products/${p.id}`;
    const description = productSeoDescription(p);
    const head = pageHead(productSeoTitle(p), description, path, {
      type: "product",
      image: p.image,
    });
    return {
      ...head,
      scripts: [
        jsonLd(breadcrumbData(path, p.name, true)),
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description,
          image: publicUrl(p.image),
          url: publicUrl(path),
          category: categoryName(p.category),
          ...(p.part ? { sku: p.part } : {}),
          ...(p.brand ? { brand: { "@type": "Brand", name: p.brand } } : {}),
          // Demo, indicative and reference prices are not confirmed offers.
        }),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container empty-state">
      <h1>Component not found.</h1>
      <Link to="/products" className="text-link">
        Return to the catalogue
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="container empty-state">
      <h1>This component could not load.</h1>
      <Link to="/products">Return to the catalogue</Link>
    </div>
  ),
  component: ProductDetail,
});

function ProductDetail() {
  const p = Route.useLoaderData();
  const related = products.filter((r) => r.category === p.category && r.id !== p.id).slice(0, 4);
  const ref = useRef<HTMLDivElement>(null);
  useRevealOnScroll(ref, p.id);
  return (
    <div className="container detail-page" ref={ref}>
      <Link to="/products" className="back-link" data-reveal="fade">
        <ArrowLeft size={16} /> Back to catalogue
      </Link>
      <div className="detail-grid">
        <div className="detail-image" data-reveal="clip">
          <img
            src={p.image}
            alt={productImageAlt(p)}
            width={650}
            height={550}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="detail-copy">
          <span className="eyebrow" data-reveal="fade" data-reveal-delay="120">
            {categoryName(p.category)}
          </span>
          <h1 data-reveal="up" data-reveal-delay="170">
            {p.name}
          </h1>
          <p data-reveal="up" data-reveal-delay="230">
            {p.summary ||
              "A component from the supplied product catalogue. Share your equipment details with our team to confirm the right specification for your application."}
          </p>
          <div className="detail-price" data-reveal="up" data-reveal-delay="290">
            <ProductPrice product={p} />
          </div>
          <ProductOrderControls product={p} reveal />
          <dl data-reveal-group data-reveal-stagger="55" data-reveal-base="300">
            <div data-reveal="up">
              <dt>Category</dt>
              <dd>{categoryName(p.category)}</dd>
            </div>
            <div data-reveal="up">
              <dt>Brand</dt>
              <dd>{p.brand || "To be confirmed"}</dd>
            </div>
            <div data-reveal="up">
              <dt>Part number</dt>
              <dd>{p.part || "To be confirmed"}</dd>
            </div>
            <div data-reveal="up">
              <dt>Availability</dt>
              <dd>Confirm on WhatsApp</dd>
            </div>
          </dl>
          <div className="detail-notice" data-reveal="fade" data-reveal-delay="120">
            <Info size={20} />
            <p>
              {p.provisional
                ? "Descriptive name is provisional; the source image was unlabelled. "
                : "Product name and identifiers are based on the supplied filename. "}
              Availability, specifications and compatibility can be checked with our team.
            </p>
          </div>
          <div className="detail-order-actions" data-reveal="up" data-reveal-delay="160">
            <Link
              to="/contact"
              search={{ subject: `Quote: ${p.name}${p.part ? ` (${p.part})` : ""}` }}
              className="button light-outline"
            >
              Request a Formal Quote <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
      <section className="detail-related">
        <span className="eyebrow" data-reveal="fade">
          CONTINUE EXPLORING
        </span>
        <h2 data-reveal="up" data-reveal-delay="70">
          Related components.
        </h2>
        {related.length ? (
          <div
            className="product-grid featured-grid"
            data-reveal-group
            data-reveal-stagger="70"
            data-reveal-base="120"
          >
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        ) : (
          <p data-reveal="fade">Browse the full catalogue for more component categories.</p>
        )}
      </section>
    </div>
  );
}
