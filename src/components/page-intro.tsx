import { useRef, type ReactNode } from "react";
import { useRevealOnScroll } from "../lib/motion";

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  return (
    <section className="page-intro" ref={ref}>
      <div className="container">
        <span className="eyebrow" data-reveal="fade">
          {eyebrow}
        </span>
        <h1 data-reveal="up" data-reveal-delay="80">
          {title}
        </h1>
        <p data-reveal="up" data-reveal-delay="160">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}
