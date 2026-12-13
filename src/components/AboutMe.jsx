import React from "react";
import pic from "../assets/pic.webp";
import "../styles/AboutMe.css";
import { useLang } from "../i18n/LanguageContext";
import CountUp from "./CountUp";

const stats = [
  { count: 3, suffix: "+", key: "years" },
  { count: 10, suffix: "+", key: "projects" },
  { count: 4, suffix: "", key: "countries" },
  { text: "iOS & Android", key: "mobile" },
];

const highlightEmojis = ["⚡", "🌐", "🛠", "🤝"];

export default function AboutMe() {
  const { t } = useLang();
  const highlights = t("about.highlights");

  return (
    <section className="aboutme-section" data-section="about">
      <div className="aboutme-inner">
        {/* Left column */}
        <div className="aboutme-left" data-reveal="left">
          <div className="aboutme-photo-wrap">
            <img src={pic} alt="Alejandro Cerón" className="aboutme-photo" />
            <div className="aboutme-photo-ring" aria-hidden="true" />
          </div>

          {/* Stats strip */}
          <div className="aboutme-stats" data-reveal-stagger="70">
            {stats.map((s) => (
              <div key={s.key} className="aboutme-stat spotlight">
                <span className="stat-value">
                  {s.text ?? <CountUp to={s.count} suffix={s.suffix} />}
                </span>
                <span className="stat-label">{t(`about.stats.${s.key}`)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="aboutme-right" data-reveal-stagger="90">
          <span className="aboutme-eyebrow">{t("about.eyebrow")}</span>
          <h2 className="aboutme-heading" data-reveal="title">
            {t("about.heading1")}<br />
            <span className="aboutme-heading-accent">{t("about.heading2")}</span>
          </h2>

          <p className="aboutme-body">{t("about.body1")}</p>
          <p className="aboutme-body">{t("about.body2")}</p>

          {/* Highlights */}
          <ul className="aboutme-highlights">
            {highlights.map((text, i) => (
              <li key={text} className="aboutme-highlight-item">
                <span className="highlight-emoji">{highlightEmojis[i]}</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
