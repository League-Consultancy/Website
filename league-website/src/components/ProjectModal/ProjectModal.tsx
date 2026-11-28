import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../../data/projects';
import '../../styles/components/ProjectModal.css';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="project-modal-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="project-modal-card">
        <header className="project-modal-header">
          <div>
            <div className="project-modal-badges">
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="project-modal-badge project-modal-badge--accent"
                >
                  {cat}
                </span>
              ))}
              <span className="project-modal-badge">{project.industry}</span>
              {project.status && (
                <span className="project-modal-badge">{project.status}</span>
              )}
            </div>
            <h2 id="project-modal-title" className="project-modal-title">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            ✕
          </button>
        </header>

        <div className="project-modal-body">
          <div className="project-modal-image">
            <span className="project-modal-image-label">Image Placeholder</span>
            <p className="project-modal-image-title">{project.title}</p>
          </div>

          {project.result && (
            <div className="project-modal-result">
              <p className="project-modal-section-label">Delivered Result</p>
              <p className="project-modal-result-text">{project.result}</p>
            </div>
          )}

          <div>
            <p className="project-modal-section-label">Solution Overview</p>
            <p className="project-modal-text">{project.solution}</p>
          </div>

          {project.problem && (
            <div className="project-modal-problem">
              <p className="project-modal-section-label">
                The Engineering Challenge
              </p>
              <p className="project-modal-text">{project.problem}</p>
            </div>
          )}

          {project.engineeringApproach && (
            <div>
              <p className="project-modal-section-label">Engineering Approach</p>
              <p className="project-modal-text">{project.engineeringApproach}</p>
            </div>
          )}

          <div>
            <p className="project-modal-section-label">Technologies Used</p>
            <div className="project-modal-tech-list">
              {project.technologies.map((tech) => (
                <span key={tech} className="project-modal-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <footer className="project-modal-footer">
          <p className="project-modal-client">
            Client: {project.client} · End-to-end custom engineering
          </p>
          <div className="project-modal-actions">
            <button
              type="button"
              className="project-modal-btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
            <Link
              to="/contact"
              className="project-modal-btn-primary"
              onClick={onClose}
            >
              Have a similar problem? →
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
