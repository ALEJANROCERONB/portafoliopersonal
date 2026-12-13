import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import Footer from "../components/Footer";
import "../styles/Contact.css";

const contactLinks = [
  {
    id: "email",
    icon: <FaEnvelope />,
    label: "Email",
    value: "alejoceronbacares@gmail.com",
    href: "mailto:alejoceronbacares@gmail.com",
    description: "Drop me a message any time — I reply within 24 hours.",
  },
  {
    id: "whatsapp",
    icon: <FaWhatsapp />,
    label: "WhatsApp",
    value: "Chat directly with me",
    href: "https://wa.me/573215370559",
    external: true,
    accent: "whatsapp",
    description: "Prefer a quick chat? Let's talk on WhatsApp.",
  },
  {
    id: "linkedin",
    icon: <FaLinkedin />,
    label: "LinkedIn",
    value: "alejandro-ceron-bacares",
    href: "https://www.linkedin.com/in/alejandro-ceron-bacares/",
    external: true,
    description: "Connect with me professionally and see my full CV.",
  },
  {
    id: "github",
    icon: <FaGithub />,
    label: "GitHub",
    value: "ALEJANROCERONB",
    href: "https://github.com/ALEJANROCERONB",
    external: true,
    description: "Browse my open-source projects and contributions.",
  },
];

export default function Contact() {
  return (
    <div className="contact-page" data-section="contact">
      <span className="contact-eyebrow" data-reveal>Get in Touch</span>
      <h2 className="contact-heading" data-reveal="title">Let&apos;s Build Something</h2>
      <p className="contact-subheading" data-reveal style={{ "--reveal-delay": "120ms" }}>
        Have a project in mind, an idea to explore, or just want to say hi?
        Pick the channel that works best for you — I'm always open to talking.
      </p>

      <a
        href="/cv-alejandro-ceron.html"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-cv-btn"
        data-reveal
        style={{ "--reveal-delay": "200ms" }}
      >
        📄 View / Download my CV
      </a>

      <div className="contact-grid" data-reveal-stagger="90">
        {contactLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className={`contact-card${
              link.accent ? ` contact-card--${link.accent}` : ""
            }`}
          >
            <span className="contact-card-icon">{link.icon}</span>
            <span className="contact-card-text">
              <span className="contact-card-label">{link.label}</span>
              <span className="contact-card-value">{link.value}</span>
              <span className="contact-card-desc">{link.description}</span>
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
