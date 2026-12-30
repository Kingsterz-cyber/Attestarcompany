import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Search, SlidersHorizontal, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { products, categories, filterProducts } from "../lib/catalog";

import { CustomPartsCard } from "../components/order-experience";
import { ProductCard } from "../components/product-card";
import { PageIntro } from "../components/page-intro";

import { pageHead, jsonLd, publicUrl, breadcrumbData } from "../lib/site";

export const Route = createFileRoute("/products")({
  validateSearch: z.object({
    q: z.string().optional(),
    category: z.string().optional(),
    brand: z.string().optional(),
    sort: z.string().optional(),
  }),

  head: () => {
    const head = pageHead(
      "Generator Spare Parts in Rwanda | Attestar Company Limited",

      "Explore generator spare parts in Rwanda at Attestar Company Limited. Browse filters, engine oils, batteries, fuel hoses and electrical components. Contact us for pricing and availability.",

      "/products",

      {
        breadcrumb: "Generator Spare Parts",
      },
    );

    return {
      ...head,

      scripts: [
        jsonLd(breadcrumbData("/products", "Generator Spare Parts", true)),

        jsonLd({
          "@context": "https://schema.org",
          "@type": "CollectionPage",

          name: "Generator Spare Parts in Rwanda",

          description:
            "Browse the generator spare parts and accessories catalogue from Attestar Company Limited in Rwanda.",

          url: publicUrl("/products"),

          mainEntity: {
            "@type": "ItemList",

            numberOfItems: products.length,

            itemListElement: products.map((product, index) => ({
              "@type": "ListItem",

              position: index + 1,

              name: product.name,

              url: publicUrl(`/products/${product.id}`),
            })),
          },
        }),
      ],
    };
  },

  component: Products,
});

function Products() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    if (!filtersOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFiltersOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [filtersOpen]);

  const q = (search.q ?? "").slice(0, 200);

  const category = search.category ?? "";

  const brand = search.brand ?? "";

  const results = filterProducts(q, category, brand);

  if (search.sort === "name") {
    results.sort((a, b) => a.name.localeCompare(b.name));
  }

  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];

  return (
    <>
      <PageIntro
        eyebrow="GENERATOR SPARE PARTS CATALOGUE"

        title={
          <>
            Generator Spare Parts
            <br />
            <span>& Accessories in Rwanda.</span>
          </>
        }

        description="Explore the Attestar Company Limited catalogue of generator spare parts, filters, engine components, batteries and electrical accessories in Rwanda. Search by product name, brand or part number, and contact our team to confirm pricing, availability and compatibility."
      />

      <div className="container catalogue">
        {/* Catalogue toolbar */}

        <div className="catalogue-toolbar" data-reveal="fade" data-reveal-delay="180">
          <div className="catalogue-search">
            <Search size={20} />

            <input
              aria-label="Search generator spare parts"
              value={q}
              maxLength={200}
              placeholder="Search products, brands or part numbers…"

              onChange={(e) =>
                void navigate({
                  search: (prev) => ({
                    ...prev,
                    q: e.target.value || undefined,
                  }),
                  replace: true,
                  resetScroll: false,
                })
              }
            />

            {q && (
              <button
                aria-label="Clear search"

                onClick={() =>
                  void navigate({
                    search: (prev) => ({
                      ...prev,
                      q: undefined,
                    }),
                    resetScroll: false,
                  })
                }
              >
                <X size={18} />
              </button>
            )}
          </div>

          <button
            className="button light-outline mobile-filter-button"

            onClick={() => setFiltersOpen(!filtersOpen)}

            aria-expanded={filtersOpen}
            aria-controls="catalogue-filters"
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>

          <label className="sort-label">
            Sort by
            <select
              aria-label="Sort products"

              value={search.sort ?? "original"}

              onChange={(e) =>
                void navigate({
                  search: (prev) => ({
                    ...prev,
                    sort: e.target.value,
                  }),
                  resetScroll: false,
                })
              }
            >
              <option value="original">Catalogue order</option>

              <option value="name">Name: A–Z</option>
            </select>
          </label>
        </div>

        {/* Catalogue layout */}

        <div className="catalogue-layout">
          {/* Filter sidebar */}

          <aside
            id="catalogue-filters"
            className={`filter-sidebar ${filtersOpen ? "is-open" : ""}`}
          >
            <div className="filter-heading">
              <h2>
                <SlidersHorizontal size={17} />
                Filters
              </h2>

              <Link to="/products">Reset all</Link>
            </div>

            {/* Product categories */}

            <fieldset>
              <legend>Product category</legend>

              <label>
                <input
                  type="radio"
                  name="category"
                  checked={!category}

                  onChange={() =>
                    void navigate({
                      search: (prev) => ({
                        ...prev,
                        category: undefined,
                      }),
                      resetScroll: false,
                    })
                  }
                />
                All components
                <span>{products.length}</span>
              </label>

              {categories.map((c) => (
                <label key={c.id}>
                  <input
                    type="radio"
                    name="category"

                    checked={category === c.id}

                    onChange={() =>
                      void navigate({
                        search: (prev) => ({
                          ...prev,
                          category: c.id,
                        }),
                        resetScroll: false,
                      })
                    }
                  />

                  {c.name}

                  <span>{products.filter((p) => p.category === c.id).length}</span>
                </label>
              ))}
            </fieldset>

            {/* Brand filter */}

            <fieldset>
              <legend>Brand</legend>

              <select
                aria-label="Filter by brand"

                value={brand}

                onChange={(e) =>
                  void navigate({
                    search: (prev) => ({
                      ...prev,
                      brand: e.target.value || undefined,
                    }),
                    resetScroll: false,
                  })
                }
              >
                <option value="">All brands</option>

                {brands.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </fieldset>

            {/* Customer assistance */}

            <div className="filter-help">
              <h3>Not sure which part?</h3>

              <p>
                Share your generator model, engine details or part number with our team for
                assistance.
              </p>

              <Link
                to="/contact"

                search={{
                  subject: "Help identifying a component",
                }}

                className="text-link"
              >
                Ask our team
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </aside>
          {/*
            Kept mounted so the overlay can fade in and out; it is removed from
            the tab order and accessibility tree while the filters are closed.
          */}
          <button
            type="button"
            className={`filter-sidebar-backdrop ${filtersOpen ? "is-visible" : ""}`}
            aria-label="Close product filters"
            aria-hidden={!filtersOpen}
            tabIndex={filtersOpen ? 0 : -1}
            onClick={() => setFiltersOpen(false)}
          />

          {/* Catalogue results */}

          <div
            className="catalogue-results"
            key={`${q}-${category}-${brand}-${search.sort ?? "original"}`}
          >
            <div className="results-summary">
              <p>
                <strong>{results.length}</strong> components found
                {q && <> for “{q}”</>}
              </p>

              <span>ATTESTAR PRODUCT CATALOGUE</span>
            </div>

            {results.length ? (
              <div className="product-grid catalogue-grid">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} reveal={false} />
                ))}

                <CustomPartsCard />
              </div>
            ) : (
              <div className="empty-state">
                <CustomPartsCard />

                <Search size={32} />

                <h2>No matching components.</h2>

                <p>
                  Try another product name, brand or part number, or reset your filters.{" "}
                  {category === "cooling" && "Cooling system products have not yet been supplied."}
                </p>

                <Link to="/products" className="button primary">
                  Reset filters
                </Link>
              </div>
            )}

            {/* Customer assistance note */}

            <p className="catalog-note">
              Need help finding generator spare parts in Rwanda? Share your generator model or part
              number with the Attestar team to confirm compatibility, pricing and availability.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
