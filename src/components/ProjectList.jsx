import { useCallback, useState } from "react";
import { useLang } from "../i18n/LanguageContext";
import ProjectModal from "./ProjectModal";

export default function ProjectList({ projects, initialId = null }) {
  const { lang } = useLang();
  const [selectedId, setSelectedId] = useState(initialId);
  const close = useCallback(() => setSelectedId(null), []);
  const selected = projects.find((p) => p.id === selectedId);

  return (
    <>
      <ul className="projects">
        {projects.map((project) => (
          <li key={project.id} data-reveal>
            <button type="button" className="project" onClick={() => setSelectedId(project.id)}>
              <span className="project-media"><img src={project.image} alt="" loading="lazy" /></span>
              <span className="project-text">
                <h3>{project.title}</h3>
                <p>{project[lang].summary}</p>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {selected && <ProjectModal project={selected} onClose={close} />}
    </>
  );
}
