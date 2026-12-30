import { useState } from "react";
import { useLang } from "../i18n/LanguageContext";

const VIDEO_ID = "zkCkVQUIzuo";

// Carga el reproductor de YouTube solo cuando se pulsa
export default function Video() {
  const [isPlaying, setIsPlaying] = useState(false);
  const { t } = useLang();

  if (isPlaying) {
    return (
      <iframe
        className="video"
        src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
        title={t("experience.play")}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" className="video" onClick={() => setIsPlaying(true)} aria-label={t("experience.play")}>
      <img src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`} alt="" loading="lazy" />
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
    </button>
  );
}
