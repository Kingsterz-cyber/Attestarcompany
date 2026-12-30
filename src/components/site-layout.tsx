import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X, ArrowRight, Zap } from "lucide-react";
import { companyName, companyDescriptor } from "../lib/site";
import { generalWhatsAppUrl, whatsappDisplay } from "../lib/whatsapp";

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
              className={
                path === n.to ||
                (n.to === "/products" &&
                  (path.startsWith("/products/") || path === "/filter-lookup"))
                  ? "active"
                  : ""
              }
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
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
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              onClick={() => setOpen(false)}
            >
              {n.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
          <Link
            to="/"
            hash="contact"
            className="button primary mobile-quote-action"
            onClick={() => setOpen(false)}
          >
            <span>Request a Quote</span>
            <span className="header-quote-icon" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </Link>
        </nav>
      )}
    </header>
  );
}

export function ClosingCTA() {
  return (
    <section className="closing-cta">
      <div className="container closing-inner">
        <div>
          <span className="eyebrow gold">LET'S TALK POWER</span>
          <h2>
            Every power challenge.
            <br />A practical way forward.
          </h2>
          <p>Parts, technical services or practical training. Let’s find your solution.</p>
        </div>
        <Link to="/" hash="contact" className="button primary">
          Contact Our Team <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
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
          <div>
            <h3>Explore</h3>
            {footerNavigation.map((n) => (
              <Link key={n.label} to={n.to}>
                {n.label}
              </Link>
            ))}
          </div>
          <div>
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
          <div>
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
        <div className="footer-bottom">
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
