import React from "react";
import {
  FaCalendarCheck,
  FaChartLine,
  FaCommentDots,
  FaEnvelope,
  FaFileInvoice,
  FaHashtag,
  FaInstagram,
  FaUserPlus,
  FaWhatsapp,
  FaCode,
  FaMobileAlt,
  FaServer,
  FaPaintBrush,
  FaDatabase,
  FaRocket,
  FaRobot,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useChat } from "../chat/ChatContext";
import "../styles/Services.css";
import { useLang } from "../i18n/LanguageContext";

// Títulos y descripciones están en src/i18n/translations.js (services.items)
const serviceList = [
  {
    icon: <FaRobot />,
    short: "WhatsApp · Email · n8n · OpenAI API",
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

// Iconos de services.aiOffers
const offerIcons = {
  whatsapp: <FaWhatsapp />,
  social: <FaInstagram />,
  web: <FaCommentDots />,
  email: <FaEnvelope />,
  content: <FaHashtag />,
  leads: <FaUserPlus />,
  bookings: <FaCalendarCheck />,
  documents: <FaFileInvoice />,
  reports: <FaChartLine />,
};

export default function Services() {
  const { t } = useLang();
  const { ask, status } = useChat();
  // El primer servicio (IA) va destacado con sus ofertas; el resto, en tarjetas
  const [ai, ...items] = t("services.items");
  const [aiService, ...otherServices] = serviceList;
  return (
    <section className="services-section" data-section="services">
      <div className="services-header" data-reveal-stagger="90">
        <span className="services-eyebrow">{t("services.eyebrow")}</span>
        <h2 className="services-heading" data-reveal="title">{t("services.heading")}</h2>
        <p className="services-subheading">{t("services.sub")}</p>
      </div>

      <div className="services-ai" data-reveal>
        <div className="services-ai-intro">
          <div className="service-card-icon">{aiService.icon}</div>
          <div className="service-card-short">{aiService.short}</div>
          <h3 className="services-ai-title">{ai.title}</h3>
          <p className="service-card-desc">{ai.desc}</p>
          <div className="services-ai-actions">
            <Link to="/contact" className="services-ai-cta">{t("services.aiCta")}</Link>
            <button
              type="button"
              className="services-ai-ask"
              disabled={status === "loading"}
              onClick={() => ask(t("services.aiQuestion"))}
            >
              {t("services.aiAsk")}
            </button>
          </div>
        </div>
        <ul className="services-ai-offers">
          {t("services.aiOffers").map((offer) => (
            <li key={offer.icon}>
              <span className="services-ai-icon" aria-hidden="true">{offerIcons[offer.icon]}</span>
              <h4>{offer.title}</h4>
              <p>{offer.desc}</p>
              <p className="services-ai-example">
                <strong>{t("services.aiExample")}:</strong> {offer.example}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="services-grid" data-reveal-stagger="90">
        {otherServices.map((service, index) => (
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
