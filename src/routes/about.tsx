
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
      "Learn about Attestar Company Limited, a Rwanda-based supplier of generator spare parts, technical services and generator maintenance training enquiries.",
      "/about",
      {
        breadcrumb: "About Attestar",
        image: "/images/seo-home.jpg",
      },
    ),
  component: About,
});

function About() {
  const ref = useRef<HTMLDivElement>(null);

  useRevealOnScroll(ref);

  return (
    <div className="about-page" ref={ref}>
      <PageIntro
        eyebrow="ABOUT ATTESTAR COMPANY LIMITED"
        title={
          <>
            Supporting Rwanda’s
            <br />
            <span>Generator Industry.</span>
          </>
        }
        description="Generator spare parts, technical services and practical training enquiries for generator owners, technicians and businesses in Rwanda."
      />

      <section className="section about-story">
        <div className="container intro-grid">
          <div className="intro-visual dark-photo" data-reveal="clip">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_q6vs8dq6vs8dq6vs-IEZ1pPXvdgGIJsDvO5FvWfBRzrnIGw.jpeg"
              alt="Industrial diesel generator representing Attestar's generator parts and technical services in Rwanda"
              width={1344}
              height={756}
              fetchPriority="high"
            />

            <span className="photo-credit">
              Supplied studio imagery
            </span>
          </div>

          <div>
            <span
              className="eyebrow"
              data-reveal="fade"
              data-reveal-delay="120"
            >
              ONE CONNECTED APPROACH
            </span>

            <h2 data-reveal="up" data-reveal-delay="170">
              Generator Parts and Service.
              <br />
              Technical Training.
            </h2>

            <p data-reveal="up" data-reveal-delay="230">
              Attestar Company Limited supports generator owners,
              facility teams, technicians and businesses in Rwanda
              with generator spare parts, technical service
              enquiries and practical training opportunities.
            </p>

            <p data-reveal="up" data-reveal-delay="290">
              Whether you are looking for generator filters, engine
              components, electrical parts or maintenance support,
              share your generator make, model and requirements
              with our team. We will confirm parts compatibility,
              service scope and availability before work begins.
            </p>

            <Link
              to="/contact"
              className="text-link"
              data-reveal="fade"
              data-reveal-delay="350"
            >
              Contact Attestar Company Limited
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section alternate-section">
        <div className="container">
          <span className="eyebrow" data-reveal="fade">
            WHAT GUIDES OUR APPROACH
          </span>

          <h2 data-reveal="up" data-reveal-delay="70">
            Generator Parts, Services & Training.
          </h2>

          <div
            className="about-values"
            data-reveal-group
            data-reveal-stagger="90"
            data-reveal-base="120"
          >
            {[
              {
                title: "Generator Spare Parts",
                text: "Explore generator spare parts in Rwanda, including filters, engine components and electrical parts. We confirm compatibility with your equipment before ordering.",
                link: "/products" as const,
                linkText: "Explore Generator Parts",
              },
              {
                title: "Technical Services",
                text: "Discuss generator repair, scheduled maintenance, troubleshooting and electrical service requirements with the Attestar team.",
                link: "/services" as const,
                linkText: "Explore Our Services",
              },
              {
                title: "Generator Training",
                text: "Enquire about generator operation, maintenance and technical training for operators, technicians and engineering teams.",
                link: "/training" as const,
                linkText: "Explore Training Enquiries",
              },
            ].map((v, i) => (
              <div key={v.title} data-reveal="up">
                <span className="eyebrow">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3>{v.title}</h3>

                <p>{v.text}</p>

                <Link to={v.link} className="text-link">
                  {v.linkText}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          <div
            className="truth-note"
            data-reveal="up"
            data-reveal-delay="160"
          >
            Parts compatibility, service availability and
            applicable equipment requirements are confirmed
            with you before work begins.
          </div>
        </div>
      </section>

      <ClosingCTA />
    </div>
  );
}
