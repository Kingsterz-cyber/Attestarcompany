import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "../components/page-intro";
import { ClosingCTA } from "../components/site-layout";
import { useRevealOnScroll } from "../lib/motion";
import { pageHead } from "../lib/site";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Attestar Company Limited in Rwanda",
      "Meet Attestar Company Limited: generator parts, technical support and practical training enquiries for generator owners, technicians and businesses in Rwanda.",
      "/about",
      { breadcrumb: "About Attestar", image: "/images/seo-home.jpg" },
    ),
  component: About,
});
function About() {
  const ref = useRef<HTMLDivElement>(null);
  useRevealOnScroll(ref);
  return (
    <div className="about-page" ref={ref}>
      <PageIntro
        eyebrow="OUR APPROACH"
        title={
          <>
            Supporting Rwanda’s
            <br />
            <span>Generator Industry.</span>
          </>
        }
        description="Parts, practical repair support and training for generator operators and technicians."
      />
      <section className="section about-story">
        <div className="container intro-grid">
          <div className="intro-visual dark-photo" data-reveal="clip">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_q6vs8dq6vs8dq6vs-IEZ1pPXvdgGIJsDvO5FvWfBRzrnIGw.jpeg"
              alt="Industrial diesel generator in a studio setting"
              width={1344}
              height={756}
              fetchPriority="high"
              decoding="async"
            />
            <span className="photo-credit">Supplied studio imagery</span>
          </div>
          <div>
            <span className="eyebrow" data-reveal="fade" data-reveal-delay="120">
              ONE CONNECTED APPROACH
            </span>
            <h2 data-reveal="up" data-reveal-delay="170">
              Parts and service.
              <br />
              Practical training.
            </h2>
            <p data-reveal="up" data-reveal-delay="230">
              Attestar helps generator owners, facility teams and technicians find parts, discuss
              service and build the skills to care for their equipment.
            </p>
            <p data-reveal="up" data-reveal-delay="290">
              Share your generator make, model and needs. We’ll confirm the service scope,
              applicable standards and availability before work begins.
            </p>
            <Link to="/contact" className="text-link" data-reveal="fade" data-reveal-delay="350">
              Talk about your requirements <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section alternate-section">
        <div className="container">
          <span className="eyebrow" data-reveal="fade">
            WHAT GUIDES THE APPROACH
          </span>
          <h2 data-reveal="up" data-reveal-delay="70">
            Precision. Clarity. Practical thinking.
          </h2>
          <div
            className="about-values"
            data-reveal-group
            data-reveal-stagger="90"
            data-reveal-base="120"
          >
            {[
              {
                title: "Parts",
                text: "Explore generator components. We confirm fitment with your equipment details before ordering.",
              },
              {
                title: "Service",
                text: "Discuss repairs, scheduled servicing, wiring and generator testing with our team.",
              },
              {
                title: "Training",
                text: "Choose practical courses for operators, technicians and engineering teams.",
              },
            ].map((v, i) => (
              <div key={v.title} data-reveal="up">
                <span className="eyebrow">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
          <div className="truth-note" data-reveal="up" data-reveal-delay="160">
            Parts fitment, service availability and applicable equipment standards are confirmed
            with you before work begins.
          </div>
        </div>
      </section>
      <ClosingCTA />
    </div>
  );
}
