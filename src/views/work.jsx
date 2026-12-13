import { useState } from "react";
import Footer from "../components/Footer";
import ProjectGrid from "../components/ProjectGrid";
import ProjectModal from "../components/ProjectModal";
import { projects } from "../data/projects";
import "../styles/Work.css";

export default function Work() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="work-page" data-section="work">
      <span className="work-eyebrow" data-reveal>Portfolio</span>
      <h2 className="work-heading" data-reveal="title">My Work</h2>
      <p className="work-subheading" data-reveal style={{ "--reveal-delay": "120ms" }}>
        A selection of web, mobile, and full-stack projects — from commercial
        platforms to open-source experiments. Click any card to see the full story.
      </p>

      <ProjectGrid projects={projects} onSelect={setSelected} />

      <ProjectModal project={selected} onClose={() => setSelected(null)} />

      <Footer />
    </div>
  );
}
