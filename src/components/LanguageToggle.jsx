import "../styles/LanguageToggle.css";
import { useLang } from "../i18n/LanguageContext";

// Botón para cambiar entre inglés y español
export default function LanguageToggle() {
  const { lang, setLang, t } = useLang();

  return (
    <div className="lang-toggle" role="group" aria-label={t("lang.label")}>
      {["en", "es"].map((l) => (
        <button
          key={l}
          type="button"
          className={`lang-toggle-btn ${lang === l ? "is-active" : ""}`}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
      <span className={`lang-toggle-thumb ${lang === "es" ? "is-right" : ""}`} aria-hidden="true" />
    </div>
  );
}
