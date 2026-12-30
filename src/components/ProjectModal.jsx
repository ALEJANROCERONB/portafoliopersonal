import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LanguageContext";

const LINK_ORDER = ["web", "appStore", "playStore", "video", "github"];

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const { t, lang } = useLang();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  const { title, image, screenshots = [image], tags, links = {} } = project;
  const move = (step) => setIndex((i) => (i + step + screenshots.length) % screenshots.length);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className="modal-body">
        <div className="modal-head">
          <h2 id="modal-title">{title}</h2>
          <button type="button" className="text-button" onClick={() => dialogRef.current.close()}>
            {t("work.close")}
          </button>
        </div>

        <p>{project[lang].details}</p>
        <p className="tools">{tags.join(", ")}</p>

        {Object.keys(links).length > 0 && (
          <p className="modal-links">
            {LINK_ORDER.filter((key) => links[key]).map((key) => (
              <a key={key} href={links[key]} target="_blank" rel="noopener noreferrer">
                {t(`work.${key}`)}
              </a>
            ))}
          </p>
        )}

        <div className="shot">
          <img key={index} src={screenshots[index]} alt={`${title}, ${t("work.screenshot").toLowerCase()} ${index + 1}`} />
        </div>
        {screenshots.length > 1 && (
          <div className="shot-nav">
            <button type="button" onClick={() => move(-1)} aria-label={t("work.prev")}>←</button>
            <span aria-live="polite">{index + 1} / {screenshots.length}</span>
            <button type="button" onClick={() => move(1)} aria-label={t("work.next")}>→</button>
          </div>
        )}
      </div>
    </dialog>
  );
}
