import React from "react";
import { useLang } from "../i18n/LanguageContext";

export default function ProjectGrid({ projects, onSelect, filterKey = "all" }) {
  const { t } = useLang();

  return (
    // key={filterKey}: al cambiar de filtro la cuadrícula se vuelve a montar
    // y las tarjetas entran de nuevo con animación escalonada.
    <div className="project-grid" key={filterKey} data-reveal-stagger="80">
      {projects.map((project) => (
        <button
          key={project.id}
          type="button"
          className="project-tile spotlight"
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

            <span className="project-tile-cta">{t("work.viewDetails")}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
