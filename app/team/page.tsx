"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { TeamAccordion } from "@/components/home/team-accordion";
import { CtaButton } from "@/components/home/cta-button";
import {
  footerLinks,
  homePageData,
  navigationLinks,
  socialLinks
} from "@/data/homepage";

export default function TeamPage() {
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
        <section className="section subpage-hero" style={{ paddingTop: "160px", paddingBottom: "60px" }}>
          <div className="section-shell">
            <div className="section-heading">
              <p className="eyebrow" style={{ textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--blue-500)", fontWeight: 700 }}>Our Team</p>
              <h1 style={{ fontSize: "3.5rem", fontWeight: 700, margin: "16px 0 24px", letterSpacing: "-0.04em", color: "var(--ink-900)" }}>
                A collaborative team of experienced specialists.
              </h1>
              <p className="lead" style={{ fontSize: "1.25rem", color: "var(--ink-700)", maxWidth: "800px", lineHeight: 1.6 }}>
                Our providers bring deep expertise across neurology, neurosurgery, neurointerventional surgery, neuropsychology, primary care, and internal medicine. Together, they deliver coordinated care built around each patient&apos;s needs.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Team Accordion */}
        <section className="section team-section" style={{ borderTop: "1px solid rgba(11, 19, 23, 0.08)", paddingTop: "60px" }}>
          <div className="section-shell">
            <TeamAccordion categories={homePageData.teamCategories} />
          </div>
        </section>

        {/* 5. Footer */}
        <footer className="site-footer" style={{ borderTop: "1px solid rgba(11, 19, 23, 0.08)", marginTop: "120px" }}>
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
