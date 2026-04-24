"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "./analytics-client";

type Props = { ctaLabel: string };

export function SiteNav({ ctaLabel }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <>
      <nav className={`site-nav${scrolled ? " scrolled" : ""}`}>
        <a href="#" className="nav-logo">
          apex<span>devs</span>
          <span style={{ color: "var(--accent)" }}>.</span>
        </a>
        <ul className="nav-links">
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#portfolio">Portfolio</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <a
          href="#contact"
          className="nav-cta"
          onClick={() => trackEvent("cta_click", { label: ctaLabel, location: "nav" })}
        >
          {ctaLabel}
        </a>
        <button
          className={`nav-hamburger${menuOpen ? " open" : ""}`}
          aria-label="Menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <a href="#services" onClick={close}>
          Services
        </a>
        <a href="#portfolio" onClick={close}>
          Portfolio
        </a>
        <a href="#contact" onClick={close}>
          Contact
        </a>
        <a
          href="#contact"
          className="mobile-cta"
          onClick={() => {
            trackEvent("cta_click", { label: ctaLabel, location: "mobile-nav" });
            close();
          }}
        >
          {ctaLabel}
        </a>
      </div>
    </>
  );
}
