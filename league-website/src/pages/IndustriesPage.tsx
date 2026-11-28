import ScrollExpand from '../components/ScrollExpand/ScrollExpand';
import { INDUSTRIES, INDUSTRIES_CONTENT, type Industry } from '../data/industries';
import { useMouseGrid } from '../hooks/useMouseGrid';
import '../styles/pages/IndustriesPage.css';

function IndustryIcon({ icon }: { icon: Industry['icon'] }) {
  switch (icon) {
    case 'factory':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          <path d="M17 18h1" />
          <path d="M12 18h1" />
          <path d="M7 18h1" />
        </svg>
      );
    case 'graduation-cap':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'package':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m7.5 4.27 9 5.15" />
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      );
    case 'building-2':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4" />
          <path d="M10 10h4" />
          <path d="M10 14h4" />
          <path d="M10 18h4" />
        </svg>
      );
    case 'rocket':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      );
    case 'heart-pulse':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
        </svg>
      );
  }
}

export default function IndustriesPage() {
  const { ref, onMouseMove, onMouseLeave } = useMouseGrid<HTMLElement>();

  return (
    <section
      ref={ref}
      className="industries-page interactive-grid-bg"
      aria-labelledby="industries-heading"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="industries-container">
        <header className="industries-header">
          <div>
            <p className="industries-eyebrow">{INDUSTRIES_CONTENT.eyebrow}</p>
            <h1 id="industries-heading" className="industries-heading">
              {INDUSTRIES_CONTENT.heading}
            </h1>
          </div>
          <p className="industries-subtitle">{INDUSTRIES_CONTENT.subtitle}</p>
        </header>

        <div className="industries-grid">
          {INDUSTRIES.map((industry) => (
            <article key={industry.id} className="industry-card">
              <div className="industry-icon-box">
                <IndustryIcon icon={industry.icon} />
              </div>

              <div className="industry-accent-line" aria-hidden="true" />

              <h2 className="industry-title">{industry.name}</h2>
              <p className="industry-description">{industry.description}</p>

              <ul className="industry-examples">
                {industry.examples.map((example) => (
                  <li key={example}>
                    <span className="industry-example-dot" aria-hidden="true" />
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <ScrollExpand>
          <div className="industries-note">
            <span className="industries-note-dot" aria-hidden="true" />
            <p className="industries-note-text">
              {INDUSTRIES_CONTENT.bottomNote}
            </p>
          </div>
        </ScrollExpand>
      </div>
    </section>
  );
}
