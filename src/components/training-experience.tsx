import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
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
import { useRef, useState, type KeyboardEvent } from "react";
import { generalWhatsAppUrl } from "../lib/whatsapp";
import { useDisclosureMotion, usePanelEntrance, useRevealOnScroll } from "../lib/motion";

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
      "Discuss foundational generator operation training, routine inspections and daily equipment care.",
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
      "Discuss generator maintenance, repair concepts and fault diagnosis training interests.",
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
      "Discuss specialised training interests in generator electrical systems, controllers and automatic transfer switches (ATS).",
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

function ContactLink({
  subject,
  children,
  panelItem = false,
  reveal = false,
}: {
  subject: string;
  children: React.ReactNode;
  panelItem?: boolean;
  reveal?: boolean;
}) {
  return (
    <Link
      to="/contact"
      search={{ subject }}
      className="att-button att-button-primary"
      data-panel-item={panelItem ? "" : undefined}
      data-reveal={reveal ? "up" : undefined}
    >
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function TrainingExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useRevealOnScroll(rootRef);
  usePanelEntrance(panelRef, activeIndex);
  useDisclosureMotion(rootRef);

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
    <div className="att-technical-page training-page" ref={rootRef}>
      <section className="att-page-hero" aria-labelledby="training-hero-title">
        <div className="att-container att-hero-layout">
          <div className="att-hero-copy">
            <p className="att-eyebrow" data-reveal="fade" data-reveal-delay="40">
              ATTESTAR COMPANY LIMITED / TECHNICAL TRAINING
            </p>
            <h1 id="training-hero-title" data-reveal="up" data-reveal-delay="100">
              Generator Repair &amp; Maintenance
              <br />
              <span>Training in Rwanda.</span>
            </h1>
            <p className="att-hero-description" data-reveal="up" data-reveal-delay="220">
              Explore generator operation, repair and maintenance training interests with Attestar Company Limited. Contact our team to discuss your training requirements in Rwanda.
            </p>
            <div
              className="att-hero-actions"
              data-reveal-group
              data-reveal-stagger="90"
              data-reveal-base="300"
            >
              <a
                className="att-button att-button-primary"
                href="#training-pathways"
                data-reveal="up"
              >
                Explore Training Areas <ArrowDown size={17} aria-hidden="true" />
              </a>
              <ContactLink subject="Technical training enquiry" reveal>
                Enquire About Training
              </ContactLink>
            </div>
          </div>
          <div className="att-hero-visual" aria-hidden="true">
            <div className="att-visual-frame" data-reveal="visual">
              <span className="att-visual-tag" data-reveal="fade" data-reveal-delay="360">
                TECHNICAL KNOWLEDGE / RW
              </span>
              <div
                className="att-visual-dial att-visual-dial-training"
                data-reveal="scale"
                data-reveal-delay="420"
              >
                <span className="att-dial-core">
                  <BookOpen size={35} strokeWidth={1.35} />
                </span>
                <span className="att-dial-mark att-mark-one">01</span>
                <span className="att-dial-mark att-mark-two">FIELD</span>
                <span className="att-dial-mark att-mark-three">SYSTEMS</span>
              </div>
              <div className="att-waveform" data-reveal="fade" data-reveal-delay="520">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="att-visual-readout" data-reveal="fade" data-reveal-delay="580">
                <span>SKILLS / PRACTICE / SYSTEMS</span>
                <strong>RW / 02</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="att-section-intro" aria-labelledby="training-intro-title">
        <div className="att-container att-centered-intro">
          <p className="att-eyebrow" data-reveal="fade">
            TRAINING OPPORTUNITIES
          </p>
          <h2 id="training-intro-title" data-reveal="up" data-reveal-delay="70">
            Explore Generator Training Areas.
          </h2>
          <p data-reveal="up" data-reveal-delay="140">
            Discover generator operation, maintenance and electrical systems training interests for operators, technicians and engineering teams in Rwanda.
          </p>
          <div className="att-intro-rule" data-reveal="fade" data-reveal-delay="180">
            <i
              className="att-intro-line"
              aria-hidden="true"
              data-reveal="line"
              data-reveal-group
              data-reveal-delay="220"
            />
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
            <p className="att-eyebrow" data-reveal="fade">
              AREAS OF INTEREST
            </p>
            <h2 id="training-pathways-title" data-reveal="up" data-reveal-delay="70">
              Generator Training Areas of Interest.
            </h2>
            <p data-reveal="up" data-reveal-delay="140">
              These are proposed training interests, not confirmed courses. Discuss your goals and
              arrangements directly with Attestar.
            </p>
          </div>
          <div
            className="att-pathway-timeline"
            aria-hidden="true"
            data-reveal-group
            data-reveal-stagger="90"
          >
            <i
              className="att-pathway-line"
              data-reveal="line"
              data-reveal-group
              data-reveal-delay="120"
            />
            {pathways.map((pathway) => (
              <span key={pathway.number} data-reveal="fade">
                <i />
                {pathway.level}
              </span>
            ))}
          </div>
          <div
            className="att-pathway-grid"
            data-reveal-group
            data-reveal-stagger="90"
            data-reveal-base="120"
          >
            {pathways.map((pathway) => {
              const Icon = pathway.icon;
              return (
                <article
                  className={`att-pathway-card ${pathway.dark ? "is-dark" : ""}`}
                  key={pathway.number}
                  data-reveal="up"
                  data-reveal-icon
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
              <p className="att-eyebrow" data-reveal="fade">
                TRAINING EXPLORER
              </p>
              <h2 id="training-explorer-title" data-reveal="up" data-reveal-delay="70">
                Explore Generator Training Topics.
              </h2>
            </div>
            <p data-reveal="up" data-reveal-delay="140">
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
              data-reveal-group
              data-reveal-stagger="55"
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
                    data-reveal="up"
                    data-reveal-icon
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
            <div className="att-explorer-panels" ref={panelRef}>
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
                    <div className="att-panel-kicker" data-panel-item>
                      <span>AREA {String(index + 1).padStart(2, "0")}</span>
                      <span>TRAINING INTEREST</span>
                    </div>
                    <div className="att-panel-title-row" data-panel-item>
                      <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                      <h3>{area.title}</h3>
                    </div>
                    <p className="att-panel-description" data-panel-item>
                      {area.description}
                    </p>
                    <div className="att-panel-divider" data-panel-item />
                    <h4 data-panel-item>Relevant audience</h4>
                    <p className="att-audience-copy" data-panel-item>
                      {area.audience}
                    </p>
                    <h4 className="att-topics-heading" data-panel-item>
                      Topics to discuss
                    </h4>
                    <ul className="att-feature-list">
                      {area.topics.map((topic) => (
                        <li key={topic} data-panel-item>
                          <span>
                            <Check size={14} aria-hidden="true" />
                          </span>
                          {topic}
                        </li>
                      ))}
                    </ul>
                    <ContactLink subject={`Training interest: ${area.title}`} panelItem>
                      Enquire About {area.title}
                    </ContactLink>
                  </div>
                );
              })}
            </div>
          </div>
          <div
            className="att-mobile-explorer att-training-mobile-explorer"
            data-reveal-group
            data-reveal-stagger="60"
          >
            {trainingAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <details
                  className="att-mobile-accordion att-mobile-accordion-light"
                  name="training-accordion"
                  key={area.title}
                  data-disclosure
                  data-reveal="up"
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
                  <div className="att-mobile-accordion-content" data-disclosure-panel>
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
              <p className="att-eyebrow" data-reveal="fade">
                WHO IT MAY SUIT
              </p>
              <h2 id="training-audience-title" data-reveal="up" data-reveal-delay="70">
                Generator Training for Individuals &amp; Technical Teams.
              </h2>
            </div>
            <p data-reveal="up" data-reveal-delay="140">
              Share your role and experience so the conversation can start at the right level.
            </p>
          </div>
          <div className="att-audience-grid" data-reveal-group data-reveal-stagger="80">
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
                <article
                  className="att-audience-card"
                  key={audience.title}
                  data-reveal="up"
                  data-reveal-icon
                >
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
            <p className="att-eyebrow" data-reveal="fade">
              FROM INTEREST TO ARRANGEMENTS
            </p>
            <h2 id="training-process-title" data-reveal="up" data-reveal-delay="70">
              How to Enquire About Generator Training.
            </h2>
          </div>
          <div
            className="att-training-steps"
            data-reveal-group
            data-reveal-stagger="90"
            data-reveal-base="120"
          >
            <span
              className="att-training-line"
              aria-hidden="true"
              data-reveal="line"
              data-reveal-group
              data-reveal-delay="60"
            />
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
              <article className="att-training-step" key={step.number} data-reveal="up">
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className="att-training-faq">
            <div className="att-faq-heading">
              <p className="att-eyebrow" data-reveal="fade">
                TRAINING INFORMATION
              </p>
              <h3 data-reveal="up" data-reveal-delay="70">
                Questions before you enquire?
              </h3>
            </div>
            <div className="att-faq-list" data-reveal-group data-reveal-stagger="60">
              {trainingFaqs.map((faq) => (
                <details
                  className="att-faq-item"
                  key={faq.question}
                  data-disclosure
                  data-reveal="up"
                >
                  <summary>
                    {faq.question}
                    <span aria-hidden="true" />
                  </summary>
                  <div className="att-faq-panel" data-disclosure-panel>
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="att-final-cta" aria-labelledby="training-cta-title">
        <div className="att-container att-final-cta-inner">
          <div>
            <p className="att-eyebrow" data-reveal="fade">
              ATTESTAR COMPANY LIMITED / TECHNICAL TRAINING
            </p>
            <h2 id="training-cta-title" data-reveal="up" data-reveal-delay="70">
              Ready to Discuss Generator Training?
            </h2>
            <p data-reveal="up" data-reveal-delay="140">
              Contact Attestar to discuss your technical training interests, experience and
              available arrangements.
            </p>
          </div>
          <div
            className="att-final-actions"
            data-reveal-group
            data-reveal-stagger="90"
            data-reveal-base="200"
          >
            <ContactLink subject="Technical training enquiry" reveal>
              Enquire About Training
            </ContactLink>
            <a
              className="att-button att-button-outline"
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              data-reveal="up"
            >
              WhatsApp Our Team <MessageCircle size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
