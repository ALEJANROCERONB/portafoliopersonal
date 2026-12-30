import { Link } from "react-router-dom";
import AskMiniAle from "../components/AskMiniAle";
import ProjectList from "../components/ProjectList";
import Video from "../components/Video";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";
import { useLang } from "../i18n/LanguageContext";

const FEATURED = projects.slice(0, 4);

export default function Home() {
  const { t } = useLang();

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>{t("hero.heading")}</h1>
          <p className="hero-body">{t("hero.body")}</p>
          <div className="hero-actions">
            <Link to="/work" className="button">{t("hero.ctaWork")}</Link>
            <a href={t("hero.cvFile")} target="_blank" rel="noopener noreferrer">{t("hero.ctaCv")}</a>
          </div>
        </div>
        <img className="hero-photo" src="/images/hero.webp" alt="Alejandro Cerón" width="1000" height="1000" />
      </section>

      <section id="automation" className="section">
        <h2>{t("automations.heading")}</h2>
        <ul className="automations">
          {t("automations.items").map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <AskMiniAle />

      <section className="section">
        <h2>{t("work.featured")}</h2>
        <ProjectList projects={FEATURED} />
        <Link to="/work" className="more">{t("work.all")}</Link>
      </section>

      <section id="skills" className="section">
        <h2>{t("skills.heading")}</h2>
        <dl className="rows skills">
          {skillGroups.map((group) => (
            <div key={group.key}>
              <dt>{t(`skills.groups.${group.key}`)}</dt>
              <dd>
                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="experience" className="section about">
        <div>
          <h2>{t("experience.heading")}</h2>
          <ul className="jobs">
            {t("experience.jobs").map((job) => (
              <li key={job.company}>
                <span className="tools">{job.period}</span>
                <div>
                  <h3>{job.role}</h3>
                  <p>{job.company}</p>
                  <p className="job-desc">{job.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <p>{t("experience.more")}</p>
        </div>
        <Video />
      </section>
    </>
  );
}
