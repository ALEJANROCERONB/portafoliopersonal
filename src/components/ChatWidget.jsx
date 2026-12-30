import React, { useEffect, useRef, useState } from "react";
import { FaPaperPlane, FaTimes } from "react-icons/fa";
import { MAX_CHARS, useChat } from "../chat/ChatContext";
import { useLang } from "../i18n/LanguageContext";
import ChatAvatar from "./ChatAvatar";
import "../styles/ChatWidget.css";

const TEASER_KEY = "portfolio-chat-teaser";
const TEASER_DELAY = 5000;
const TEASER_DURATION = 9000;

function wasTeaserSeen() {
  try {
    return sessionStorage.getItem(TEASER_KEY) === "1";
  } catch {
    return false;
  }
}

function markTeaserSeen() {
  try {
    sessionStorage.setItem(TEASER_KEY, "1");
  } catch {
    /* sessionStorage no disponible */
  }
}

// Chat flotante. Las respuestas llegan de api/chat.js
export default function ChatWidget() {
  const { t } = useLang();
  const { isOpen, setIsOpen, messages, draft, setDraft, status, ask } = useChat();
  const [showTeaser, setShowTeaser] = useState(false);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const logRef = useRef(null);
  const isLoading = status === "loading";

  // Saludo que aparece una sola vez por visita y se va solo
  useEffect(() => {
    if (isOpen) {
      setShowTeaser(false);
      markTeaserSeen();
      return;
    }
    if (wasTeaserSeen()) return;
    const show = setTimeout(() => {
      setShowTeaser(true);
      markTeaserSeen();
    }, TEASER_DELAY);
    return () => clearTimeout(show);
  }, [isOpen]);

  useEffect(() => {
    if (!showTeaser) return;
    const hide = setTimeout(() => setShowTeaser(false), TEASER_DURATION);
    return () => clearTimeout(hide);
  }, [showTeaser]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen, messages.length]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, status, isOpen]);

  const close = () => {
    setIsOpen(false);
    launcherRef.current?.focus();
  };

  return (
    <div className="chat-widget" onKeyDown={(e) => e.key === "Escape" && isOpen && close()}>
      {isOpen && (
        <section id="chat-panel" className="chat-panel" role="dialog" aria-label={t("chat.title")}>
          <header className="chat-header">
            <div className="chat-header-avatar">
              <ChatAvatar isThinking={isLoading} />
            </div>
            <div className="chat-header-copy">
              <h2 className="chat-title">{t("chat.title")}</h2>
              <p className="chat-role">{t("chat.role")}</p>
            </div>
            <button type="button" className="chat-close" onClick={close} aria-label={t("chat.close")}>
              <FaTimes aria-hidden="true" />
            </button>
          </header>

          <div ref={logRef} className="chat-log" role="log" aria-live="polite" tabIndex={0} aria-label={t("chat.log")}>
            <p className="chat-msg chat-msg--assistant">{t("chat.greeting")}</p>
            {messages.map((message, i) => (
              <p key={i} className={`chat-msg chat-msg--${message.role}`}>{message.content}</p>
            ))}
            {messages.length === 0 && !isLoading && (
              <div className="chat-suggestions">
                {t("chat.suggestions").map((question) => (
                  <button key={question} type="button" className="chat-suggestion" onClick={() => ask(question)}>
                    {question}
                  </button>
                ))}
              </div>
            )}
            {isLoading && (
              <p className="chat-msg chat-msg--assistant chat-typing">
                <span className="chat-sr-only">{t("chat.loading")}</span>
                <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
              </p>
            )}
            {status === "error" && <p className="chat-error">{t("chat.error")}</p>}
          </div>

          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (draft.trim()) ask(draft);
            }}
          >
            <input
              ref={inputRef}
              className="chat-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={MAX_CHARS}
              placeholder={t("chat.placeholder")}
              aria-label={t("chat.placeholder")}
              autoComplete="off"
            />
            <button type="submit" className="chat-send" disabled={isLoading || !draft.trim()} aria-label={t("chat.send")}>
              <FaPaperPlane aria-hidden="true" />
            </button>
          </form>
          <p className="chat-note">{t("chat.note")}</p>
        </section>
      )}

      <div className="chat-dock">
        {showTeaser && !isOpen && (
          <div className="chat-teaser">
            <button type="button" className="chat-teaser-text" onClick={() => setIsOpen(true)}>
              {t("chat.teaser")}
            </button>
            <button
              type="button"
              className="chat-teaser-close"
              onClick={() => setShowTeaser(false)}
              aria-label={t("chat.dismiss")}
            >
              <FaTimes aria-hidden="true" />
            </button>
          </div>
        )}
        <button
          ref={launcherRef}
          type="button"
          className={`chat-launcher ${isOpen ? "is-open" : ""}`}
          onClick={() => (isOpen ? close() : setIsOpen(true))}
          aria-expanded={isOpen}
          aria-controls={isOpen ? "chat-panel" : undefined}
          aria-label={isOpen ? t("chat.close") : t("chat.open")}
        >
          {isOpen ? <FaTimes aria-hidden="true" /> : <ChatAvatar />}
        </button>
      </div>
    </div>
  );
}
