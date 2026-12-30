import { useEffect, type RefObject } from "react";

const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

export function usePageMotion(pathname: string, mainRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    // Write the progress variable on the bar itself so scrolling never invalidates
    // styles for the whole document (the root element carries :has() header rules).
    const bar = document.querySelector<HTMLElement>(".att-scroll-progress");
    if (!bar) return;
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      bar.style.setProperty("--att-scroll-progress", `${progress}%`);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [pathname]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const main = mainRef.current;
    if (!main) return;

    if (!reduceMotion) {
      main.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 250, easing: ease },
      );

      const revealSelectors = [
        ".section-heading",
        ".page-intro .eyebrow",
        ".page-intro h1",
        ".page-intro p",
        ".page-intro > .container > .button",
        ".catalogue-toolbar",
        ".intro-visual",
        ".intro-grid > div:not(.intro-visual)",
        ".about-values > div",
        ".truth-note",
        ".closing-inner > div",
        ".closing-inner > .button",
        ".product-card",
        ".product-grid > article",
        ".product-grid > a",
        ".service-card",
        ".att-service-card",
        ".att-pathway-card",
        ".att-process-step",
        ".att-faq-item",
        ".ax-trust-item",
        ".ax-filter-panel",
        ".ax-section-heading",
        ".ax-service-card",
        ".ax-training-card",
        ".ax-why-card",
        ".social-proof-card",
        ".ax-lookup-inner",
        ".ax-ref-card",
        ".ax-catalogue-match",
        ".ax-no-match",
        ".contact-card",
        ".contact-form",
      ];

      const elements = Array.from(main.querySelectorAll<HTMLElement>(revealSelectors.join(",")));
      elements.forEach((element, index) => {
        element.classList.add("att-reveal");
        element.style.setProperty("--att-delay", `${Math.min(index % 8, 7) * 70}ms`);
      });

      const hero = main.querySelector<HTMLElement>(".ax-hero");
      if (hero) {
        hero.classList.add("att-hero-ready");
        hero.querySelector(".ax-kicker")?.classList.add("att-hero-sequence-1");
        hero.querySelector(".ax-hero-title")?.classList.add("att-hero-sequence-2");
        hero.querySelector(".ax-hero-lead")?.classList.add("att-hero-sequence-3");
        hero.querySelector(".ax-hero-actions")?.classList.add("att-hero-sequence-4");
        hero.querySelector(".ax-hero-photo")?.classList.add("att-hero-sequence-image");
      }

      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -48px" },
        );
        elements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
      }

      elements.forEach((element) => element.classList.add("is-visible"));

    }
  }, [pathname, mainRef]);
}
