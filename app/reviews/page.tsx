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

export default function ReviewsPage() {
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
    // Scroll Detection for sticky header
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);

    // Custom Cursor Mouse Tracking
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
            <a className="ghost-link" href="/#contact">
              Contact Us
            </a>
            <CtaButton href="/#contact" variant="pill">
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
              <p className="eyebrow" style={{ textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--blue-500)", fontWeight: 700 }}>Patient Reviews</p>
              <h1 style={{ fontSize: "clamp(2.25rem, 7vw, 3.5rem)", fontWeight: 700, margin: "16px 0 24px", letterSpacing: "-0.04em", color: "var(--ink-900)", lineHeight: 1.15 }}>
                Attentive, Clear, and Compassionate Care
              </h1>
              <p className="lead" style={{ fontSize: "1.25rem", color: "var(--ink-700)", maxWidth: "800px", lineHeight: 1.6 }}>
                Read what our patients say about their care journey across neurology, neurosurgery, pain care, and primary care. We are committed to making every day better, together.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Reviews Grid */}
        <section className="section reviews-section" style={{ borderTop: "1px solid rgba(11, 19, 23, 0.08)", paddingTop: "60px" }}>
          <div className="section-shell">
            <div className="reviews-grid-layout">
              {homePageData.testimonials.map((testimonial, index) => (
                <article
                  className={`testimonial-card testimonial-card--${testimonial.tone}`}
                  key={`${testimonial.name}-${index}`}
                >
                  <p className="testimonial-card__quote">{testimonial.quote}</p>
                  <div className="testimonial-card__person">
                    <img alt={testimonial.name} src={testimonial.avatar} />
                    <div>
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CTA Request Block */}
        <section className="section reviews-cta-section" style={{ borderTop: "1px solid rgba(11, 19, 23, 0.08)", padding: "clamp(60px, 10vw, 100px) 0" }}>
          <div className="section-shell" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
            <h2 style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)", fontWeight: 600, color: "var(--ink-900)", margin: 0 }}>Ready to schedule a consultation?</h2>
            <p style={{ fontSize: "1.15rem", color: "var(--ink-600)", maxWidth: "600px", margin: 0 }}>Contact our office to schedule your consultation with one of our specialized providers.</p>
            <div style={{ marginTop: "12px" }}>
              <CtaButton href="/#contact" variant="pill">
                Request Appointment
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
