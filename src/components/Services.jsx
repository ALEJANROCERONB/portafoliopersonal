import React from "react";
import {
  FaCode,
  FaMobileAlt,
  FaServer,
  FaPaintBrush,
  FaDatabase,
  FaRocket,
  FaRobot,
} from "react-icons/fa";
import "../styles/Services.css";
import { useLang } from "../i18n/LanguageContext";

// Títulos y descripciones están en src/i18n/translations.js (services.items)
const serviceList = [
  {
    icon: <FaRobot />,
    short: "AI Agents · LLM APIs · Automation",
  },
  {
    icon: <FaCode />,
    short: "React · Next.js · TypeScript",
  },
  {
    icon: <FaMobileAlt />,
    short: "iOS · Android · React Native",
  },
  {
    icon: <FaServer />,
    short: "Laravel · PHP · Node.js",
  },
  {
    icon: <FaDatabase />,
    short: "MySQL · MongoDB · Performance",
  },
  {
    icon: <FaPaintBrush />,
    short: "Figma · Tailwind · Accessibility",
  },
  {
    icon: <FaRocket />,
    short: "Docker · Nginx · CI/CD · Linux/VPS · SSL",
  },
];

export default function Services() {
  const { t } = useLang();
  const items = t("services.items");
  return (
    <section className="services-section" data-section="services">
      <div className="services-header" data-reveal-stagger="90">
        <span className="services-eyebrow">{t("services.eyebrow")}</span>
        <h2 className="services-heading" data-reveal="title">{t("services.heading")}</h2>
        <p className="services-subheading">{t("services.sub")}</p>
      </div>

      <div className="services-grid" data-reveal-stagger="90">
        {serviceList.map((service, index) => (
          <div key={index} className="service-card spotlight">
            <div className="service-card-icon">{service.icon}</div>
            <div className="service-card-short">{service.short}</div>
            <h3 className="service-card-title">{items[index]?.title}</h3>
            <p className="service-card-desc">{items[index]?.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
