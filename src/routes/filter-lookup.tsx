import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { queryOptions, useIsFetching, useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { ArrowUpRight, BadgeCheck, MessageCircle, Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { PageIntro } from "../components/page-intro";
import { lookupFilter } from "../lib/filter-lookup.functions";
import { useRevealOnScroll } from "../lib/motion";
import { pageHead } from "../lib/site";
import { whatsappUrl } from "../lib/whatsapp";

const lookupQuery = (q: string) =>
  queryOptions({
    queryKey: ["filter-lookup", q],
    queryFn: () => lookupFilter({ data: { q } }),
  });

export const Route = createFileRoute("/filter-lookup")({
  validateSearch: z.object({ q: z.string().optional() }),
  loaderDeps: ({ search }) => ({ q: (search.q ?? "").trim().slice(0, 80) }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(lookupQuery(deps.q)),
  head: () =>
    pageHead(
      "Generator Filter Cross-Reference Lookup Rwanda",
      "Look up generator oil, fuel and air filter part numbers. Find exact catalogue matches and sourced cross-references when available, or ask Attestar for assistance in Rwanda.",
      "/filter-lookup",
      { breadcrumb: "Filter cross-reference" },
    ),
  component: FilterLookup,
  errorComponent: LookupError,
  notFoundComponent: () => (
    <section className="section container">
      <p>This lookup could not be found.</p>
    </section>
  ),
});

function LookupError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <section className="section container">
      <h2>The filter lookup didn’t load.</h2>
      <button
        type="button"
        className="button primary"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Try again
      </button>
    </section>
  );
}

function FilterLookup() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = (search.q ?? "").trim().slice(0, 80);
  const [value, setValue] = useState(q);
  const { data } = useSuspenseQuery(lookupQuery(q));
  const hasResults = data.references.length > 0 || data.catalogueMatches.length > 0;
  const rootRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fetching = useIsFetching({ queryKey: ["filter-lookup"] }) > 0;
  useRevealOnScroll(rootRef, q);

  return (
    <>
      <PageIntro
        eyebrow="FILTER CROSS-REFERENCE"
        title={
          <>
            Find the Right Filter
            <br />
            <span>for Your Generator.</span>
          </>
        }
        description="Search using a known filter part number. We only show alternatives our team has verified."
      />
      <section className="section ax-lookup" ref={rootRef}>
        <div className="container ax-lookup-inner">
          <form
            className="ax-filter-form"
            role="search"
            data-reveal="up"
            onSubmit={(event) => {
              event.preventDefault();
              const next = value.trim();
              navigate({ to: ".", search: next ? { q: next } : {}, resetScroll: false });
            }}
          >
            <label className="ax-filter-input">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Filter part number</span>
              <input
                ref={inputRef}
                value={value}
                maxLength={80}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Enter a filter part number, e.g. P555095"
                autoComplete="off"
              />
              {value && (
                <button
                  type="button"
                  className="ax-input-clear"
                  aria-label="Clear filter part number"
                  onClick={() => {
                    setValue("");
                    inputRef.current?.focus();
                    if (q) navigate({ to: ".", search: {} });
                  }}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </label>
            <button type="submit" className="ax-btn ax-btn-teal">
              Search Filters
            </button>
          </form>
          <span
            className="ax-lookup-progress"
            data-active={fetching ? "true" : "false"}
            aria-hidden="true"
          />

          {q && (
            <div
              className="ax-lookup-results"
              aria-live="polite"
              data-reveal-group
              data-reveal-stagger="55"
            >
              <p className="ax-lookup-summary" data-reveal="fade">
                Results for <strong className="numeric">{q}</strong>
              </p>

              {data.error && (
                <p className="form-error" data-reveal="up">
                  {data.error}
                </p>
              )}

              {data.references.length > 0 && (
                <div className="ax-ref-list" data-reveal-group data-reveal-stagger="60">
                  {data.references.map((ref) => (
                    <article className="ax-ref-card" key={ref.id} data-reveal="up">
                      <div>
                        <span className="ax-label">Searched part</span>
                        <strong className="numeric">{ref.partNumber}</strong>
                        {ref.partBrand && <small>{ref.partBrand}</small>}
                      </div>
                      <div>
                        <span className="ax-label">Verified alternative</span>
                        <strong className="numeric">{ref.compatiblePartNumber}</strong>
                        {ref.compatibleBrand && <small>{ref.compatibleBrand}</small>}
                      </div>
                      <div className="ax-ref-meta">
                        {ref.filterType && <span>{ref.filterType}</span>}
                        <span>
                          <BadgeCheck size={14} aria-hidden="true" /> Verified: {ref.verifiedSource}
                        </span>
                        {ref.notes && <p>{ref.notes}</p>}
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {data.catalogueMatches.length > 0 && (
                <div className="ax-catalogue-match" data-reveal="up">
                  <span className="ax-label">In our catalogue</span>
                  {data.catalogueMatches.map((p) => (
                    <Link key={p.id} to="/products/$id" params={{ id: p.id }} className="text-link">
                      {p.brand ? `${p.brand} ` : ""}
                      {p.name} · {p.part} <ArrowUpRight size={15} />
                    </Link>
                  ))}
                </div>
              )}

              {!hasResults && !data.error && (
                <div className="ax-no-match" data-reveal="up">
                  <h2>No verified match yet.</h2>
                  <p>
                    We don’t have a verified alternative for this part number. Send it to our team
                    and we’ll check compatibility with you before you buy.
                  </p>
                </div>
              )}

              <div className="ax-lookup-help" data-reveal="fade">
                <a
                  className="ax-btn ax-btn-teal"
                  href={whatsappUrl(
                    `Hello Attestar, please help me find a compatible filter for part number ${q}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} /> Ask on WhatsApp
                </a>
                <Link
                  to="/contact"
                  search={{ subject: `Filter cross-reference request: ${q}` }}
                  className="ax-btn ax-btn-ghost-dark"
                >
                  Request assistance <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          )}

          <p className="ax-lookup-note">
            Always confirm fitment with your engine or generator model. Results are requests for
            assistance, not confirmed orders.
          </p>
        </div>
      </section>
    </>
  );
}
