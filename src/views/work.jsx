import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Footer from "../components/Footer";
import ProjectGrid from "../components/ProjectGrid";
import ProjectModal from "../components/ProjectModal";
import { projects } from "../data/projects";
import { projectsEs } from "../data/projects.es";
import { useLang } from "../i18n/LanguageContext";
import "../styles/Work.css";

const FILTERS = ["all", "web", "mobile", "fullstack"];

export default function Work() {
  const { t, lang } = useLang();
  const [searchParams] = useSearchParams();
  // /work?project=id abre directamente ese proyecto (lo usa el análisis con IA)
  const [selectedId, setSelectedId] = useState(() => searchParams.get("project"));
  const [filter, setFilter] = useState("all");

  // Proyectos con los textos en el idioma actual
  const localized = useMemo(
    () =>
      projects.map((p) => (lang === "es" && projectsEs[p.id] ? { ...p, ...projectsEs[p.id] } : p)),
    [lang]
  );

  const visible = filter === "all" ? localized : localized.filter((p) => p.groups.includes(filter));
  const selected = localized.find((p) => p.id === selectedId) ?? null;

  return (
    <div className="work-page" data-section="work">
      <span className="work-eyebrow" data-reveal>{t("work.eyebrow")}</span>
      <h2 className="work-heading" data-reveal="title">{t("work.heading")}</h2>
      <p className="work-subheading" data-reveal style={{ "--reveal-delay": "120ms" }}>
        {t("work.sub")}
      </p>

      <div className="work-filters" role="tablist" data-reveal style={{ "--reveal-delay": "200ms" }}>
        {FILTERS.map((f) => {
          const count = f === "all" ? localized.length : localized.filter((p) => p.groups.includes(f)).length;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={`work-filter ${filter === f ? "is-active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {t(`work.filters.${f}`)}
              <span className="work-filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      <ProjectGrid projects={visible} filterKey={filter} onSelect={(p) => setSelectedId(p.id)} />

      <ProjectModal project={selected} onClose={() => setSelectedId(null)} />

      <Footer />
    </div>
  );
}
