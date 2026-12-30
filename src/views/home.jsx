import { Link } from "react-router-dom";
import AskMiniAle from "../components/AskMiniAle";
import Automations from "../components/Automations";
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
          <h1 data-reveal>{t("hero.heading")}</h1>
          <p className="hero-body" data-reveal>{t("hero.body")}</p>
          <div className="hero-actions" data-reveal>
            <Link to="/work" className="button">{t("hero.ctaWork")}</Link>
            <a href={t("hero.cvFile")} target="_blank" rel="noopener noreferrer">{t("hero.ctaCv")}</a>
          </div>
        </div>
        <img data-reveal className="hero-photo" src="/images/hero.webp" alt="Alejandro Cerón" width="1000" height="1000" />
      </section>

      <Automations />

      <AskMiniAle />

      <section id="work" className="section">
        <h2 data-reveal>{t("work.featured")}</h2>
        <ProjectList projects={FEATURED} />
        <Link to="/work" className="more">{t("work.all")}</Link>
      </section>

      <section id="skills" className="section">
        <h2 data-reveal>{t("skills.heading")}</h2>
        <dl className="rows skills">
          {skillGroups.map((group) => (
            <div key={group.key} data-reveal>
              <dt>{t(`skills.groups.${group.key}`)}</dt>
              <dd>
                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="experience" className="section about">
        <div data-reveal>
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
        <div data-reveal><Video /></div>
      </section>
    </>
  );
}
