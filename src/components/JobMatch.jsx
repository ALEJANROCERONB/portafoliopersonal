import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaEnvelope, FaLock } from "react-icons/fa";
import { useLang } from "../i18n/LanguageContext";
import useJobMatch from "../jobmatch/useJobMatch";
import "../styles/JobMatch.css";

const WHATSAPP = "573215370559";
const EMAIL = "alejoceronbacares@gmail.com";
const MIN_CHARS = 80;

const verdictKey = (score) => (score >= 80 ? "strong" : score >= 60 ? "good" : score >= 40 ? "partial" : "low");

// Anillo con el porcentaje (anima de 0 al valor)
function ScoreRing({ score }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(score);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1100);
      setShown(Math.round(score * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  return (
    <div className={`jm-ring jm-ring--${verdictKey(score)}`} style={{ "--p": shown }}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="jm-ring-track" cx="60" cy="60" r="52" />
        <circle className="jm-ring-fill" cx="60" cy="60" r="52" pathLength="100" />
      </svg>
      <span className="jm-ring-value">
        {shown}
        <small>%</small>
      </span>
    </div>
  );
}

function Evidence({ item }) {
  if (!item.evidence) return null;
  const isProject = item.evidenceRef && !item.evidenceRef.includes(":") && item.evidenceRef !== "about" && item.evidenceRef !== "services";
  return isProject ? (
    <Link className="jm-evidence" to={`/work?project=${item.evidenceRef}`}>
      {item.evidence} →
    </Link>
  ) : (
    <span className="jm-evidence jm-evidence--static">{item.evidence}</span>
  );
}

export default function JobMatch() {
  const { t, lang } = useLang();
  const [text, setText] = useState("");
  const [hint, setHint] = useState(false);
  const { status, stage, progress, result, error, analyze, warmup, reset } = useJobMatch();
  const resultRef = useRef(null);

  const loading = status === "loading";

  useEffect(() => {
    if (status === "done") resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [status]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (text.trim().length < MIN_CHARS) {
      setHint(true);
      return;
    }
    setHint(false);
    analyze(text);
  };

  const onAgain = () => {
    reset();
    setText("");
  };

  const statusLabel = { covered: t("match.covered"), partial: t("match.partialLabel"), gap: t("match.gap") };
  const verdict = result ? verdictKey(result.score) : null;
  const waText = result ? encodeURIComponent(t("match.waMessage").replace("{score}", result.score)) : "";

  return (
    <section className="match-section" data-section="match" id="match">
      <div className="match-inner">
        <span className="match-eyebrow" data-reveal>
          <span className="jm-spark" aria-hidden="true">✦</span> {t("match.eyebrow")}
        </span>
        <h2 className="match-heading" data-reveal="title">
          {t("match.heading1")} <span className="match-heading-accent">{t("match.heading2")}</span>
        </h2>
        <p className="match-sub" data-reveal style={{ "--reveal-delay": "100ms" }}>
          {t("match.sub")}
        </p>

        {status !== "done" && (
          <form className="jm-card spotlight" onSubmit={onSubmit} data-reveal="scale" style={{ "--reveal-delay": "160ms" }}>
            <textarea
              className="jm-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onFocus={warmup}
              placeholder={t("match.placeholder")}
              rows={9}
              maxLength={8000}
              disabled={loading}
              aria-label={t("match.placeholder")}
            />

            {loading ? (
              <div className="jm-loading" role="status" aria-live="polite">
                <div className="jm-progress">
                  <span
                    className={`jm-progress-bar ${stage !== "download" ? "is-indeterminate" : ""}`}
                    style={{ width: stage === "download" ? `${progress}%` : undefined }}
                  />
                </div>
                <span>
                  {t(`match.stages.${stage ?? "download"}`)}
                  {stage === "download" && progress > 0 ? ` ${progress}%` : ""}
                </span>
              </div>
            ) : (
              <div className="jm-actions">
                <button type="submit" className="jm-btn jm-btn--primary">
                  {t("match.analyze")}
                </button>
                <button
                  type="button"
                  className="jm-btn jm-btn--ghost"
                  onClick={() => {
                    setText(t("match.example1"));
                    setHint(false);
                    warmup();
                  }}
                >
                  {t("match.example")}
                </button>
                {text && (
                  <button type="button" className="jm-btn jm-btn--link" onClick={() => setText("")}>
                    {t("match.clear")}
                  </button>
                )}
              </div>
            )}

            {hint && <p className="jm-hint">{t("match.minChars")}</p>}
            {status === "error" && (
              <p className="jm-hint jm-hint--error" title={error}>
                {t("match.error")}
              </p>
            )}
            <p className="jm-privacy">
              <FaLock aria-hidden="true" /> {t("match.privacy")}
            </p>
          </form>
        )}

        {status === "done" && result && (
          <div className="jm-result" ref={resultRef}>
            <div className="jm-summary jm-card">
              <ScoreRing score={result.score} />
              <div className="jm-summary-text">
                <h3 className={`jm-verdict jm-verdict--${verdict}`}>{t(`match.verdicts.${verdict}`)}</h3>
                <p>{t(`match.verdictText.${verdict}`)}</p>
                {result.years && <p className="jm-note">⏱ {t("match.years").replace("{n}", result.years.required)}</p>}
                {result.english && <p className="jm-note">🌎 {t("match.english")}</p>}
              </div>
            </div>

            {(result.techs.have.length > 0 || result.techs.basic.length > 0 || result.techs.missing.length > 0) && (
              <div className="jm-stack jm-card">
                {result.techs.have.length > 0 && (
                  <div className="jm-stack-group">
                    <h4>✓ {t("match.stackHave")}</h4>
                    <div className="jm-chips">
                      {result.techs.have.map((x) => (
                        <span key={x.en} className="jm-chip jm-chip--have">{x[lang] ?? x.en}</span>
                      ))}
                    </div>
                  </div>
                )}
                {result.techs.basic.length > 0 && (
                  <div className="jm-stack-group">
                    <h4>◐ {t("match.stackBasic")}</h4>
                    <div className="jm-chips">
                      {result.techs.basic.map((x) => (
                        <span key={x.en} className="jm-chip jm-chip--basic">{x[lang] ?? x.en}</span>
                      ))}
                    </div>
                  </div>
                )}
                {result.techs.missing.length > 0 && (
                  <div className="jm-stack-group">
                    <h4>○ {t("match.stackMissing")}</h4>
                    <div className="jm-chips">
                      {result.techs.missing.map((x) => (
                        <span key={x.en} className="jm-chip jm-chip--missing">{x[lang] ?? x.en}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {result.requirements.length > 0 && (
              <div className="jm-reqs jm-card">
                <h4>{t("match.requirements")}</h4>
                <ul>
                  {result.requirements.map((r, i) => (
                    <li key={i} className={`jm-req jm-req--${r.status}`} style={{ "--i": i }}>
                      <span className="jm-req-badge">{statusLabel[r.status]}</span>
                      <span className="jm-req-text">
                        {r.text}
                        {r.nice && <em className="jm-req-nice"> · {t("match.nice")}</em>}
                      </span>
                      <Evidence item={r} />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="jm-cta jm-card">
              <h4>{t("match.ctaTitle")}</h4>
              <div className="jm-actions">
                <a
                  className="jm-btn jm-btn--wa"
                  href={`https://wa.me/${WHATSAPP}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp aria-hidden="true" /> {t("match.whatsapp")}
                </a>
                <a className="jm-btn jm-btn--primary" href={`mailto:${EMAIL}`}>
                  <FaEnvelope aria-hidden="true" /> {t("match.email")}
                </a>
                <button type="button" className="jm-btn jm-btn--ghost" onClick={onAgain}>
                  {t("match.again")}
                </button>
              </div>
            </div>

            <p className="jm-disclaimer">{t("match.disclaimer")}</p>
          </div>
        )}
      </div>
    </section>
  );
}
