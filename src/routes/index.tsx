import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";

import {
  categories,
  filterProducts,
  homepageProducts,
  products,
} from "../lib/catalog";

import { pageHead } from "../lib/site";
import { CustomPartsCard } from "../components/order-experience";
import { CountUp } from "../components/count-up";
import { ProductCard } from "../components/product-card";
import { ContactExperience } from "../components/contact-experience";

import {
  FilterTeaser,
  HomeHero,
  TechnicalExpertise,
  TrainingPromotion,
  TrustBar,
  WhyChoose,
} from "../components/home/home-sections";

import { SocialProof } from "../components/social-proof";

// ======================================================
// HOMEPAGE SEO
// ======================================================

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Attestar Company Limited | Generator Spare Parts in Rwanda",

      "Explore generator spare parts in Rwanda at Attestar Company Limited. Browse filters, engine oils, batteries and technical services. Enquire about generator repair training.",

      "/",

      {
        fullTitle: true,
        image: "/images/seo-home.jpg",
        type: "website",
      },
    ),

  component: Home,
});

const hubCategories = categories;

// ======================================================
// HOMEPAGE
// ======================================================

function Home() {
  const [query, setQuery] = useState("");

  const [activeCategory, setActiveCategory] = useState("");

  const matchingProducts = useMemo(
    () => filterProducts(query, activeCategory),
    [query, activeCategory],
  );

  const visibleProducts = homepageProducts(
    query,
    activeCategory,
  );

  return (
    <>
      {/* HERO SECTION */}

      <HomeHero />

      <TrustBar />

      {/* ==================================================
          GENERATOR SPARE PARTS CATALOGUE
      ================================================== */}

      <section
        id="parts"
        className="section parts-hub-section"
        aria-labelledby="parts-title"
      >
        <div className="container">
          <div className="section-heading">
            <div>
              <span
                className="eyebrow"
                data-reveal="fade"
              >
                FIND GENERATOR PARTS
              </span>

              <h2
                id="parts-title"
                data-reveal="up"
                data-reveal-delay="70"
              >
                Generator
                <br />
                <em>Spare Parts.</em>
              </h2>
            </div>

            <p
              data-reveal="up"
              data-reveal-delay="140"
            >
              Explore generator spare parts in Rwanda
              at Attestar Company Limited. Browse
              generator filters, engine oils, starter
              batteries, fuel hoses and other
              components. Search by product name,
              brand or part number, then confirm
              compatibility and availability directly
              with our team on WhatsApp.
            </p>
          </div>

          {/* PRODUCT SEARCH */}

          <div
            className="parts-hub-controls"
            data-reveal="fade"
            data-reveal-delay="200"
          >
            <label className="hub-search">
              <Search size={20} />

              <span className="sr-only">
                Search the product catalogue
              </span>

              <input
                value={query}
                maxLength={200}
                onChange={(event) =>
                  setQuery(event.target.value)
                }
                placeholder="Search products, brands or part numbers…"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear product search"
                >
                  Clear
                </button>
              )}
            </label>

            {/* PRODUCT CATEGORIES */}

            <div
              className="hub-category-pills"
              aria-label="Filter products by category"
            >
              <button
                type="button"
                className={
                  !activeCategory ? "selected" : ""
                }
                aria-pressed={!activeCategory}
                onClick={() => setActiveCategory("")}
              >
                All parts <span>{products.length}</span>
              </button>

              {hubCategories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={
                    activeCategory === category.id
                      ? "selected"
                      : ""
                  }
                  aria-pressed={
                    activeCategory === category.id
                  }
                  onClick={() =>
                    setActiveCategory(category.id)
                  }
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* SEARCH RESULTS */}

          <div
            className="hub-results-line"
            data-reveal="fade"
            data-reveal-delay="240"
          >
            <p>
              <strong>
                <CountUp value={matchingProducts.length} />
              </strong>{" "}
              matching components
            </p>

            <Link
              to="/products"
              search={{
                ...(query.trim()
                  ? { q: query.trim() }
                  : {}),
                ...(activeCategory
                  ? { category: activeCategory }
                  : {}),
              }}
              className="text-link"
            >
              Open full catalogue
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* PRODUCT GRID */}

          {visibleProducts.length ? (
            <div
              className="product-grid parts-hub-grid"
              data-reveal-group
              data-reveal-stagger="60"
            >
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

              <CustomPartsCard />
            </div>
          ) : (
            <div
              className="empty-state hub-empty"
              data-reveal="fade"
            >
              <CustomPartsCard />

              <Search size={30} />

              <h3>No matching components.</h3>

              <p>
                Try another product name or part
                number, or send your requirement
                directly to our team.
              </p>

              <Link
                to="/contact"
                search={{
                  subject: "Help identifying a component",
                }}
                className="button primary"
              >
                Ask about a part
                <ArrowUpRight size={16} />
              </Link>
            </div>
          )}

          {/* VIEW ALL PRODUCTS */}

          <div
            className="parts-hub-view-all"
            data-reveal="fade"
            data-reveal-delay="120"
          >
            <Link
              to="/products"
              search={{
                ...(query.trim()
                  ? { q: query.trim() }
                  : {}),
                ...(activeCategory
                  ? { category: activeCategory }
                  : {}),
              }}
              className="button view-all-components"
            >
              View All Components
              <ArrowRight size={16} />
            </Link>
          </div>

          <div
            className="parts-hub-footer"
            data-reveal="fade"
            data-reveal-delay="160"
          >
            <p>
              Showing {visibleProducts.length} of{" "}
              {matchingProducts.length} matching
              components. Browse the full catalogue
              for more generator parts and equipment.
            </p>
          </div>
        </div>
      </section>

      {/* GENERATOR FILTER LOOKUP */}

      <FilterTeaser />

      {/* TECHNICAL SERVICES */}

      <TechnicalExpertise />

      {/* GENERATOR TRAINING */}

      <TrainingPromotion />

      {/* WHY CHOOSE ATTESTAR */}

      <WhyChoose />

      {/* CUSTOMER REVIEWS */}

      <SocialProof />

      {/* CONTACT AND ENQUIRIES */}

      <ContactExperience />
    </>
  );
}
