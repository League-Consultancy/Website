import { Link } from 'react-router-dom';
import ScrollExpand from '../components/ScrollExpand/ScrollExpand';
import { useMouseGrid } from '../hooks/useMouseGrid';
import { ABOUT_CONTENT, ABOUT_PILLARS, ABOUT_STATS } from '../data/about';
import '../styles/pages/AboutPage.css';

export default function AboutPage() {
  const { ref, onMouseMove, onMouseLeave } = useMouseGrid<HTMLElement>();

  return (
    <section
      ref={ref}
      className="about-page interactive-grid-bg"
      aria-labelledby="about-heading"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="about-container">
        {/* Header */}
        <header className="about-header">
          <div>
            <p className="about-eyebrow">{ABOUT_CONTENT.eyebrow}</p>
            <h1 id="about-heading" className="about-heading">
              {ABOUT_CONTENT.heading}
            </h1>
          </div>
          <p className="about-intro">{ABOUT_CONTENT.intro}</p>
        </header>

        {/* Stats Grid */}
        <div className="about-stats-grid">
          {ABOUT_STATS.map((stat) => (
            <div key={stat.label} className="about-stat-card">
              <p className="about-stat-value">{stat.value}</p>
              <p className="about-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Pillars Grid */}
        <div className="about-pillars-grid">
          {ABOUT_PILLARS.map((pillar) => (
            <article key={pillar.number} className="about-pillar-card">
              <span className="about-pillar-number">{pillar.number}</span>
              <div className="about-pillar-line" aria-hidden="true" />
              <h2 className="about-pillar-title">{pillar.title}</h2>
              <p className="about-pillar-desc">{pillar.description}</p>
            </article>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <ScrollExpand>
          <div className="about-cta-strip">
            <div>
              <p className="about-cta-title">{ABOUT_CONTENT.ctaStripTitle}</p>
              <p className="about-cta-subtitle">{ABOUT_CONTENT.ctaStripSubtitle}</p>
            </div>
            <Link to="/contact" className="about-cta-button">
              {ABOUT_CONTENT.ctaLabel} →
            </Link>
          </div>
        </ScrollExpand>
      </div>
    </section>
  );
}
