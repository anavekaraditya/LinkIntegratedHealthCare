"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { CtaButton } from "@/components/home/cta-button";
import {
  footerLinks,
  homePageData,
  navigationLinks,
  socialLinks
} from "@/data/homepage";

export default function ServicesPage() {
  const year = new Date().getFullYear();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCursorHovering, setIsCursorHovering] = useState(false);

  // Motion values for smooth cursor trailing
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 300, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsCursorHovering(true);
      } else {
        setIsCursorHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <main className="home-page subpage-layout" style={{ position: "relative", minHeight: "100vh" }}>
      {/* 1. Custom Follow Cursor */}
      <motion.div
        className={`custom-cursor${isCursorHovering ? " is-hovering" : ""}`}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      />

      <div className="site-frame">
        {/* 2. Floating Capsule Header */}
        <header className={`topbar${isScrolled ? " is-scrolled" : ""}`}>
          <a className="brand-mark" href="/" aria-label="Link Integrated Healthcare home">
            <img alt="" src={homePageData.logo} />
          </a>

          <nav aria-label="Primary navigation" className="nav-pill">
            {navigationLinks.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="topbar-actions">
            <a className="ghost-link" href="/contact">
              Contact Us
            </a>
            <CtaButton href="/contact" variant="pill">
              Request Appointment
            </CtaButton>
          </div>
        </header>

        {/* 3. Subpage Header */}
        <section className="section subpage-hero" style={{ paddingTop: "clamp(120px, 15vw, 160px)", paddingBottom: "40px" }}>
          <div className="section-shell">
            <div className="reviews-back-link-wrapper" style={{ marginBottom: "24px" }}>
              <a href="/" className="reviews-back-link">
                <span>←</span> Back to Homepage
              </a>
            </div>
            
            <div className="section-heading">
              <p className="eyebrow" style={{ textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--blue-500)", fontWeight: 700 }}>Clinical Offerings</p>
              <h1 style={{ fontSize: "clamp(2.25rem, 7vw, 3.5rem)", fontWeight: 700, margin: "16px 0 24px", letterSpacing: "-0.04em", color: "var(--ink-900)", lineHeight: 1.15 }}>
                Specialized Medical & Surgical Services
              </h1>
              <p className="lead" style={{ fontSize: "1.25rem", color: "var(--ink-700)", maxWidth: "800px", lineHeight: 1.6 }}>
                Our collaborative multispecialty team delivers highly advanced care across Ventura and Santa Barbara Counties, using state-of-the-art diagnostic and treatment technology.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Services Grid Content */}
        <section className="section services-grid-section" style={{ borderTop: "1px solid rgba(11, 19, 23, 0.08)", paddingTop: "60px", paddingBottom: "80px" }}>
          <div className="section-shell">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" }}>
              
              {homePageData.services.map((service, index) => (
                <div 
                  className="testimonial-card testimonial-card--light" 
                  key={service.id} 
                  style={{ 
                    padding: "32px", 
                    minHeight: "auto", 
                    display: "flex", 
                    flexDirection: "column", 
                    justifyContent: "space-between",
                    gap: "24px"
                  }}
                >
                  <div>
                    <span style={{ fontSize: "0.8rem", color: "var(--blue-500)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>SERVICE {index + 1}</span>
                    <h3 style={{ fontSize: "1.5rem", fontWeight: 600, color: "var(--blue-800)", margin: "8px 0 16px" }}>{service.title}</h3>
                    <p style={{ color: "var(--ink-700)", lineHeight: 1.6, fontSize: "1.025rem", margin: 0 }}>
                      {service.description}
                    </p>
                  </div>
                  <div>
                    <a 
                      href="/contact" 
                      style={{ 
                        display: "inline-flex", 
                        alignItems: "center", 
                        color: "var(--blue-600)", 
                        fontWeight: 700, 
                        textDecoration: "none",
                        transition: "color 0.2s ease",
                        fontSize: "0.95rem"
                      }}
                    >
                      Learn More &rarr;
                    </a>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* 5. Diagnostics callout block */}
        <section className="section diagnostics-callout-section" style={{ background: "var(--blue-50)", padding: "60px 0", borderTop: "1px solid rgba(11, 19, 23, 0.08)" }}>
          <div className="section-shell" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "32px", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: "0.85rem", color: "var(--blue-600)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em" }}>ON-SITE DIAGNOSTICS</span>
              <h2 style={{ fontSize: "2rem", color: "var(--blue-800)", margin: "8px 0 16px", fontWeight: 600 }}>Electromyography (EMG) Tests</h2>
              <p style={{ color: "var(--ink-700)", fontSize: "1.05rem", lineHeight: 1.6, margin: 0 }}>
                We provide advanced nerve evaluations directly at our clinics, helping to diagnose neuropathy, carpal tunnel syndrome, and muscle disorders rapidly to guide your treatment pathway.
              </p>
            </div>
            <div style={{ display: "flex", justifyContent: "lg-flex-end" }}>
              <CtaButton href="/contact" variant="pill">
                Schedule Diagnostic Test
              </CtaButton>
            </div>
          </div>
        </section>

        {/* 6. Footer */}
        <footer className="site-footer" style={{ borderTop: "1px solid rgba(11, 19, 23, 0.08)" }}>
          <div className="site-footer__main">
            <div className="site-footer__brand">
              <img alt="" src={homePageData.footerLogo} />
              <nav aria-label="Footer navigation" className="footer-nav">
                {navigationLinks.map((link) => (
                  <a href={link.href} key={link.label}>
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="site-footer__socials">
              <p>Follow us</p>
              <div>
                {socialLinks.map((link) => (
                  <a aria-label={link.label} href={link.href} key={link.label}>
                    <img alt="" src={link.icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="site-footer__bottom">
            <p>© {year} Link Integrated Healthcare All rights reserved.</p>
            <div className="footer-legal">
              {footerLinks.map((link) => (
                <a href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
