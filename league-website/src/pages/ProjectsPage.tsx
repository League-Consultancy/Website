import { useCallback, useEffect, useRef, useState } from 'react';
import ProjectModal from '../components/ProjectModal/ProjectModal';
import ScrollExpand from '../components/ScrollExpand/ScrollExpand';
import { useMouseGrid } from '../hooks/useMouseGrid';
import {
  PROJECTS,
  PROJECTS_HEADER,
  PROJECT_SECTIONS,
  type Project,
  type ProjectSection,
} from '../data/projects';
import '../styles/pages/ProjectsPage.css';

function ProjectSectionRow({
  section,
  projects,
  onSelectProject,
}: {
  section: ProjectSection;
  projects: Project[];
  onSelectProject: (project: Project) => void;
}) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState, projects.length]);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('.project-card');
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.6;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section aria-labelledby={`section-${section.id}`}>
      <div className="projects-section-header">
        <h2 id={`section-${section.id}`} className="projects-section-title">
          {section.title}
        </h2>

        <div className="projects-nav-buttons" aria-label={`${section.title} navigation`}>
          <button
            type="button"
            className="projects-nav-btn"
            onClick={() => scrollByCard('prev')}
            disabled={!canScrollPrev}
            aria-label={`Previous ${section.title} projects`}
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
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            className="projects-nav-btn"
            onClick={() => scrollByCard('next')}
            disabled={!canScrollNext}
            aria-label={`Next ${section.title} projects`}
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
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={carouselRef}
        className="projects-carousel"
        onScroll={updateScrollState}
      >
        {projects.map((project) => (
          <button
            key={project.slug}
            type="button"
            className="project-card"
            onClick={() => onSelectProject(project)}
          >
            <div className="project-card-media">
              <span className="project-card-media-label">Image Placeholder</span>
              <span className="project-card-media-title">{project.title}</span>
            </div>

            <div className="project-card-body">
              <div className="project-card-meta">
                <span className="project-card-industry">{project.industry}</span>
                {project.status && (
                  <span className="project-card-status">{project.status}</span>
                )}
              </div>

              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-overview">{project.solution}</p>

              <span className="project-card-link">View project details →</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { ref, onMouseMove, onMouseLeave } = useMouseGrid<HTMLElement>();

  return (
    <section
      ref={ref}
      className="projects-page interactive-grid-bg"
      aria-labelledby="projects-heading"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="projects-container">
        <header className="projects-header">
          <div>
            <p className="projects-eyebrow">{PROJECTS_HEADER.eyebrow}</p>
            <h1 id="projects-heading" className="projects-heading">
              {PROJECTS_HEADER.heading}
            </h1>
          </div>
          <p className="projects-subtitle">{PROJECTS_HEADER.subtitle}</p>
        </header>

        <div className="projects-sections">
          {PROJECT_SECTIONS.map((section, index) => {
            const sectionProjects = PROJECTS.filter(
              (project) => project.sectionId === section.id,
            );
            const row = (
              <ProjectSectionRow
                key={section.id}
                section={section}
                projects={sectionProjects}
                onSelectProject={setSelectedProject}
              />
            );

            return index === PROJECT_SECTIONS.length - 1 ? (
              <ScrollExpand key={section.id}>{row}</ScrollExpand>
            ) : (
              row
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
