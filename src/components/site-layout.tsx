import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X, ArrowRight, Zap } from "lucide-react";
import { companyName, companyDescriptor } from "../lib/site";
import { generalWhatsAppUrl, whatsappDisplay } from "../lib/whatsapp";
import { MOTION, prefersReducedMotion, useRevealOnScroll } from "../lib/motion";

import { OrderButton } from "./order-experience";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/training", label: "Training" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

const footerNavigation = [
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/training", label: "Training" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
  { to: "/filter-lookup", label: "Filter Lookup" },
] as const;

export function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark">
        <Zap size={21} strokeWidth={1.8} />
      </span>
      <span>
        <strong>
          {companyName}
          <span className="brand-dot">.</span>
        </strong>
        <small>{companyDescriptor}</small>
      </span>
    </span>
  );
}

function isNavActive(to: string, path: string) {
  return (
    path === to ||
    (to === "/products" && (path.startsWith("/products/") || path === "/filter-lookup"))
  );
}

/**
 * Mobile navigation is kept mounted just long enough to play its exit motion.
 * The header's scroll state and layout are untouched.
 */
function MobileNavigation({
  open,
  path,
  onNavigate,
}: {
  open: boolean;
  path: string;
  onNavigate: () => void;
}) {
  const navRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(open);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || open === wasOpen.current) return;
    wasOpen.current = open;
    const links = Array.from(nav.querySelectorAll<HTMLElement>(":scope > a"));

    if (prefersReducedMotion() || typeof nav.animate !== "function") {
      if (!open) setMounted(false);
      return;
    }

    if (open) {
      nav.animate(
        [
          { opacity: 0, transform: "translate3d(0, -8px, 0) scale(0.985)" },
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
        ],
        { duration: 240, easing: MOTION.ease, fill: "backwards" },
      );
      links.forEach((link, index) => {
        link.animate(
          [
            { opacity: 0, transform: "translate3d(-10px, 0, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          {
            duration: 300,
            delay: 60 + Math.min(index, 8) * 50,
            easing: MOTION.ease,
            fill: "backwards",
          },
        );
      });
      return;
    }

    const exit = nav.animate(
      [
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
        { opacity: 0, transform: "translate3d(0, -6px, 0)" },
      ],
      { duration: 180, easing: MOTION.ease, fill: "forwards" },
    );
    exit.onfinish = () => setMounted(false);
    return () => exit.cancel();
  }, [open]);

  if (!open && !mounted) return null;

  return (
    <nav
      ref={navRef}
      id="mobile-navigation"
      className="mobile-nav"
      data-state={open ? "open" : "closed"}
      aria-label="Mobile navigation"
      aria-hidden={!open}
      inert={!open}
    >
      {navigation.map((n) => (
        <Link
          key={n.label}
          to={n.to}
          className={isNavActive(n.to, path) ? "active" : ""}
          activeOptions={{ exact: n.to === "/" }}
          onClick={onNavigate}
        >
          {n.label}
          <ArrowUpRight size={16} />
        </Link>
      ))}
      <Link
        to="/"
        hash="contact"
        className="button primary mobile-quote-action"
        onClick={onNavigate}
      >
        <span>Request a Quote</span>
        <span className="header-quote-icon" aria-hidden="true">
          <ArrowUpRight size={15} />
        </span>
      </Link>
    </nav>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setReady(true), []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);
  useEffect(() => {
    // Visual state only: reading the scroll offset and toggling a class never moves the page.
    const update = () => {
      const next = window.scrollY > 24;
      setScrolled((current) => (current === next ? current : next));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    // Re-sync after reload restoration and bfcache restores, which can change scrollY silently.
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("pageshow", update);
    };
  }, []);

  return (
    <header
      className={`site-header ${path === "/" ? "on-home" : ""} ${scrolled ? "is-scrolled" : ""}`}
    >
      <div className="header-inner">
        <Link to="/" aria-label={`${companyName} home`}>
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              className={isNavActive(n.to, path) ? "active" : ""}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
              <span className="nav-underline" aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <OrderButton />
        <Link to="/contact" className="button primary header-quote">
          <span>Request a Quote</span>
          <span className="header-quote-icon" aria-hidden="true">
            <ArrowUpRight size={15} />
          </span>
        </Link>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => {
            if (open) {
              setOpen(false);
            } else {
              setOpen(true);
            }
          }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        {ready && (
          <span data-testid="app-ready" className="sr-only">
            Navigation ready
          </span>
        )}
      </div>
      <MobileNavigation open={open} path={path} onNavigate={() => setOpen(false)} />
    </header>
  );
}

export function ClosingCTA() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  return (
    <section className="closing-cta" ref={ref}>
      <div className="container closing-inner">
        <div>
          <span className="eyebrow gold" data-reveal="fade">
            LET'S TALK POWER
          </span>
          <h2 data-reveal="up" data-reveal-delay="70">
            Every power challenge.
            <br />A practical way forward.
          </h2>
          <p data-reveal="up" data-reveal-delay="140">
            Parts, technical services or practical training. Let’s find your solution.
          </p>
        </div>
        <Link
          to="/"
          hash="contact"
          className="button primary"
          data-reveal="up"
          data-reveal-delay="210"
        >
          Contact Our Team <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  return (
    <footer className="site-footer" ref={ref}>
      <div className="container">
        <div className="footer-grid" data-reveal-group data-reveal-stagger="80">
          <div data-reveal="up">
            <Link to="/">
              <Brand />
            </Link>
            <p>
              Generator components.
              <br />
              Engineering solutions.
              <br />
              Knowledge that powers progress.
            </p>
          </div>
          <div data-reveal="up">
            <h3>Explore</h3>
            {footerNavigation.map((n) => (
              <Link key={n.label} to={n.to}>
                {n.label}
              </Link>
            ))}
          </div>
          <div data-reveal="up">
            <h3>Our expertise</h3>
            <Link to="/" hash="services">
              Generator maintenance
            </Link>
            <Link to="/" hash="services">
              Repair & diagnostics
            </Link>
            <Link to="/" hash="services">
              Generator services
            </Link>
            <Link to="/" hash="training">
              Technical training
            </Link>
          </div>
          <div data-reveal="up">
            <h3>Start a conversation</h3>
            <p>
              Tell us about your power system
              <br />
              and what you need.
            </p>
            <Link to="/" hash="contact" className="text-link">
              Make an enquiry <ArrowRight size={16} />
            </Link>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-whatsapp numeric"
            >
              WhatsApp {whatsappDisplay}
            </a>
          </div>
        </div>
        <div className="footer-bottom" data-reveal="fade" data-reveal-delay="140">
          <span>
            © {new Date().getFullYear()} {companyName}. All rights reserved.
          </span>
          <span>Precision in every connection.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
