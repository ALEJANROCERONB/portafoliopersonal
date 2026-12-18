import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLang } from "../i18n/LanguageContext";

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const { t } = useLang();

  useEffect(() => {
    if (!project) return;
    setActiveIdx(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    const onKeyDown = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { title, category, tags, youtubeLink, imageSrc, screenshots, description, note, externalLink, githubLink, appStoreLink, playStoreLink } = project;

  // Galería: capturas, o la imagen única si no hay video
  const mediaList = screenshots
    ? screenshots
    : imageSrc && !youtubeLink
    ? [imageSrc]
    : null;

  return createPortal(
    <div className="project-modal-backdrop" onClick={onClose}>
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="project-modal-close"
          onClick={onClose}
          aria-label={t("work.close")}
        >
          &times;
        </button>

        {/* Header */}
        <div className="project-modal-header">
          {category && (
            <span className="project-modal-category">{category}</span>
          )}
          <h3 className="project-modal-title">{title}</h3>
          {tags && (
            <div className="project-modal-tags">
              {tags.map((tag) => (
                <span key={tag} className="project-modal-tag">{tag}</span>
              ))}
            </div>
          )}
        </div>

        {/* Media */}
        {youtubeLink ? (
          <div className="project-modal-media">
            <iframe
              src={youtubeLink}
              title={`${title} demo`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : null}

        {/* Si hay video y capturas, se muestran ambos */}
        {mediaList ? (
          <div className="project-modal-gallery">
            {/* Main image */}
            <div className="gallery-main">
              <img
                src={mediaList[activeIdx]}
                alt={`${title} screenshot ${activeIdx + 1}`}
              />
              {mediaList.length > 1 && (
                <>
                  <button
                    className="gallery-arrow gallery-arrow--prev"
                    onClick={() => setActiveIdx((i) => (i - 1 + mediaList.length) % mediaList.length)}
                    aria-label={t("work.prev")}
                  >‹</button>
                  <button
                    className="gallery-arrow gallery-arrow--next"
                    onClick={() => setActiveIdx((i) => (i + 1) % mediaList.length)}
                    aria-label={t("work.next")}
                  >›</button>
                </>
              )}
            </div>
            {/* Thumbnails */}
            {mediaList.length > 1 && (
              <div className="gallery-thumbs">
                {mediaList.map((src, i) => (
                  <button
                    key={i}
                    className={`gallery-thumb ${i === activeIdx ? "active" : ""}`}
                    onClick={() => setActiveIdx(i)}
                    aria-label={`${t("work.screenshot")} ${i + 1}`}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : null}

        <div className="project-modal-body">
          {description.map((paragraph, index) => (
            <p key={index} className="project-modal-text">
              {paragraph}
            </p>
          ))}
        </div>

        {note && (
          <div className="project-modal-note-wrap">
            <span className="project-modal-note-icon">🔒</span>
            <p className="project-modal-note">{note}</p>
          </div>
        )}

        {(externalLink || githubLink || appStoreLink || playStoreLink) && (
          <div className="project-modal-links">
            {externalLink && (
              <a
                href={externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal-link"
              >
                {t("work.visit")}
              </a>
            )}
            {appStoreLink && (
              <a
                href={appStoreLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal-link project-modal-link--ghost"
              >
                {t("work.appStore")}
              </a>
            )}
            {playStoreLink && (
              <a
                href={playStoreLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal-link project-modal-link--ghost"
              >
                {t("work.playStore")}
              </a>
            )}
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal-link project-modal-link--ghost"
              >
                {t("work.github")}
              </a>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
