import React from "react";

export default function ProjectGrid({ projects, onSelect }) {
  return (
    <div className="project-grid" data-reveal-stagger="90">
      {projects.map((project) => (
        <button
          key={project.id}
          type="button"
          className="project-tile"
          onClick={() => onSelect(project)}
        >
          <div className="project-tile-media">
            {project.thumbnail ? (
              <img src={project.thumbnail} alt="" loading="lazy" />
            ) : (
              <div className="project-tile-fallback">{project.title}</div>
            )}
            <span className="project-tile-scrim" aria-hidden="true" />

            {/* Category badge */}
            {project.category && (
              <span className="project-tile-badge">{project.category}</span>
            )}
          </div>

          <div className="project-tile-info">
            <h3>{project.title}</h3>

            {/* Tags */}
            {project.tags && (
              <div className="project-tile-tags">
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
                {project.tags.length > 3 && (
                  <span className="project-tag project-tag--more">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>
            )}

            <span className="project-tile-cta">View details →</span>
          </div>
        </button>
      ))}
    </div>
  );
}
