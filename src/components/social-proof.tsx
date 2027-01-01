import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { customerReviews } from "../lib/customer-reviews";
import { useRevealOnScroll } from "../lib/motion";

export function SocialProof() {
  const [activeIndex, setActiveIndex] = useState(0);
  const featured = customerReviews[activeIndex]!;
  const reviewCount = customerReviews.length;
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + reviewCount) % reviewCount);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % reviewCount);
  };

  return (
    <section
      className="social-proof-section section"
      aria-labelledby="social-proof-title"
      ref={ref}
    >
      <div className="container ax-center-head review-heading">
        <span className="ax-overline" data-reveal="fade">
          CUSTOMER FEEDBACK
        </span>
        <h2 id="social-proof-title" data-reveal="up" data-reveal-delay="70">
          What Our <span>Customers Say</span>
        </h2>
        <p data-reveal="up" data-reveal-delay="140">
          Hear about experiences with Attestar, from finding generator parts to getting practical
          technical support.
        </p>
      </div>

      <div
        className="container social-proof-layout"
        data-reveal-group
        data-reveal-stagger="80"
        data-reveal-base="120"
      >
        <article
          className="social-proof-featured"
          aria-label="Customer experience carousel"
          data-reveal="scale"
        >
          <div className="social-review-topline">
            <span className="social-review-topic">{featured.topic}</span>
            <span className="review-label">
              <span aria-hidden="true">•</span>
              {featured.status === "sample" ? "Illustrative sample" : "Customer review"}
            </span>
          </div>

          <div className="social-review-copy" aria-live="polite" aria-atomic="true">
            <Quote className="social-review-quote-icon" size={22} aria-hidden="true" />
            <blockquote>“{featured.quote}”</blockquote>
          </div>

          <div className="social-review-footer">
            <div className="social-review-attribution">
              <strong>{featured.attribution ?? "Attestar customer experience"}</strong>
              <small>
                {featured.status === "sample"
                  ? "Illustrative content, not verified customer feedback."
                  : featured.attribution
                    ? "Shared with permission."
                    : "Customer identity not provided."}
              </small>
            </div>

            <div className="social-carousel-controls" role="group" aria-label="Review navigation">
              <button
                className="social-carousel-arrow"
                type="button"
                onClick={showPrevious}
                aria-label="Previous experience"
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <button
                className="social-carousel-arrow"
                type="button"
                onClick={showNext}
                aria-label="Next experience"
              >
                <ChevronRight size={17} aria-hidden="true" />
              </button>

              <div
                className="social-carousel-indicators"
                role="group"
                aria-label="Choose an experience"
              >
                {customerReviews.map((review, index) => (
                  <button
                    className={index === activeIndex ? "is-active" : ""}
                    key={review.id}
                    type="button"
                    aria-label={`Show experience ${index + 1} of ${reviewCount}`}
                    aria-current={index === activeIndex ? "true" : undefined}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span />
                  </button>
                ))}
              </div>

              <span className="social-carousel-count" aria-live="polite">
                {String(activeIndex + 1).padStart(2, "0")} / {String(reviewCount).padStart(2, "0")}
              </span>
            </div>
          </div>
        </article>

        <aside
          className="social-proof-experiences"
          aria-labelledby="social-experiences-title"
          data-reveal="up"
        >
          <div className="social-experiences-content">
            <span className="social-experiences-kicker">CUSTOMER EXPERIENCES</span>
            <h3 id="social-experiences-title">Practical support, with clear communication.</h3>
            <ul>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                Help sourcing generator spare parts
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                Guidance on filters and component compatibility
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" />
                Support for servicing, repairs and technical training
              </li>
            </ul>
            <div className="social-experiences-action">
              <a href="#contact" className="social-contact-link">
                Talk to our team <ArrowRight size={16} aria-hidden="true" />
              </a>
              <small>Parts, generator servicing and technical training.</small>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
