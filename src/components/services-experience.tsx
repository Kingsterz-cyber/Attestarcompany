import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircuitBoard,
  ClipboardCheck,
  Cog,
  Gauge,
  MessageCircle,
  PlugZap,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { generalWhatsAppUrl } from "../lib/whatsapp";
import { useDisclosureMotion, usePanelEntrance, useRevealOnScroll } from "../lib/motion";

type Service = {
  title: string;
  short: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  label: string;
};

const services: Service[] = [
  {
    title: "Generator Repair",
    short: "Starting, shutdown and performance concerns.",
    description:
      "Technical assistance for generator faults, starting difficulties and equipment performance concerns. The appropriate scope is discussed after we understand the equipment and symptoms.",
    points: [
      "Generator fault assessment",
      "Starting problem troubleshooting",
      "Component inspection",
      "Repair support and next-step discussion",
    ],
    icon: Wrench,
    label: "FAULT & REPAIR SUPPORT",
  },
  {
    title: "Preventive Maintenance",
    short: "Routine care and maintenance planning.",
    description:
      "Discuss routine generator care, service requirements and maintenance needs with our team. Work scope and suitable intervals depend on the equipment and its operating conditions.",
    points: [
      "Equipment condition checks",
      "Oil and filter support",
      "Maintenance recommendations",
      "Service requirements review",
    ],
    icon: ClipboardCheck,
    label: "ROUTINE EQUIPMENT CARE",
  },
  {
    title: "Electrical Systems",
    short: "ATS, alternator and electrical control enquiries.",
    description:
      "Technical enquiries for generator electrical systems, including automatic transfer switches, alternators and voltage-control concerns. Confirm the equipment details so the right support can be discussed.",
    points: [
      "ATS panel enquiries",
      "Alternator and voltage concerns",
      "Electrical control checks",
      "System requirements discussion",
    ],
    icon: CircuitBoard,
    label: "CONTROLS & POWER",
  },
  {
    title: "Technical Troubleshooting",
    short: "Investigate symptoms and identify next steps.",
    description:
      "Share what the generator is doing, when the issue occurs and any available fault indication. Our team can discuss troubleshooting support and the information needed to assess the concern.",
    points: [
      "Fault symptom review",
      "Sensor and wiring enquiries",
      "Control-panel concerns",
      "Technical next-step guidance",
    ],
    icon: Activity,
    label: "FAULT ASSESSMENT",
  },
  {
    title: "Generator Component Support",
    short: "Part identification and compatibility enquiries.",
    description:
      "Get help discussing generator components and the details needed to identify a part. Compatibility is checked against the equipment information you provide before an alternative is considered.",
    points: [
      "Part number identification",
      "Component condition discussion",
      "Generator make and model review",
      "Compatibility enquiry support",
    ],
    icon: Cog,
    label: "PARTS & COMPONENTS",
  },
];

const coverage = [
  {
    title: "Inspection",
    icon: Gauge,
    points: ["Equipment condition checks", "Component assessment", "Maintenance recommendations"],
  },
  {
    title: "Maintenance",
    icon: ClipboardCheck,
    points: ["Routine servicing enquiries", "Oil and filter support", "Preventive maintenance"],
  },
  {
    title: "Technical Support",
    icon: PlugZap,
    points: ["Fault troubleshooting", "Repair enquiries", "Technical guidance"],
  },
];

const serviceFaqs = [
  {
    question: "How do I request generator repair?",
    answer:
      "Use the enquiry form and include your generator make, model, location and a short description of the fault. The team will discuss the appropriate scope and next steps.",
  },
  {
    question: "What information should I provide about my generator?",
    answer:
      "Share the make and model, any visible serial or part numbers, the symptoms you have noticed and where the equipment is located. Photos of labels can help identify the equipment.",
  },
  {
    question: "Can I request maintenance support?",
    answer:
      "Yes. Describe the generator and the maintenance support you are looking for. The suitable scope and availability are discussed directly with Attestar.",
  },
  {
    question: "How do I confirm service availability?",
    answer:
      "Contact the team with your location and service requirements. Availability and arrangements are confirmed after the enquiry is reviewed.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Send the equipment details and the work or parts required through the enquiry form. Attestar will discuss the information needed to prepare an applicable quotation.",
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

export function ServicesExperience() {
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
          ? services.length - 1
          : (index +
              (event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1) +
              services.length) %
            services.length;
    setActiveIndex(nextIndex);
    event.currentTarget
      .closest("[role='tablist']")
      ?.querySelectorAll<HTMLButtonElement>("[role='tab']")
      [nextIndex]?.focus();
  }

  return (
    <div className="att-technical-page services-page" ref={rootRef}>
      <section className="att-page-hero" aria-labelledby="services-hero-title">
        <div className="att-container att-hero-layout">
          <div className="att-hero-copy">
            <p className="att-eyebrow" data-reveal="fade" data-reveal-delay="40">
              ATTESTAR TECHNICAL SERVICES
            </p>
            <h1 id="services-hero-title" data-reveal="up" data-reveal-delay="100">
              Reliable Power.
              <br />
              <span>Expert Technical Support.</span>
            </h1>
            <p className="att-hero-description" data-reveal="up" data-reveal-delay="220">
              From generator maintenance and repair to electrical troubleshooting, Attestar Company
              Limited provides technical support for businesses, technicians and generator owners
              across Rwanda.
            </p>
            <div
              className="att-hero-actions"
              data-reveal-group
              data-reveal-stagger="90"
              data-reveal-base="300"
            >
              <a
                className="att-button att-button-primary"
                href="#service-explorer"
                data-reveal="up"
              >
                Explore Services <ArrowDown size={17} aria-hidden="true" />
              </a>
              <ContactLink subject="Service quotation enquiry" reveal>
                Request a Quote
              </ContactLink>
            </div>
          </div>
          <div className="att-hero-visual" aria-hidden="true">
            <div className="att-visual-frame" data-reveal="visual">
              <span className="att-visual-tag" data-reveal="fade" data-reveal-delay="360">
                POWER SYSTEMS / RW
              </span>
              <div className="att-visual-dial" data-reveal="scale" data-reveal-delay="420">
                <span className="att-dial-core">
                  <ZapGraphic />
                </span>
                <span className="att-dial-mark att-mark-one">01</span>
                <span className="att-dial-mark att-mark-two">50 Hz</span>
                <span className="att-dial-mark att-mark-three">400 V</span>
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
                <span>TECHNICAL SUPPORT</span>
                <strong>RW / 01</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="att-section-intro" aria-labelledby="services-intro-title">
        <div className="att-container att-centered-intro">
          <p className="att-eyebrow" data-reveal="fade">
            OUR EXPERTISE
          </p>
          <h2 id="services-intro-title" data-reveal="up" data-reveal-delay="70">
            Technical Services for Reliable Power.
          </h2>
          <p data-reveal="up" data-reveal-delay="140">
            Explore our technical service areas and find the right support for your generator and
            power equipment.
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
        id="service-explorer"
        className="att-explorer-section"
        aria-labelledby="service-explorer-title"
      >
        <div className="att-container">
          <div className="att-section-heading att-section-heading-light">
            <div>
              <p className="att-eyebrow" data-reveal="fade">
                SERVICE EXPLORER
              </p>
              <h2 id="service-explorer-title" data-reveal="up" data-reveal-delay="70">
                Find the right technical support.
              </h2>
            </div>
            <p data-reveal="up" data-reveal-delay="140">
              Select an area to see what you can discuss with our team.
            </p>
          </div>
          <div className="att-explorer">
            <div
              className="att-explorer-tabs"
              role="tablist"
              aria-label="Technical service areas"
              aria-orientation="vertical"
              data-reveal-group
              data-reveal-stagger="55"
            >
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <button
                    key={service.title}
                    id={`service-tab-${index}`}
                    className={`att-explorer-tab ${activeIndex === index ? "is-active" : ""}`}
                    role="tab"
                    type="button"
                    aria-selected={activeIndex === index}
                    aria-controls={`service-panel-${index}`}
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
                      <strong>{service.title}</strong>
                      <small>{service.short}</small>
                    </span>
                    <span className="att-tab-indicator" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
            <div className="att-explorer-panels" ref={panelRef}>
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div
                    key={activeIndex === index ? `${service.title}-${activeIndex}` : service.title}
                    id={`service-panel-${index}`}
                    className="att-explorer-panel"
                    role="tabpanel"
                    aria-labelledby={`service-tab-${index}`}
                    tabIndex={0}
                    hidden={activeIndex !== index}
                  >
                    <div className="att-panel-kicker" data-panel-item>
                      <span>SERVICE {String(index + 1).padStart(2, "0")}</span>
                      <span>{service.label}</span>
                    </div>
                    <div className="att-panel-title-row" data-panel-item>
                      <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                      <h3>{service.title}</h3>
                    </div>
                    <p className="att-panel-description" data-panel-item>
                      {service.description}
                    </p>
                    <div className="att-panel-divider" data-panel-item />
                    <h4 data-panel-item>What this service covers</h4>
                    <ul className="att-feature-list">
                      {service.points.map((point) => (
                        <li key={point} data-panel-item>
                          <span>
                            <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                    <ContactLink subject={`Service enquiry: ${service.title}`} panelItem>
                      Discuss {service.title}
                    </ContactLink>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="att-mobile-explorer" data-reveal-group data-reveal-stagger="60">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <details
                  className="att-mobile-accordion"
                  name="service-accordion"
                  key={service.title}
                  data-disclosure
                  data-reveal="up"
                >
                  <summary>
                    <span className="att-tab-icon">
                      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="att-mobile-accordion-title">
                      <strong>{service.title}</strong>
                      <small>{service.short}</small>
                    </span>
                    <span className="att-mobile-accordion-mark" aria-hidden="true" />
                  </summary>
                  <div className="att-mobile-accordion-content" data-disclosure-panel>
                    <span className="att-mobile-accordion-label">
                      SERVICE {String(index + 1).padStart(2, "0")} / {service.label}
                    </span>
                    <p>{service.description}</p>
                    <h4>What this service covers</h4>
                    <ul>
                      {service.points.map((point) => (
                        <li key={point}>
                          <Check size={14} aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <ContactLink subject={`Service enquiry: ${service.title}`}>
                      Discuss {service.title}
                    </ContactLink>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      <section className="att-coverage-section" aria-labelledby="coverage-title">
        <div className="att-container">
          <div className="att-centered-intro att-coverage-intro">
            <p className="att-eyebrow" data-reveal="fade">
              SERVICE COVERAGE
            </p>
            <h2 id="coverage-title" data-reveal="up" data-reveal-delay="70">
              Support Across Your Generator&apos;s Lifecycle.
            </h2>
            <p data-reveal="up" data-reveal-delay="140">
              From routine care to technical fault assessment, explore the areas where our team can
              assist.
            </p>
          </div>
          <div className="att-timeline-grid">
            <div
              className="att-timeline-track"
              aria-hidden="true"
              data-reveal-group
              data-reveal-stagger="90"
            >
              <i
                className="att-timeline-line"
                data-reveal="line"
                data-reveal-group
                data-reveal-delay="120"
              />
              {coverage.map((item) => (
                <span key={item.title} data-reveal="fade">
                  <i />
                  {item.title}
                </span>
              ))}
            </div>
            <div
              className="att-coverage-cards"
              data-reveal-group
              data-reveal-stagger="80"
              data-reveal-base="120"
            >
              {coverage.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article
                    className="att-coverage-card"
                    key={item.title}
                    data-reveal="up"
                    data-reveal-icon
                  >
                    <div className="att-card-number">
                      0{index + 1}
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <h3>{item.title}</h3>
                    <ul>
                      {item.points.map((point) => (
                        <li key={point}>
                          <Check size={15} aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="att-process-section" aria-labelledby="service-process-title">
        <div className="att-container">
          <div className="att-section-heading att-section-heading-light">
            <div>
              <p className="att-eyebrow" data-reveal="fade">
                A CLEAR NEXT STEP
              </p>
              <h2 id="service-process-title" data-reveal="up" data-reveal-delay="70">
                How to Request a Service.
              </h2>
            </div>
            <p data-reveal="up" data-reveal-delay="140">
              Start with the details you have. The scope and arrangements can be discussed directly.
            </p>
          </div>
          <div
            className="att-process-grid"
            data-reveal-group
            data-reveal-stagger="90"
            data-reveal-base="160"
          >
            <span
              className="att-process-line"
              aria-hidden="true"
              data-reveal="line"
              data-reveal-group
              data-reveal-delay="80"
            />
            {[
              {
                number: "01",
                title: "Share Equipment Details",
                text: "Provide your generator model, location and a description of the issue.",
                icon: ClipboardCheck,
              },
              {
                number: "02",
                title: "Discuss Your Requirements",
                text: "Our team reviews your enquiry and discusses the technical support required.",
                icon: MessageCircle,
              },
              {
                number: "03",
                title: "Confirm Arrangements",
                text: "Discuss the next steps, service availability and applicable quotation.",
                icon: ArrowRight,
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <article className="att-process-step" key={step.number} data-reveal="up">
                  <span className="att-step-number">{step.number}</span>
                  <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="att-faq-section" aria-labelledby="service-faq-title">
        <div className="att-container att-faq-layout">
          <div className="att-faq-heading">
            <p className="att-eyebrow" data-reveal="fade">
              COMMON QUESTIONS
            </p>
            <h2 id="service-faq-title" data-reveal="up" data-reveal-delay="70">
              Service Information.
            </h2>
            <p data-reveal="up" data-reveal-delay="140">
              Details that help you start a useful conversation with our technical team.
            </p>
          </div>
          <div className="att-faq-list" data-reveal-group data-reveal-stagger="60">
            {serviceFaqs.map((faq) => (
              <details className="att-faq-item" key={faq.question} data-disclosure data-reveal="up">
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
      </section>

      <section className="att-final-cta" aria-labelledby="services-cta-title">
        <div className="att-container att-final-cta-inner">
          <div>
            <p className="att-eyebrow" data-reveal="fade">
              ATTESTAR TECHNICAL SERVICES
            </p>
            <h2 id="services-cta-title" data-reveal="up" data-reveal-delay="70">
              Need Technical Support?
            </h2>
            <p data-reveal="up" data-reveal-delay="140">
              Tell us about your generator and the assistance you need. Our team will help you
              discuss the appropriate next steps.
            </p>
          </div>
          <div
            className="att-final-actions"
            data-reveal-group
            data-reveal-stagger="90"
            data-reveal-base="200"
          >
            <ContactLink subject="Service enquiry" reveal>
              Request a Service Quote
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

function ZapGraphic() {
  return <span className="att-zap-graphic" />;
}
