import { useState } from "react";
import { FaBolt, FaCheck, FaRobot } from "react-icons/fa";
import { useLang } from "../i18n/LanguageContext";
import "../styles/Automations.css";

const STEP_ICONS = [FaBolt, FaRobot, FaCheck];

function Flow({ steps }) {
  const { t } = useLang();
  const labels = t("automations.steps");

  return (
    <ol className="flow">
      {steps.map((text, i) => {
        const Icon = STEP_ICONS[i];
        return (
          <li key={text}>
            <span className="flow-icon" aria-hidden="true"><Icon /></span>
            <span>
              <small>{labels[i]}</small>
              {text}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

// Lista de automatizaciones; la elegida muestra su flujo paso a paso
export default function Automations() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const items = t("automations.items");

  return (
    <section id="automation" className="section">
      <h2 data-reveal>{t("automations.heading")}</h2>
      <div className="automations" data-reveal>
        <ul>
          {items.map((item, i) => (
            <li key={i} className={i === active ? "is-open" : ""}>
              <button type="button" aria-expanded={i === active} onClick={() => setActive(i)}>
                <h3>{item.title}</h3>
              </button>
              <div className="automation-more">
                <div>
                  <p>{item.desc}</p>
                  {i === active && <div className="automation-inline"><Flow steps={item.flow} /></div>}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="automation-panel">
          <Flow key={active} steps={items[active].flow} />
        </div>
      </div>
      <p className="tools automations-note">{t("automations.note")}</p>
    </section>
  );
}
