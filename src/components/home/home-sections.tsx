import { Link, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Cable,
  CalendarCheck,
  Cog,
  Cpu,
  Droplets,
  Filter,
  Gauge,
  GraduationCap,
  Headphones,
  Lightbulb,
  MapPin,
  MessageCircle,
  PanelsTopLeft,
  Power,
  RefreshCw,
  Search,
  ShieldCheck,
  Siren,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useId, useRef, useState } from "react";
import { whatsappUrl, generalWhatsAppUrl } from "../../lib/whatsapp";
import { usePanelEntrance, useRevealOnScroll } from "../../lib/motion";

/* 1 — Hero (Frame 4(1)) */
export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  return (
    <section className="ax-hero" aria-labelledby="hero-title" ref={ref}>
      <img
        className="ax-hero-photo"
        src="/images/attestar-hero-generator.webp"
        alt="Industrial diesel generator representing Attestar's generator parts and technical services"
        width={1344}
        height={756}
        fetchPriority="high"
        loading="eager"
        data-reveal="image"
      />
      <div className="ax-hero-shade" aria-hidden="true" data-reveal="fade" />
      <div className="container ax-hero-content">
        <span className="ax-kicker" data-reveal="fade" data-reveal-delay="40">
          Generator parts · Services · Training
        </span>
        <h1
          id="hero-title"
          className="ax-hero-title"
          data-reveal-group
          data-reveal-stagger="90"
          data-reveal-base="120"
        >
          <span data-reveal="up">Reliable Generator</span>
          <em data-reveal="up">Spare Parts & Technical</em>
          <span data-reveal="up">Expertise in Rwanda</span>
        </h1>
        <p className="ax-hero-lead" data-reveal="up" data-reveal-delay="430">
          Attestar Company Limited supplies generator spare parts in Rwanda, with technical
          services, filter identification support and practical generator repair training enquiries
          for technicians and equipment owners.
        </p>
        <div
          className="ax-hero-actions"
          data-reveal-group
          data-reveal-stagger="90"
          data-reveal-base="560"
        >
          <Link to="/products" className="ax-btn ax-btn-teal" data-reveal="up">
            Explore Products <ArrowRight size={17} />
          </Link>
          <Link to="/" hash="training" className="ax-btn ax-btn-ghost" data-reveal="up">
            Discover Training <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 2 — Quick trust bar (Frame 4(1)) */
const trustPoints: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Cog, title: "Generator Parts Support", detail: "Help finding components" },
  { icon: Lightbulb, title: "Technical Knowledge", detail: "Generator & electromechanical" },
  { icon: Filter, title: "Filter Reference Assistance", detail: "Verified alternatives only" },
  { icon: GraduationCap, title: "Practical Technical Training", detail: "Hands-on learning" },
];

export function TrustBar() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  return (
    <section className="ax-trust" aria-label="What Attestar offers" ref={ref}>
      <div className="container ax-trust-row" data-reveal-group data-reveal-stagger="70">
        {trustPoints.map((point) => (
          <div className="ax-trust-item" key={point.title} data-reveal="up" data-reveal-icon>
            <point.icon size={20} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <strong>{point.title}</strong>
              <small>{point.detail}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 4 — Filter cross-reference teaser (compact dark panel) */
export function FilterTeaser() {
  const navigate = useNavigate();
  const [value, setValue] = useState("");
  const inputId = useId();
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  return (
    <section className="ax-filter" aria-labelledby="filter-title" ref={ref}>
      <div className="container">
        <div className="ax-filter-panel" data-reveal="scale">
          <div className="ax-filter-copy" data-reveal="up" data-reveal-delay="140">
            <span className="ax-chip-icon" aria-hidden="true">
              <Filter size={16} />
            </span>
            <h2 id="filter-title">Find the Right Filter for Your Generator.</h2>
            <p>Search using a known filter part number to find verified compatible alternatives.</p>
          </div>
          <div className="ax-filter-search" data-reveal="up" data-reveal-delay="220">
            <form
              className="ax-filter-form"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                const q = value.trim();
                navigate({ to: "/filter-lookup", search: q ? { q } : {} });
              }}
            >
              <label className="ax-filter-input" htmlFor={inputId}>
                <Search size={18} aria-hidden="true" />
                <span className="sr-only">Filter part number</span>
                <input
                  id={inputId}
                  value={value}
                  maxLength={80}
                  onChange={(event) => setValue(event.target.value)}
                  placeholder="Filter part number, e.g. P555095"
                  autoComplete="off"
                />
              </label>
              <button type="submit" className="ax-btn ax-btn-teal">
                Search Filters
              </button>
            </form>
            <div className="ax-filter-meta">
              <span>
                <BadgeCheck size={14} aria-hidden="true" /> Verified records only
              </span>
              <span>
                <MessageCircle size={14} aria-hidden="true" /> No match? We’ll help you check
              </span>
              <Link to="/filter-lookup" className="ax-filter-link">
                Open Filter Lookup <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5 — Technical expertise (Frame 8, tabbed feature panel) */
type ExpertiseArea = {
  id: string;
  label: string;
  icon: LucideIcon;
  summary: string;
  items: { icon: LucideIcon; title: string; text: string }[];
};

const expertiseAreas: ExpertiseArea[] = [
  {
    id: "maintenance",
    label: "Generator Maintenance",
    icon: CalendarCheck,
    summary: "Routine maintenance support to help keep generator systems operating reliably.",
    items: [
      {
        icon: Droplets,
        title: "Oil & filter changes",
        text: "Routine oil changes with fuel and air filter replacement.",
      },
      {
        icon: Gauge,
        title: "Fluid checks",
        text: "Fluid levels checked as part of scheduled servicing.",
      },
      {
        icon: ShieldCheck,
        title: "Safety inspections",
        text: "Inspections that help catch problems before an outage.",
      },
      {
        icon: Activity,
        title: "Load & capacity testing",
        text: "Check the generator can carry the equipment you need to run.",
      },
    ],
  },
  {
    id: "repair",
    label: "Generator Repair",
    icon: Wrench,
    summary: "Technical support for generator components and repair requirements.",
    items: [
      { icon: Power, title: "Starting problems", text: "Help when a generator will not start." },
      {
        icon: Siren,
        title: "Unexpected shutdowns",
        text: "Find out why a unit stops during operation.",
      },
      { icon: Zap, title: "Power loss", text: "Investigate lost power during an outage." },
      {
        icon: RefreshCw,
        title: "Alternator rewinding",
        text: "Support for alternator winding faults.",
      },
    ],
  },
  {
    id: "troubleshooting",
    label: "Technical Troubleshooting",
    icon: Search,
    summary: "Assistance with identifying and understanding generator performance issues.",
    items: [
      {
        icon: MapPin,
        title: "On-site field visits",
        text: "Troubleshooting at your generator’s location.",
      },
      { icon: Cable, title: "Panel wiring", text: "Help with generator and panel wiring." },
      {
        icon: ShieldCheck,
        title: "Safety interlocks",
        text: "Checks on safety switches and interlocks.",
      },
      { icon: Cpu, title: "Sensor faults", text: "Diagnose faulty sensors and warning signals." },
    ],
  },
  {
    id: "electromechanical",
    label: "Electromechanical Support",
    icon: PanelsTopLeft,
    summary: "Support relating to generator electrical and mechanical systems.",
    items: [
      {
        icon: PanelsTopLeft,
        title: "ATS panel checks",
        text: "Automatic transfer switches that move the load when grid power fails.",
      },
      {
        icon: RefreshCw,
        title: "Power transfer",
        text: "Support so the generator takes over smoothly.",
      },
      { icon: Gauge, title: "AVR calibration", text: "Tune the automatic voltage regulator." },
      {
        icon: Lightbulb,
        title: "Voltage stability",
        text: "Investigate flickering lights and unstable voltage.",
      },
    ],
  },
];

export function TechnicalExpertise() {
  const [active, setActive] = useState(expertiseAreas[0]?.id ?? "");
  const area = expertiseAreas.find((a) => a.id === active) ?? expertiseAreas[0];
  const ref = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useRevealOnScroll(ref);
  usePanelEntrance(panelRef, active);
  if (!area) return null;
  return (
    <section id="services" className="ax-expertise" aria-labelledby="expertise-title" ref={ref}>
      <div className="container">
        <div className="ax-center-head">
          <span className="ax-overline" data-reveal="fade">
            Technical expertise
          </span>
          <h2 id="expertise-title" data-reveal="up" data-reveal-delay="70">
            Generator Maintenance, Repair & Technical Services
          </h2>
          <p data-reveal="up" data-reveal-delay="140">
            From generator maintenance and repair to technical troubleshooting, Attestar provides
            support for customers who depend on reliable power equipment.
          </p>
        </div>

        <div
          className="ax-tabs"
          role="tablist"
          aria-label="Service areas"
          data-reveal-group
          data-reveal-stagger="60"
        >
          {expertiseAreas.map((a) => (
            <button
              key={a.id}
              type="button"
              role="tab"
              id={`tab-${a.id}`}
              aria-selected={a.id === area.id}
              aria-controls={`panel-${a.id}`}
              className={a.id === area.id ? "is-active" : ""}
              onClick={() => setActive(a.id)}
              data-reveal="up"
              data-reveal-icon
            >
              <a.icon size={16} aria-hidden="true" />
              {a.label}
            </button>
          ))}
        </div>

        <div
          ref={panelRef}
          className="ax-tab-panel"
          role="tabpanel"
          id={`panel-${area.id}`}
          aria-labelledby={`tab-${area.id}`}
          data-reveal="up"
        >
          <div className="ax-tab-card">
            <h3 data-panel-item>{area.label}</h3>
            <p data-panel-item>{area.summary}</p>
            <div className="ax-tab-card-actions" data-panel-item>
              <a
                href={whatsappUrl(
                  `Hello Attestar, I would like to ask about ${area.label.toLowerCase()}.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="ax-btn ax-btn-teal ax-btn-sm"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
              <Link
                to="/contact"
                search={{ subject: `Service enquiry: ${area.label}` }}
                className="ax-btn ax-btn-line ax-btn-sm"
              >
                Enquire <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
          <ul className="ax-feature-grid">
            {area.items.map((item) => (
              <li key={item.title} data-panel-item>
                <item.icon size={18} strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 6 — Training promotion (Frame 8, highlighted card grid) */
const trainingTopics: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BookOpen,
    title: "Generator Fundamentals",
    text: "Understand generator operation, major components and the basic principles behind power generation.",
  },
  {
    icon: Cog,
    title: "Engine Components",
    text: "Explore the key engine components and understand their individual functions.",
  },
  {
    icon: Droplets,
    title: "Fuel Systems",
    text: "Understand the role of fuel-system components in generator operation and performance.",
  },
  {
    icon: Zap,
    title: "Electrical Systems",
    text: "Develop an understanding of generator electrical components and their functions.",
  },
  {
    icon: CalendarCheck,
    title: "Generator Maintenance",
    text: "Explore maintenance principles, equipment inspection and proper generator care.",
  },
  {
    icon: Search,
    title: "Fault Identification",
    text: "Understand common generator faults and the principles used to investigate technical problems.",
  },
];

export function TrainingPromotion() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  return (
    <section id="training" className="ax-training" aria-labelledby="training-title" ref={ref}>
      <div className="container">
        <div className="ax-center-head">
          <span className="ax-overline" data-reveal="fade">
            Practical training
          </span>
          <h2 id="training-title" data-reveal="up" data-reveal-delay="70">
            Generator Repair & Maintenance Training in Rwanda.
          </h2>
          <p data-reveal="up" data-reveal-delay="140">
            Explore practical generator repair and electromechanical training that connects
            technical knowledge with real equipment, helping learners develop a stronger
            understanding of generator systems, components and maintenance.
          </p>
        </div>
        <div
          className="ax-training-labels"
          aria-label="Training approach"
          data-reveal-group
          data-reveal-stagger="60"
        >
          <span data-reveal="up">
            <BookOpen size={16} aria-hidden="true" /> Practical Learning
          </span>
          <span data-reveal="up">
            <Cog size={16} aria-hidden="true" /> Generator-Focused Topics
          </span>
          <span data-reveal="up">
            <GraduationCap size={16} aria-hidden="true" /> For Aspiring Technicians
          </span>
        </div>
        <div
          className="ax-training-grid"
          data-reveal-group
          data-reveal-stagger="70"
          data-reveal-base="80"
        >
          {trainingTopics.map((topic) => (
            <TopicCard key={topic.title} {...topic} />
          ))}
        </div>
        <p className="ax-training-note" data-reveal="fade" data-reveal-delay="120">
          Interested in developing your technical skills? Contact Attestar to discuss training
          opportunities, schedules and enrollment.
        </p>
        <div
          className="ax-training-actions"
          data-reveal-group
          data-reveal-stagger="80"
          data-reveal-base="160"
        >
          <Link to="/training" className="ax-btn ax-btn-teal" data-reveal="up">
            Explore Training <ArrowRight size={16} />
          </Link>
          <Link
            to="/contact"
            search={{ subject: "Technical training: contact instructor" }}
            className="ax-btn ax-btn-line"
            data-reveal="up"
          >
            Contact Instructor <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TopicCard({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="ax-topic" data-reveal="up" data-reveal-icon>
      <span className="ax-topic-icon">
        <Icon size={18} aria-hidden="true" />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

/* 7 — Why choose Attestar (Frame 7) */
const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Lightbulb,
    title: "Technical Knowledge",
    text: "Generator and electromechanical know-how behind every part, service and training conversation.",
  },
  {
    icon: Cog,
    title: "Generator Parts Support",
    text: "Help identifying components by part number, brand or equipment model, with fitment confirmed first.",
  },
  {
    icon: Wrench,
    title: "Practical Expertise",
    text: "Hands-on servicing, repair and training grounded in real generator work.",
  },
  {
    icon: Headphones,
    title: "Responsive Customer Support",
    text: "Talk to us directly on WhatsApp or send an enquiry, and we’ll confirm the next steps with you.",
  },
];

export function WhyChoose() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  return (
    <section className="ax-why" aria-labelledby="why-title" ref={ref}>
      <div className="container ax-why-layout">
        <div className="ax-why-collage" aria-hidden="true">
          <img
            className="ax-why-img ax-why-img-1"
            src="/products/part-27.jpeg"
            alt=""
            width={400}
            height={400}
            loading="lazy"
            decoding="async"
            data-reveal="left"
          />
          <img
            className="ax-why-img ax-why-img-2"
            src="/generator-training-workshop.webp"
            alt=""
            width={600}
            height={400}
            loading="lazy"
            decoding="async"
            data-reveal="up"
            data-reveal-delay="120"
          />
          <img
            className="ax-why-img ax-why-img-3"
            src="/products/part-00.jpeg"
            alt=""
            width={400}
            height={400}
            loading="lazy"
            decoding="async"
            data-reveal="right"
          />
        </div>
        <div className="ax-why-copy">
          <h2 id="why-title" data-reveal="up">
            Why Choose Attestar?
          </h2>
          <p className="ax-why-lead" data-reveal="up" data-reveal-delay="80">
            One business bringing together generator components, technical support and practical
            skills development.
          </p>
          <div
            className="ax-why-grid"
            data-reveal-group
            data-reveal-stagger="60"
            data-reveal-base="140"
          >
            {reasons.map((reason) => (
              <div key={reason.title} data-reveal="up" data-reveal-icon>
                <reason.icon size={20} strokeWidth={1.5} aria-hidden="true" />
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            ))}
          </div>
          <a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noreferrer"
            className="ax-why-link"
            data-reveal="fade"
            data-reveal-delay="220"
          >
            Talk to our team <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
