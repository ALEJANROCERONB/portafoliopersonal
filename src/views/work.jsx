import { useLocation, useSearchParams } from "react-router-dom";
import ProjectList from "../components/ProjectList";
import { projects, smallProjects } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";

export default function Work() {
  const { t, lang } = useLang();
  // /work?project=id abre directamente ese proyecto
  const [searchParams] = useSearchParams();
  const { key } = useLocation(); // cada visita desde el menú vuelve a abrir el proyecto elegido

  return (
    <>
      <section className="section">
        <h1 data-reveal>{t("work.heading")}</h1>
        <ProjectList key={key} projects={projects} initialId={searchParams.get("project")} />
      </section>

      <section className="section">
        <h2 data-reveal>{t("work.small")}</h2>
        <ul className="rows">
          {smallProjects.map((project) => (
            <li key={project.title}>
              <h3><a href={project.href} target="_blank" rel="noopener noreferrer">{project.title}</a></h3>
              <p>{project[lang]}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
