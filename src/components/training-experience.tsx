import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CircuitBoard,
  Cog,
  Gauge,
  MessageCircle,
  PlugZap,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { generalWhatsAppUrl } from "../lib/whatsapp";

type TrainingArea = {
  title: string;
  short: string;
  description: string;
  audience: string;
  topics: string[];
  icon: LucideIcon;
};

const pathways = [
  {
    level: "FOUNDATION",
    number: "01",
    title: "Generator Operation & Daily Care",
    description:
      "Foundational training interests covering generator operation and routine equipment care.",
    topics: [
      "Generator operating principles",
      "Routine inspections",
      "Daily equipment care",
      "Safe operating awareness",
    ],
    icon: Gauge,
    dark: false,
  },
  {
    level: "TECHNICAL",
    number: "02",
    title: "Maintenance & Diagnostics",
    description:
      "Technical training interests focused on maintenance practices and fault identification.",
    topics: [
      "Preventive maintenance",
      "Generator components",
      "Electrical controls",
      "Fault diagnosis principles",
    ],
    icon: Wrench,
    dark: true,
  },
  {
    level: "SPECIALIST",
    number: "03",
    title: "Advanced Generator Systems",
    description:
      "Specialised training interests involving generator electrical and control systems.",
    topics: [
      "ATS principles",
      "Alternator principles",
      "Generator controllers",
      "Advanced system concepts",
    ],
    icon: CircuitBoard,
    dark: false,
  },
];

const trainingAreas: TrainingArea[] = [
  {
    title: "Generator Operation",
    short: "Operating principles and routine equipment care.",
    description:
      "An introduction to topics around operating generator equipment and caring for it as part of day-to-day use.",
    audience:
      "Generator operators, facility personnel and people responsible for routine equipment checks.",
    topics: [
      "Operating principles",
      "Routine inspections",
      "Daily care",
      "Safe operating awareness",
    ],
    icon: Gauge,
  },
  {
    title: "Maintenance Practices",
    short: "Maintenance concepts and component awareness.",
    description:
      "Explore maintenance-related topics and the role of generator components in equipment reliability.",
    audience: "Technicians and engineering staff interested in generator maintenance knowledge.",
    topics: [
      "Preventive maintenance concepts",
      "Generator components",
      "Service requirements",
      "Equipment condition",
    ],
    icon: Cog,
  },
  {
    title: "Electrical Controls",
    short: "Control systems and electrical fundamentals.",
    description:
      "Discuss technical learning interests related to generator controls, electrical systems and automatic transfer concepts.",
    audience: "Technicians, electricians and engineering teams working around power systems.",
    topics: [
      "Electrical control principles",
      "ATS concepts",
      "Alternator fundamentals",
      "Control-panel awareness",
    ],
    icon: PlugZap,
  },
  {
    title: "Advanced Systems",
    short: "Generator system concepts and diagnostics.",
    description:
      "A place to discuss more specialised generator system topics and the technical interests of your team.",
    audience:
      "Experienced technicians and organisations with specific technical training interests.",
    topics: [
      "System-level concepts",
      "Fault diagnosis principles",
      "Generator controllers",
      "Advanced requirements discussion",
    ],
    icon: CircuitBoard,
  },
];

const trainingFaqs = [
  {
    question: "Who can enquire about training?",
    answer:
      "Generator operators, technicians, engineering staff and individuals interested in generator-related technical topics can contact Attestar.",
  },
  {
    question: "Can organisations request team training?",
    answer:
      "Organisations can share their team's roles, experience and training interests so arrangements can be discussed directly with Attestar.",
  },
  {
    question: "How can I find out about schedules and fees?",
    answer:
      "Contact Attestar with your training interests and requirements. Schedules, availability and any applicable fees are discussed directly; they are not published here.",
  },
  {
    question: "Is training delivered through this website?",
    answer:
      "No. This page introduces training interests only. Training arrangements are discussed directly with Attestar; there are no online lessons or course purchases on this website.",
  },
];

function ContactLink({ subject, children }: { subject: string; children: React.ReactNode }) {
  return (
    <Link to="/contact" search={{ subject }} className="att-button att-button-primary">
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function TrainingExperience() {
  const [activeIndex, setActiveIndex] = useState(0);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"].includes(event.key))
      return;
    event.preventDefault();
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? trainingAreas.length - 1
          : (index +
              (event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1) +
              trainingAreas.length) %
            trainingAreas.length;
    setActiveIndex(nextIndex);
    event.currentTarget
      .closest("[role='tablist']")
      ?.querySelectorAll<HTMLButtonElement>("[role='tab']")
      [nextIndex]?.focus();
  }

  return (
    <div className="att-technical-page training-page">
      <section className="att-page-hero" aria-labelledby="training-hero-title">
        <div className="att-container att-hero-layout">
          <div className="att-hero-copy">
            <p className="att-eyebrow">ATTESTAR TECHNICAL TRAINING</p>
            <h1 id="training-hero-title">
              Develop Practical
              <br />
              <span>Generator Engineering Skills.</span>
            </h1>
            <p className="att-hero-description">
              Explore technical training opportunities in generator operation, maintenance and
              electrical systems. Contact Attestar to discuss training arrangements in Rwanda.
            </p>
            <div className="att-hero-actions">
              <a className="att-button att-button-primary" href="#training-pathways">
                Explore Training Areas <ArrowDown size={17} aria-hidden="true" />
              </a>
              <ContactLink subject="Technical training enquiry">Enquire About Training</ContactLink>
            </div>
          </div>
          <div className="att-hero-visual" aria-hidden="true">
            <div className="att-visual-frame">
              <span className="att-visual-tag">TECHNICAL KNOWLEDGE / RW</span>
              <div className="att-visual-dial att-visual-dial-training">
                <span className="att-dial-core">
                  <BookOpen size={35} strokeWidth={1.35} />
                </span>
                <span className="att-dial-mark att-mark-one">01</span>
                <span className="att-dial-mark att-mark-two">FIELD</span>
                <span className="att-dial-mark att-mark-three">SYSTEMS</span>
              </div>
              <div className="att-waveform">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="att-visual-readout">
                <span>SKILLS / PRACTICE / SYSTEMS</span>
                <strong>RW / 02</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="att-section-intro" aria-labelledby="training-intro-title">
        <div className="att-container att-centered-intro">
          <p className="att-eyebrow">TRAINING OPPORTUNITIES</p>
          <h2 id="training-intro-title">Explore Our Technical Training Areas.</h2>
          <p>
            Discover training areas relevant to generator operators, technicians and engineering
            teams.
          </p>
          <div className="att-intro-rule">
            <span />
          </div>
        </div>
      </section>

      <section
        id="training-pathways"
        className="att-pathway-section"
        aria-labelledby="training-pathways-title"
      >
        <div className="att-container">
          <div className="att-centered-intro">
            <p className="att-eyebrow">AREAS OF INTEREST</p>
            <h2 id="training-pathways-title">Three ways to begin the conversation.</h2>
            <p>
              These are proposed training interests, not confirmed courses. Discuss your goals and
              arrangements directly with Attestar.
            </p>
          </div>
          <div className="att-pathway-timeline" aria-hidden="true">
            {pathways.map((pathway) => (
              <span key={pathway.number}>
                <i />
                {pathway.level}
              </span>
            ))}
          </div>
          <div className="att-pathway-grid">
            {pathways.map((pathway) => {
              const Icon = pathway.icon;
              return (
                <article
                  className={`att-pathway-card ${pathway.dark ? "is-dark" : ""}`}
                  key={pathway.number}
                >
                  <div className="att-pathway-meta">
                    <span>{pathway.level}</span>
                    <span>{pathway.number}</span>
                  </div>
                  <Icon
                    className="att-pathway-icon"
                    size={27}
                    strokeWidth={1.55}
                    aria-hidden="true"
                  />
                  <h3>{pathway.title}</h3>
                  <p>{pathway.description}</p>
                  <div className="att-pathway-rule" />
                  <ul>
                    {pathway.topics.map((topic) => (
                      <li key={topic}>
                        <Check size={14} aria-hidden="true" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                  <ContactLink subject={`Training interest: ${pathway.title}`}>
                    Enquire About {pathway.level.toLowerCase()} Training
                  </ContactLink>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="att-training-explorer-section" aria-labelledby="training-explorer-title">
        <div className="att-container">
          <div className="att-section-heading">
            <div>
              <p className="att-eyebrow">TRAINING EXPLORER</p>
              <h2 id="training-explorer-title">Choose a technical area.</h2>
            </div>
            <p>
              Tell us what you want to understand better. We can discuss whether it fits your
              training enquiry.
            </p>
          </div>
          <div className="att-explorer att-explorer-light">
            <div
              className="att-explorer-tabs"
              role="tablist"
              aria-label="Training interest areas"
              aria-orientation="vertical"
            >
              {trainingAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <button
                    key={area.title}
                    id={`training-tab-${index}`}
                    className={`att-explorer-tab ${activeIndex === index ? "is-active" : ""}`}
                    role="tab"
                    type="button"
                    aria-selected={activeIndex === index}
                    aria-controls={`training-panel-${index}`}
                    tabIndex={activeIndex === index ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => moveTab(event, index)}
                  >
                    <span className="att-tab-icon">
                      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="att-tab-copy">
                      <strong>{area.title}</strong>
                      <small>{area.short}</small>
                    </span>
                    <span className="att-tab-indicator" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
            <div className="att-explorer-panels">
              {trainingAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <div
                    key={activeIndex === index ? `${area.title}-${activeIndex}` : area.title}
                    id={`training-panel-${index}`}
                    className="att-explorer-panel"
                    role="tabpanel"
                    aria-labelledby={`training-tab-${index}`}
                    tabIndex={0}
                    hidden={activeIndex !== index}
                  >
                    <div className="att-panel-kicker">
                      <span>AREA {String(index + 1).padStart(2, "0")}</span>
                      <span>TRAINING INTEREST</span>
                    </div>
                    <div className="att-panel-title-row">
                      <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                      <h3>{area.title}</h3>
                    </div>
                    <p className="att-panel-description">{area.description}</p>
                    <div className="att-panel-divider" />
                    <h4>Relevant audience</h4>
                    <p className="att-audience-copy">{area.audience}</p>
                    <h4 className="att-topics-heading">Topics to discuss</h4>
                    <ul className="att-feature-list">
                      {area.topics.map((topic) => (
                        <li key={topic}>
                          <span>
                            <Check size={14} aria-hidden="true" />
                          </span>
                          {topic}
                        </li>
                      ))}
                    </ul>
                    <ContactLink subject={`Training interest: ${area.title}`}>
                      Enquire About {area.title}
                    </ContactLink>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="att-mobile-explorer att-training-mobile-explorer">
            {trainingAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <details
                  className="att-mobile-accordion att-mobile-accordion-light"
                  name="training-accordion"
                  key={area.title}
                >
                  <summary>
                    <span className="att-tab-icon">
                      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="att-mobile-accordion-title">
                      <strong>{area.title}</strong>
                      <small>{area.short}</small>
                    </span>
                    <span className="att-mobile-accordion-mark" aria-hidden="true" />
                  </summary>
                  <div className="att-mobile-accordion-content">
                    <span className="att-mobile-accordion-label">
                      AREA {String(index + 1).padStart(2, "0")} / TRAINING INTEREST
                    </span>
                    <p>{area.description}</p>
                    <h4>Relevant audience</h4>
                    <p>{area.audience}</p>
                    <h4>Topics to discuss</h4>
                    <ul>
                      {area.topics.map((topic) => (
                        <li key={topic}>
                          <Check size={14} aria-hidden="true" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                    <ContactLink subject={`Training interest: ${area.title}`}>
                      Enquire About {area.title}
                    </ContactLink>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      <section className="att-audience-section" aria-labelledby="training-audience-title">
        <div className="att-container">
          <div className="att-section-heading att-section-heading-light">
            <div>
              <p className="att-eyebrow">WHO IT MAY SUIT</p>
              <h2 id="training-audience-title">Training for Individuals & Technical Teams.</h2>
            </div>
            <p>Share your role and experience so the conversation can start at the right level.</p>
          </div>
          <div className="att-audience-grid">
            {[
              {
                title: "Generator Operators",
                text: "For personnel responsible for operating and monitoring generator equipment.",
                icon: Gauge,
              },
              {
                title: "Technicians",
                text: "For technicians interested in developing generator maintenance and troubleshooting knowledge.",
                icon: Wrench,
              },
              {
                title: "Engineering Teams",
                text: "For organisations seeking technical training arrangements for their personnel.",
                icon: Users,
              },
            ].map((audience) => {
              const Icon = audience.icon;
              return (
                <article className="att-audience-card" key={audience.title}>
                  <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{audience.title}</h3>
                  <p>{audience.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="att-training-info-section" aria-labelledby="training-process-title">
        <div className="att-container">
          <div className="att-centered-intro">
            <p className="att-eyebrow">FROM INTEREST TO ARRANGEMENTS</p>
            <h2 id="training-process-title">How to Enquire About Training.</h2>
          </div>
          <div className="att-training-steps">
            {[
              {
                number: "01",
                title: "Select Your Training Interest",
                text: "Choose an area or describe a specific technical topic.",
              },
              {
                number: "02",
                title: "Share Your Requirements",
                text: "Tell us about your experience, team and learning goals.",
              },
              {
                number: "03",
                title: "Discuss Training Arrangements",
                text: "Contact Attestar to discuss suitable arrangements and availability.",
              },
            ].map((step) => (
              <article className="att-training-step" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className="att-training-faq">
            <div className="att-faq-heading">
              <p className="att-eyebrow">TRAINING INFORMATION</p>
              <h3>Questions before you enquire?</h3>
            </div>
            <div className="att-faq-list">
              {trainingFaqs.map((faq) => (
                <details className="att-faq-item" key={faq.question}>
                  <summary>
                    {faq.question}
                    <span aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="att-final-cta" aria-labelledby="training-cta-title">
        <div className="att-container att-final-cta-inner">
          <div>
            <p className="att-eyebrow">ATTESTAR TECHNICAL TRAINING</p>
            <h2 id="training-cta-title">Ready to Discuss Your Training?</h2>
            <p>
              Contact Attestar to discuss your technical training interests, experience and
              available arrangements.
            </p>
          </div>
          <div className="att-final-actions">
            <ContactLink subject="Technical training enquiry">Enquire About Training</ContactLink>
            <a
              className="att-button att-button-outline"
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Our Team <MessageCircle size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
