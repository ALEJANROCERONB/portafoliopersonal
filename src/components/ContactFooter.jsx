import { useLang } from "../i18n/LanguageContext";

const EMAIL = "alejoceronbacares@gmail.com";

export default function ContactFooter() {
  const { t } = useLang();
  const links = [
    ["WhatsApp", "https://wa.me/573215370559"],
    ["LinkedIn", "https://www.linkedin.com/in/alejandro-ceron-bacares/"],
    ["GitHub", "https://github.com/ALEJANROCERONB"],
    [t("contact.cv"), t("hero.cvFile")],
  ];

  return (
    <footer id="contact" className="contact">
      <h2>{t("contact.heading")}</h2>
      <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <ul>
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
