import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ScrollExpand from '../components/ScrollExpand/ScrollExpand';
import {
  HOME_CAROUSEL_SLIDES,
  HOME_CTA,
  HOME_HERO,
  HOME_HIGHLIGHTS,
  HOME_PROCESS_STEPS,
  HOME_PROOF_METRICS,
} from '../data/home';
import { CAPABILITIES } from '../data/solutions';
import '../styles/pages/HomePage.css';

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case 'ai':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2" />
        </svg>
      );
    case 'software':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'mechanical':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.4 1.11H21a2 2 0 1 1 0 4h-.09c-.66.09-1.25.51-1.51 1.11z" />
        </svg>
      );
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
        </svg>
      );
  }
}

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = HOME_CAROUSEL_SLIDES.length;

  const goToNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    const timer = window.setInterval(goToNext, 7000);
    return () => window.clearInterval(timer);
  }, [goToNext]);

  return (
    <div className="home-page">
      {/* 0. Top Hero Image Carousel */}
      <section
        className="home-carousel-hero"
        aria-label="Featured Engineering Showcase"
      >
        <div
          className="home-carousel-track"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {HOME_CAROUSEL_SLIDES.map((slide) => (
            <div key={slide.id} className="home-carousel-slide">
              <img
                src={slide.image}
                alt={slide.title}
                className="home-carousel-img"
              />
              <div className="home-carousel-overlay" aria-hidden="true" />
              <div className="home-carousel-content-wrap">
                <div className="home-carousel-content">
                  <span className="home-carousel-tag">{slide.tag}</span>
                  <h2 className="home-carousel-title">{slide.title}</h2>
                  <Link to={slide.ctaTo} className="home-carousel-cta">
                    {slide.ctaLabel} →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="home-carousel-btn home-carousel-btn--prev"
          onClick={goToPrev}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          type="button"
          className="home-carousel-btn home-carousel-btn--next"
          onClick={goToNext}
          aria-label="Next slide"
        >
          ›
        </button>

        <div className="home-carousel-dots" role="tablist" aria-label="Slide indicators">
          {HOME_CAROUSEL_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={index === activeSlide}
              aria-label={`Go to slide ${index + 1}: ${slide.tag}`}
              className={
                index === activeSlide
                  ? 'home-carousel-dot home-carousel-dot--active'
                  : 'home-carousel-dot'
              }
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* 1. Hero Section */}
      <section className="home-hero" aria-label="LEAGUE Consultancy — Product Engineering">
        <div className="home-container">
          <div className="home-hero-grid">
            <div>
              <p className="home-hero-eyebrow">{HOME_HERO.eyebrow}</p>
              <h1 className="home-hero-title">
                {HOME_HERO.headlineTop}
                <br />
                <span className="home-hero-title-accent">
                  {HOME_HERO.headlineAccent}
                </span>
                <br />
                {HOME_HERO.headlineBottom}
              </h1>
              <p className="home-hero-subtitle">{HOME_HERO.subtitle}</p>

              <div className="home-hero-actions">
                <Link to="/contact" className="home-btn-primary">
                  {HOME_HERO.primaryCta} →
                </Link>
                <Link to="/projects" className="home-btn-secondary">
                  {HOME_HERO.secondaryCta}
                </Link>
              </div>
            </div>

            <aside className="home-proof-panel" aria-label="Delivered Engineering Results">
              <div className="home-proof-header">
                <span className="home-proof-eyebrow">Delivered Impact</span>
                <Link to="/projects" className="home-proof-link">
                  View Projects →
                </Link>
              </div>

              <div className="home-proof-list">
                {HOME_PROOF_METRICS.map((item) => (
                  <div key={item.label} className="home-proof-item">
                    <div className="home-proof-item-top">
                      <span className="home-proof-label">{item.label}</span>
                      <span className="home-proof-tag">{item.tag}</span>
                    </div>
                    <div className="home-proof-metric">
                      <span className="home-proof-before">{item.before}</span>
                      <span aria-hidden="true">→</span>
                      <span className="home-proof-after">{item.after}</span>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Services Snapshot */}
      <section className="home-services" aria-labelledby="home-services-heading">
        <div className="home-container">
          <div className="home-section-header">
            <div>
              <p className="home-section-eyebrow">Our Services</p>
              <h2 id="home-services-heading" className="home-section-title">
                What We Build
              </h2>
            </div>
            <Link to="/solutions" className="home-section-link">
              Explore All Services →
            </Link>
          </div>

          <div className="home-services-grid">
            {CAPABILITIES.filter(
              (cap) => cap.id !== 'iot' && cap.id !== '3d-printing',
            ).map((cap) => (
              <Link
                key={cap.id}
                to={`/solutions?service=${cap.id}`}
                className="home-service-card"
              >
                <div className="home-service-card-top">
                  <span className="home-service-num">{cap.number}</span>
                  <span className="home-service-icon" aria-hidden="true">
                    <ServiceIcon id={cap.id} />
                  </span>
                </div>
                <h3 className="home-service-title">{cap.title}</h3>
                <p className="home-service-desc">{cap.description}</p>
                <span className="home-service-more">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How We Work & About Highlights */}
      <section className="home-highlights" aria-label="Process and About Highlights">
        <div className="home-container">
          <ScrollExpand>
            <div className="home-highlights-grid">
              <div className="home-highlight-card home-highlight-card--light">
                <p className="home-highlight-eyebrow">
                  {HOME_HIGHLIGHTS.processEyebrow}
                </p>
                <h2 className="home-highlight-title">
                  {HOME_HIGHLIGHTS.processTitle}
                </h2>
                <p className="home-highlight-desc">
                  {HOME_HIGHLIGHTS.processDescription}
                </p>
                <div className="home-process-pills">
                  {HOME_PROCESS_STEPS.map((step) => (
                    <span key={step} className="home-process-pill">
                      {step}
                    </span>
                  ))}
                </div>
                <Link to="/how-we-work" className="home-highlight-cta">
                  {HOME_HIGHLIGHTS.processCta} →
                </Link>
              </div>

              <div className="home-highlight-card home-highlight-card--dark">
                <p className="home-highlight-eyebrow">
                  {HOME_HIGHLIGHTS.aboutEyebrow}
                </p>
                <h2 className="home-highlight-title">
                  {HOME_HIGHLIGHTS.aboutTitle}
                </h2>
                <p className="home-highlight-desc">
                  {HOME_HIGHLIGHTS.aboutDescription}
                </p>
                <Link to="/about" className="home-highlight-cta">
                  {HOME_HIGHLIGHTS.aboutCta} →
                </Link>
              </div>
            </div>
          </ScrollExpand>
        </div>
      </section>

      {/* 4. Closing CTA Banner */}
      <section className="home-cta-section" aria-label="Start a project">
        <div className="home-container">
          <ScrollExpand>
            <div className="home-cta-banner">
              <div>
                <h2 className="home-cta-title">{HOME_CTA.title}</h2>
                <p className="home-cta-subtitle">{HOME_CTA.subtitle}</p>
              </div>
              <Link to="/contact" className="home-btn-primary">
                {HOME_CTA.buttonLabel} →
              </Link>
            </div>
          </ScrollExpand>
        </div>
      </section>
    </div>
  );
}
