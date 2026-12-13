import React from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { useLang } from "../i18n/LanguageContext";
import "../styles/Experience.css";

// Los datos (cargos, empresas, fechas, logros) están en src/i18n/translations.js → experience
export default function Experience() {
  const { t } = useLang();
  const jobs = t("experience.jobs");
  const studies = t("experience.studies");

  return (
    <section className="exp-section" data-section="experience">
      <div className="exp-header" data-reveal-stagger="90">
        <span className="exp-eyebrow">{t("experience.eyebrow")}</span>
        <h2 className="exp-heading" data-reveal="title">{t("experience.heading")}</h2>
        <p className="exp-sub">{t("experience.sub")}</p>
      </div>

      <ol className="exp-timeline">
        {jobs.map((job) => (
          <li key={job.role + job.period} className="exp-item" data-reveal="right">
            <span className={`exp-dot ${job.current ? "is-current" : ""}`} aria-hidden="true">
              <FaBriefcase />
            </span>
            <article className="exp-card spotlight">
              <header className="exp-card-head">
                <div>
                  <h3 className="exp-role">{job.role}</h3>
                  <p className="exp-company">{job.company}</p>
                </div>
                <span className={`exp-period ${job.current ? "is-current" : ""}`}>{job.period}</span>
              </header>
              <ul className="exp-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}

        <li className="exp-item exp-item--studies" data-reveal="right">
          <span className="exp-dot" aria-hidden="true">
            <FaGraduationCap />
          </span>
          <article className="exp-card spotlight">
            <h3 className="exp-role">{t("experience.education")}</h3>
            <ul className="exp-studies">
              {studies.map((s) => (
                <li key={s.title}>
                  <strong>{s.title}</strong>
                  <span>{s.place}</span>
                </li>
              ))}
            </ul>
          </article>
        </li>
      </ol>
    </section>
  );
}
