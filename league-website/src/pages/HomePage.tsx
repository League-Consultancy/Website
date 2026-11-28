import { Link } from 'react-router-dom';
import {
  HOME_CTA,
  HOME_HERO,
  HOME_HIGHLIGHTS,
  HOME_PROCESS_STEPS,
  HOME_PROOF_METRICS,
} from '../data/home';
import { CAPABILITIES } from '../data/solutions';
import '../styles/pages/HomePage.css';

export default function HomePage() {
  return (
    <div className="home-page">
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
                <span className="home-service-num">{cap.number}</span>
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
        </div>
      </section>

      {/* 4. Closing CTA Banner */}
      <section className="home-cta-section" aria-label="Start a project">
        <div className="home-container">
          <div className="home-cta-banner">
            <div>
              <h2 className="home-cta-title">{HOME_CTA.title}</h2>
              <p className="home-cta-subtitle">{HOME_CTA.subtitle}</p>
            </div>
            <Link to="/contact" className="home-btn-primary">
              {HOME_CTA.buttonLabel} →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
