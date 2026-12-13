import React, { useState } from "react";
import "../styles/VideoIntro.css";
import { useLang } from "../i18n/LanguageContext";

const VIDEO_ID = "zkCkVQUIzuo";

export default function VideoIntro() {
  const [isPlaying, setIsPlaying] = useState(false);
  const { t } = useLang();

  return (
    <section className="video-section" data-section="video">
      <div className="video-inner">
        <span className="video-eyebrow" data-reveal>{t("video.eyebrow")}</span>
        <h2 className="video-heading" data-reveal="title">
          {t("video.heading1")} <span className="video-heading-accent">{t("video.heading2")}</span>
        </h2>

        <div className="video-frame" data-reveal="scale" style={{ "--reveal-delay": "120ms" }}>
          {isPlaying ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
              title="Alejandro Cerón — Video presentation"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="video-poster"
              onClick={() => setIsPlaying(true)}
              aria-label={t("video.play")}
            >
              <img
                src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;
                }}
                alt=""
                loading="lazy"
              />
              <span className="video-play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="34" height="34">
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
