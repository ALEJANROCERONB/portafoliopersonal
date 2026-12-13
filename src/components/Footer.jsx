import React from "react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { useLang } from "../i18n/LanguageContext";


const Footer = () => {
  const { t } = useLang();
  return (
    <footer
      style={{
        backgroundColor: "#06141b",
        borderTop: "1px solid #1a2f3a",
        color: "#7a95a3",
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
              color: "#C2A072",
              fontWeight: "700",
              fontSize: "1rem",
            }}
          >
            Alejandro Cerón
          </span>
          <p style={{ margin: "4px 0 0", fontSize: "0.78rem" }}>
            {t("footer.role")}
          </p>
        </div>

        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          <a
            href="https://github.com/ALEJANROCERONB"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#7a95a3", fontSize: "1.3rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C2A072")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#7a95a3")}
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/alejandro-ceron-bacares/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#7a95a3", fontSize: "1.3rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C2A072")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#7a95a3")}
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://wa.me/573215370559"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#7a95a3", fontSize: "1.3rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#25d366")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#7a95a3")}
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </a>
        </div>

        <p style={{ margin: 0, fontSize: "0.75rem", width: "100%", textAlign: "center" }}>
          © {new Date().getFullYear()} Alejandro Cerón · {t("footer.built")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
