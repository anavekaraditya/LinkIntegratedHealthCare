"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { CtaButton } from "@/components/home/cta-button";
import { LocationMap } from "@/components/home/location-map";
import { ServicesTabs } from "@/components/home/services-tabs";
import {
  footerLinks,
  homePageData,
  navigationLinks,
  socialLinks,
  stats
} from "@/data/homepage";

// Define anim variants
const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

export function HomePage() {
  const year = new Date().getFullYear();
  const [isLoading, setIsLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCursorHovering, setIsCursorHovering] = useState(false);

  // States for the Testimonials Carousel
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  // Motion values for smooth cursor trailing
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 300, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // 1. Loading Curtain Timer
    const loadTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    // 2. Scroll Detection for Sticky Capsule Header
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);

    // 3. Custom Cursor Mouse Tracking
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

    // 4. Responsive Testimonial Cards Checker
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(loadTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("resize", handleResize);
    };
  }, [cursorX, cursorY]);

  // Ensure currentIndex doesn't overflow when window is resized
  useEffect(() => {
    setCurrentIndex((prev) =>
      Math.min(prev, Math.max(0, homePageData.testimonials.length - visibleCards))
    );
  }, [visibleCards]);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      Math.min(prev + 1, Math.max(0, homePageData.testimonials.length - visibleCards))
    );
  };

  return (
    <main className="home-page" style={{ position: "relative" }}>
      {/* 1. Custom Follow Cursor */}
      <motion.div
        className={`custom-cursor${isCursorHovering ? " is-hovering" : ""}`}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      />

      {/* 2. Fullscreen Page Cover Load Curtain */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="page-curtain"
            initial={{ opacity: 1 }}
            exit={{ y: "-100%", opacity: 0.9 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as const }}
          >
            <motion.img
              src={homePageData.logo}
              alt="Link Integrated Healthcare"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{ filter: "brightness(0) invert(1)", width: "100px", height: "auto" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="site-frame">
        {/* 3. Floating Black Capsule Header on Scroll / Transparent on Top */}
        <header className={`topbar${isScrolled ? " is-scrolled" : ""}`}>
          <a className="brand-mark" href="#top" aria-label="Link Integrated Healthcare home">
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

        {/* 4. Fullscreen Split Hero Section */}
        <section className="hero-card" id="top">
          <div className="hero-media">
            <video
              aria-label="Link Integrated Healthcare hero video"
              autoPlay
              className="hero-media__video"
              loop
              muted
              playsInline
            >
              <source src={homePageData.heroMedia} type="video/mp4" />
            </video>
            <div className="hero-overlay" />
          </div>

          <motion.div
            className="hero-split-content"
            initial={{ opacity: 0, y: 60 }}
            animate={!isLoading ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
          >
            {/* Left Column: 3-line UX Copy */}
            <div className="hero-split-left">
              <h1>
                <span className="hero-ux-line">Care.</span>
                <span className="hero-ux-line">Every&nbsp;Day.</span>
                <span className="hero-ux-line">Better.</span>
              </h1>
            </div>

            {/* Right Column: CTA Box */}
            <div className="hero-split-right">
              <div className="hero-cta-preview-card">
                <span className="hero-cta-card-tag">REQUEST CARE</span>
                <h2 className="hero-cta-card-heading">
                  Ready to schedule a consultation with our medical specialists?
                </h2>
                <div style={{ marginTop: "16px" }}>
                  <CtaButton href="/contact" variant="pill">
                    Request Appointments
                  </CtaButton>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 5. Intro Section with Viewport reveals */}
        <motion.section
          className="intro-section"
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeInUp}
        >
          <div className="intro-copy">
            <p className="eyebrow">Welcome to</p>
            <h2>Link Integrated Healthcare</h2>
            <p className="lead">{homePageData.intro.lead}</p>
          </div>

          <p className="body-copy">{homePageData.intro.body}</p>
        </motion.section>

        {/* 6. Staggered Highlights stats */}
        <motion.section
          className="stats-strip"
          aria-label="Practice highlights"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={staggerContainer}
        >
          {stats.map((stat) => (
            <motion.article className="stat-card" key={stat.label} variants={fadeInUp}>
              <div className="stat-card__value">
                {stat.value}
                {stat.suffix ? <span>{stat.suffix}</span> : null}
              </div>
              <p>{stat.label}</p>
            </motion.article>
          ))}
        </motion.section>

        {/* 7. Interactive tabs */}
        <ServicesTabs items={homePageData.services} />

        {/* 8. Insurance Section with Logo reveal */}
        <motion.section
          className="section insurance-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeInUp}
        >
          <div className="section-shell">
            <div className="section-heading">
              <h2>We work with a wide range of insurance plans.</h2>
              <p>
                If you do not see your insurance provider listed, please contact
                our office. Our team will be happy to help you confirm coverage
                and discuss next steps.
              </p>
            </div>

            <motion.div
              className="logo-row"
              aria-label="Insurance partners"
              variants={staggerContainer}
            >
              {homePageData.insuranceLogos.map((logo, logoIndex) => (
                <motion.img
                  alt=""
                  className="insurance-logo"
                  key={logoIndex}
                  src={logo}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8 },
                    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
                  }}
                  whileHover={{ scale: 1.1 }}
                />
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* 9. Reviews testimonials */}
        <motion.section
          className="section testimonials-section"
          id="reviews"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeInUp}
        >
          <div className="section-shell">
            <div className="testimonials-carousel-header">
              <div className="testimonials-carousel-title-group">
                <h2>Patient Reviews</h2>
                <a className="view-all-link" href="/reviews">
                  View All <span className="view-all-arrow">↗</span>
                </a>
              </div>
              
              <div className="carousel-nav-group">
                <button
                  className="carousel-nav-btn"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  aria-label="Previous reviews"
                >
                  Prev.
                </button>
                <button
                  className="carousel-nav-btn"
                  onClick={handleNext}
                  disabled={currentIndex >= homePageData.testimonials.length - visibleCards}
                  aria-label="Next reviews"
                >
                  Next
                </button>
              </div>
            </div>

            <div className="testimonial-carousel-container">
              <div
                className="testimonial-carousel-track"
                style={{
                  transform: `translate3d(calc(-${currentIndex} * (100% + var(--carousel-gap, 32px)) / ${visibleCards}), 0, 0)`,
                }}
              >
                {homePageData.testimonials.map((testimonial, index) => (
                  <motion.article
                    className={`testimonial-card testimonial-card--${testimonial.tone} testimonial-carousel-card`}
                    key={`${testimonial.name}-${index}`}
                    style={{
                      width: `calc((100% - (${visibleCards} - 1) * var(--carousel-gap, 32px)) / ${visibleCards})`,
                      flexShrink: 0
                    }}
                    whileHover={{ y: -8, boxShadow: "0 18px 40px rgba(7, 69, 92, 0.12)" }}
                  >
                    <p className="testimonial-card__quote">{testimonial.quote}</p>
                    <div className="testimonial-card__person">
                      <img alt={testimonial.name} src={testimonial.avatar} style={{ width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover" }} />
                      <div>
                        <strong>{testimonial.name}</strong>
                        <span>{testimonial.date}</span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* 10. Dedicated Team Preview Card Section (Replacing Accordion) */}
        <motion.section
          className="section team-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeInUp}
        >
          <div className="section-shell">
            <div className="team-preview-card-wrapper">
              <div className="team-preview-card">
                {/* Left side: Group photo */}
                <div className="team-preview-card__media">
                  <img
                    alt="Link Integrated Healthcare Specialists Team"
                    src="/team-group.jpg"
                  />
                </div>

                {/* Right side: Dark content area */}
                <div className="team-preview-card__content">
                  <div className="team-preview-card__header">
                    <span className="team-preview-card__tag">SPECIALISTS</span>
                    <h2 className="team-preview-card__title">Collaborative Medical Team</h2>
                  </div>
                  
                  <p className="team-preview-card__description">
                    Our providers bring deep expertise across neurology, neurosurgery, neurointerventional surgery, neuropsychology, primary care, and internal medicine. Together, they deliver coordinated care built around each patient&apos;s needs.
                  </p>

                  <div className="team-preview-card__footer">
                    <a className="team-preview-card__cta" href="/team">
                      <span className="team-preview-card__cta-label">MEET THE TEAM</span>
                      <span className="team-preview-card__cta-desc">View all specialists & departments</span>
                      <span className="team-preview-card__cta-arrow">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 11. Locations Split Map */}
        <motion.section
          className="section county-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeInUp}
        >
          <div className="section-shell county-shell">
            <div className="section-heading">
              <h2>Care across Santa Barbara and Ventura County.</h2>
            </div>

            <LocationMap
              background={homePageData.countyMap.background}
              directionsIcon={homePageData.countyMap.directionsIcon}
              locations={homePageData.locations}
              markerIcon={homePageData.countyMap.locationPin}
            />
          </div>
        </motion.section>

        {/* 12. Final Value Prop Section before Footer */}
        <section className="wellness-banner-section">
          <div className="wellness-banner-bg-container">
            <img
              alt="Path through green forest at sunrise"
              className="wellness-banner-bg"
              src="/wellness-banner.png"
            />
            <div className="wellness-banner-overlay" />
          </div>

          <div className="wellness-banner-content">
            <h2 className="wellness-banner-title">Creating Your Path to Wellness</h2>
            <p className="wellness-banner-description">
              Our team of dedicated neuroscience and primary care specialists is here to guide you back to full health and mobility. Let&apos;s make every day better, together.
            </p>
            <div className="wellness-banner-action">
              <CtaButton href="/contact" variant="pill">
                Contact Us
              </CtaButton>
            </div>
          </div>
        </section>

        {/* 13. Footer */}
        <footer className="site-footer">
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
