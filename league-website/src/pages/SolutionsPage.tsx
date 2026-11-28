import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CAPABILITIES, SOLUTION_DETAILS, SOLUTIONS_INTRO } from '../data/solutions';
import '../styles/pages/SolutionsPage.css';

const SERVICE_IMAGES: Record<string, string> = {
  'ai-automation':
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
  software:
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
  mechanical:
    'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1200&q=80',
  robotics:
    'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&w=1200&q=80',
  iot: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  '3d-printing':
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
};

export default function SolutionsPage() {
  const [searchParams] = useSearchParams();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = CAPABILITIES.length;

  useEffect(() => {
    const handleScroll = () => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const navOffset = 72;
      const scrollableDistance = track.offsetHeight - (window.innerHeight - navOffset);
      if (scrollableDistance <= 0) return;

      const scrolled = Math.min(Math.max(navOffset - rect.top, 0), scrollableDistance);
      const progress = scrolled / scrollableDistance;
      const nextIndex = Math.min(total - 1, Math.floor(progress * total));

      setActiveIndex(nextIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [total]);

  const scrollToStep = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;

      const clamped = Math.max(0, Math.min(total - 1, index));
      const navOffset = 72;
      const scrollableDistance = track.offsetHeight - (window.innerHeight - navOffset);
      const trackTop = track.getBoundingClientRect().top + window.scrollY - navOffset;
      const targetProgress = (clamped + 0.5) / total;
      const targetY = trackTop + targetProgress * scrollableDistance;

      setActiveIndex(clamped);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    },
    [total],
  );

  const handleArrowStep = useCallback(
    (direction: 'up' | 'down') => {
      const nextIndex = direction === 'up' ? activeIndex - 1 : activeIndex + 1;
      if (nextIndex < 0 || nextIndex >= total) return;
      scrollToStep(nextIndex);
    },
    [activeIndex, total, scrollToStep],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowDown' && activeIndex < total - 1) {
        event.preventDefault();
        handleArrowStep('down');
      } else if (event.key === 'ArrowUp' && activeIndex > 0) {
        event.preventDefault();
        handleArrowStep('up');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, total, handleArrowStep]);

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (!serviceParam) return;

    const targetIndex = CAPABILITIES.findIndex((cap) => cap.id === serviceParam);
    if (targetIndex === -1) return;

    const timer = window.setTimeout(() => {
      scrollToStep(targetIndex);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [searchParams, scrollToStep]);

  return (
    <div className="solutions-page">
      <div
        ref={trackRef}
        className="solutions-scroll-track"
        style={{ height: `calc(${total * 85}vh - 2rem)` }}
      >
        <div className="solutions-sticky-viewport">
          <div className="solutions-stage">
            <div className="solutions-card-stack">
              {CAPABILITIES.map((cap, index) => {
                const detail = SOLUTION_DETAILS[cap.id];
                const stateClass =
                  index === activeIndex
                    ? 'solutions-card--active'
                    : index < activeIndex
                      ? 'solutions-card--past'
                      : 'solutions-card--upcoming';

                return (
                  <article
                    key={cap.id}
                    className={`solutions-card ${stateClass}`}
                    aria-hidden={index !== activeIndex}
                  >
                    <div className="solutions-card-layout">
                      {/* Left: Heading & Content */}
                      <div className="solutions-card-content">
                        <div className="solutions-header-bar">
                          <span className="solutions-eyebrow">
                            Our Services · {SOLUTIONS_INTRO.heading}
                          </span>
                          <span className="solutions-counter">
                            {cap.number} / 0{total}
                          </span>
                        </div>

                        <div className="solutions-title-row">
                          {/* <span className="solutions-number">{cap.number}</span> */}
                          <h1 className="solutions-title">{cap.title}</h1>
                        </div>

                        <p className="solutions-description">{cap.description}</p>

                        <div className="solutions-tags">
                          {cap.tags.map((tag) => (
                            <span key={tag} className="solutions-tag">
                              {tag}
                            </span>
                          ))}
                        </div>

                        {detail && (
                          <>
                            <div className="solutions-what-is-it">
                              <p>{detail.whatIsIt}</p>
                            </div>

                            <div className="solutions-details-grid">
                              <div className="solutions-detail-block">
                                <h3>What It Solves</h3>
                                <ul className="solutions-detail-list">
                                  {detail.whatItSolves.map((item) => (
                                    <li key={item}>{item}</li>
                                  ))}
                                </ul>
                              </div>

                              <div className="solutions-detail-block">
                                <h3>What We Can Build</h3>
                                <ul className="solutions-detail-list">
                                  {detail.whatWeCanBuild.map((item) => (
                                    <li key={item}>{item}</li>
                                  ))}
                                </ul>
                              </div>

                              <div className="solutions-detail-block">
                                <h3>Typical Applications</h3>
                                <ul className="solutions-detail-list">
                                  {detail.typicalApplications.map((item) => (
                                    <li key={item}>{item}</li>
                                  ))}
                                </ul>
                              </div>

                              <div className="solutions-detail-block">
                                <h3>Technical Capabilities</h3>
                                <ul className="solutions-detail-list">
                                  {detail.technicalCapabilities.map((item) => (
                                    <li key={item}>{item}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </>
                        )}

                        <div className="solutions-footer-bar">
                          <p className="solutions-footer-note">
                            <strong>{SOLUTIONS_INTRO.crossDisciplineTitle}:</strong>{' '}
                            {SOLUTIONS_INTRO.crossDisciplineText}
                          </p>
                          <Link to="/contact" className="solutions-cta">
                            {SOLUTIONS_INTRO.ctaLabel} →
                          </Link>
                        </div>
                      </div>

                      {/* Right: Stock Image with Left Fade */}
                      <div className="solutions-card-media">
                        <img
                          className="solutions-media-img"
                          src={SERVICE_IMAGES[cap.id]}
                          alt={cap.title}
                          loading="lazy"
                        />
                        <div className="solutions-media-fade" aria-hidden="true" />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Subtle Up / Down Arrows Overlayed on the Right of the Image */}
            <div className="solutions-media-arrows" aria-label="Navigate solutions">
              <button
                type="button"
                className="solutions-arrow-btn"
                onClick={() => handleArrowStep('up')}
                disabled={activeIndex === 0}
                aria-label="Previous solution"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="18 15 12 9 6 15" />
                </svg>
              </button>
              <button
                type="button"
                className="solutions-arrow-btn"
                onClick={() => handleArrowStep('down')}
                disabled={activeIndex === total - 1}
                aria-label="Next solution"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Continuation section below once all solution cards have scrolled */}
      <section className="solutions-after-section">
        <div className="solutions-after-card">
          <div>
            <h2 className="solutions-after-title">
              {SOLUTIONS_INTRO.crossDisciplineTitle}
            </h2>
            <p className="solutions-after-text">{SOLUTIONS_INTRO.subtitle}</p>
          </div>
          <Link to="/contact" className="solutions-cta">
            {SOLUTIONS_INTRO.ctaLabel} →
          </Link>
        </div>
      </section>
    </div>
  );
}
