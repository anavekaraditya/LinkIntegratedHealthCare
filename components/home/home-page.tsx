import { ContactForm } from "@/components/home/contact-form";
import { CtaButton } from "@/components/home/cta-button";
import { LocationMap } from "@/components/home/location-map";
import { ServicesTabs } from "@/components/home/services-tabs";
import { TeamAccordion } from "@/components/home/team-accordion";
import {
  footerLinks,
  homePageData,
  navigationLinks,
  socialLinks,
  stats
} from "@/data/homepage";

export function HomePage() {
  const year = new Date().getFullYear();

  return (
    <main className="home-page">
      <div className="site-frame">
        <header className="topbar">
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
            <a className="ghost-link" href="#contact">
              Contact Us
            </a>
            <CtaButton href="#contact" variant="pill">
              Request Appointment
            </CtaButton>
          </div>
        </header>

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

          <div className="hero-content">
            <h1>{homePageData.hero.heading}</h1>
            <p>{homePageData.hero.body}</p>
            <CtaButton href="#contact">{homePageData.hero.ctaLabel}</CtaButton>
          </div>
        </section>

        <section className="intro-section" id="about">
          <div className="intro-copy">
            <p className="eyebrow">Welcome to</p>
            <h2>Link Integrated Healthcare</h2>
            <p className="lead">{homePageData.intro.lead}</p>
          </div>

          <p className="body-copy">{homePageData.intro.body}</p>
        </section>

        <section className="stats-strip" aria-label="Practice highlights">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <div className="stat-card__value">
                {stat.value}
                {stat.suffix ? <span>{stat.suffix}</span> : null}
              </div>
              <p>{stat.label}</p>
            </article>
          ))}
        </section>

        <ServicesTabs items={homePageData.services} />

        <section className="section insurance-section">
          <div className="section-shell">
            <div className="section-heading">
              <h2>We work with a wide range of insurance plans.</h2>
              <p>
                If you do not see your insurance provider listed, please contact
                our office. Our team will be happy to help you confirm coverage
                and discuss next steps.
              </p>
            </div>

            <div className="logo-rows" aria-label="Insurance partners">
              {homePageData.insuranceLogos.map((row, rowIndex) => (
                <div className="logo-row" key={`logo-row-${rowIndex}`}>
                  {row.map((logo, logoIndex) => (
                    <img
                      alt=""
                      className="insurance-logo"
                      key={`${rowIndex}-${logoIndex}`}
                      src={logo}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section testimonials-section" id="reviews">
          <div className="section-shell">
            <div className="section-heading split-heading">
              <h2>Care that patients describe as attentive, clear, and compassionate.</h2>
              <p>
                Patients consistently highlight the professionalism of our
                providers, the clarity of communication, and the confidence they
                feel throughout treatment.
              </p>
            </div>

            <div className="testimonial-grid">
              {homePageData.testimonials.map((testimonial) => (
                <article
                  className={`testimonial-card testimonial-card--${testimonial.tone}`}
                  key={testimonial.quote}
                >
                  <p className="testimonial-card__quote">{testimonial.quote}</p>
                  <div className="testimonial-card__person">
                    <img alt="" src={homePageData.reviewAvatar} />
                    <div>
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="centered-action">
              <CtaButton href="#contact" variant="pill">
                Read More Reviews
              </CtaButton>
            </div>
          </div>
        </section>

        <section className="section team-section">
          <div className="section-shell">
            <div className="section-heading split-heading">
              <h2>A collaborative team of experienced specialists.</h2>
              <p>
                Our providers bring deep expertise across neurology,
                neurosurgery, neurointerventional surgery, neuropsychology,
                primary care, and internal medicine. Together, they deliver
                coordinated care built around each patient&apos;s needs.
              </p>
            </div>

            <TeamAccordion categories={homePageData.teamCategories} />
          </div>
        </section>

        <section className="section county-section">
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
        </section>

        <ContactForm />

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
