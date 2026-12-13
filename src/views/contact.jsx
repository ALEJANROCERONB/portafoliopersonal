import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import Footer from "../components/Footer";
import "../styles/Contact.css";
import { useLang } from "../i18n/LanguageContext";

const contactLinks = [
  {
    id: "email",
    icon: <FaEnvelope />,
    value: "alejoceronbacares@gmail.com",
    href: "mailto:alejoceronbacares@gmail.com",
  },
  {
    id: "whatsapp",
    icon: <FaWhatsapp />,
    href: "https://wa.me/573215370559",
    external: true,
    accent: "whatsapp",
  },
  {
    id: "linkedin",
    icon: <FaLinkedin />,
    value: "alejandro-ceron-bacares",
    href: "https://www.linkedin.com/in/alejandro-ceron-bacares/",
    external: true,
  },
  {
    id: "github",
    icon: <FaGithub />,
    value: "ALEJANROCERONB",
    href: "https://github.com/ALEJANROCERONB",
    external: true,
  },
];

export default function Contact() {
  const { t } = useLang();
  return (
    <div className="contact-page" data-section="contact">
      <span className="contact-eyebrow" data-reveal>{t("contact.eyebrow")}</span>
      <h2 className="contact-heading" data-reveal="title">{t("contact.heading")}</h2>
      <p className="contact-subheading" data-reveal style={{ "--reveal-delay": "120ms" }}>
        {t("contact.sub")}
      </p>

      <a
        href="/cv-alejandro-ceron.html"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-cv-btn"
        data-reveal
        style={{ "--reveal-delay": "200ms" }}
      >
        {t("contact.cv")}
      </a>

      <div className="contact-grid" data-reveal-stagger="90">
        {contactLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className={`contact-card spotlight${
              link.accent ? ` contact-card--${link.accent}` : ""
            }`}
          >
            <span className="contact-card-icon">{link.icon}</span>
            <span className="contact-card-text">
              <span className="contact-card-label">{t(`contact.${link.id}.label`)}</span>
              <span className="contact-card-value">{link.value ?? t(`contact.${link.id}.value`)}</span>
              <span className="contact-card-desc">{t(`contact.${link.id}.desc`)}</span>
            </span>
            <span className="contact-card-arrow" aria-hidden="true">
              &rarr;
            </span>
          </a>
        ))}
      </div>

      <Footer />
    </div>
  );
}
