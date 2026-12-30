import { useRef } from "react";
import { MessageCircle, Wrench } from "lucide-react";
import { customerReviews } from "../lib/customer-reviews";
import { useRevealOnScroll } from "../lib/motion";
export function SocialProof() {
  const featured = customerReviews[0]!;
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  return (
    <section
      className="social-proof-section section"
      aria-labelledby="social-proof-title"
      ref={ref}
    >
      <div className="container ax-center-head review-heading">
        <span className="ax-overline" data-reveal="fade">
          CUSTOMER EXPERIENCES
        </span>
        <h2 id="social-proof-title" data-reveal="up" data-reveal-delay="70">
          What Our Customers Say
        </h2>
        <p data-reveal="up" data-reveal-delay="140">
          Discover customer experiences with Attestar Company Limited, from sourcing generator spare
          parts to finding compatible filters and accessing technical training.
        </p>
      </div>
      <p className="container social-sample-note" data-reveal="fade" data-reveal-delay="180">
        Sample content — illustrative copy, not verified Attestar customer reviews.
      </p>
      <div
        className="container social-proof-layout"
        data-reveal-group
        data-reveal-stagger="80"
        data-reveal-base="120"
      >
        <article className="social-proof-featured" data-reveal="scale">
          <span className="review-label">
            {featured.status === "sample" ? "Sample experience" : "Customer experience"}
          </span>
          <blockquote>“{featured.quote}”</blockquote>
          <div className="social-featured-author">
            <span className="social-avatar">
              <Wrench size={18} />
            </span>
            <span>
              <strong>{featured.topic}</strong>
              <small>{featured.attribution ?? "Illustrative sample · no customer identity"}</small>
            </span>
          </div>
        </article>
        <div
          className="social-post-grid"
          data-reveal-group
          data-reveal-stagger="70"
          data-reveal-base="120"
        >
          {customerReviews.slice(1).map((r) => (
            <article className="social-post-card" key={r.id} data-reveal="up">
              <div className="social-post-topline">
                <span className="social-author-copy">
                  <strong>{r.topic}</strong>
                  <small>
                    {r.status === "sample"
                      ? "Sample experience · not a genuine review"
                      : r.attribution}
                  </small>
                </span>
                <MessageCircle size={16} aria-hidden="true" />
              </div>
              <p className="social-post-quote">“{r.quote}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
