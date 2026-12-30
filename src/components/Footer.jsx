import React from "react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { useLang } from "../i18n/LanguageContext";


const Footer = () => {
  const { t } = useLang();
  return (
    <footer
      style={{
        borderTop: "1px solid #c66a35",
        color: "#555555",
        padding: "32px 24px",
        marginTop: "60px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#9a4f26",
              fontWeight: "700",
              fontSize: "1rem",
            }}
          >
            Alejandro Cerón
          </span>
          <p style={{ margin: "4px 0 0", fontSize: "0.85rem" }}>
            {t("footer.role")}
          </p>
        </div>

        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          <a
            href="https://github.com/ALEJANROCERONB"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#555555", fontSize: "1.3rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#9a4f26")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#555555")}
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/alejandro-ceron-bacares/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#555555", fontSize: "1.3rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#9a4f26")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#555555")}
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://wa.me/573215370559"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#555555", fontSize: "1.3rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#128c4a")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#555555")}
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </a>
        </div>

        <p style={{ margin: 0, fontSize: "0.8rem", width: "100%", textAlign: "center" }}>
          © {new Date().getFullYear()} Alejandro Cerón · {t("footer.built")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
