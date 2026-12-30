import React, { useEffect, useRef, useState } from "react";
import { FaCommentDots, FaPaperPlane, FaTimes } from "react-icons/fa";
import { useLang } from "../i18n/LanguageContext";
import "../styles/ChatWidget.css";

const MAX_CHARS = 500;
const MAX_MESSAGES = 9; // el servidor usa la pregunta y los 8 mensajes anteriores

// Chat con el asistente del portafolio. Las respuestas llegan de api/chat.js
export default function ChatWidget() {
  const { t } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | error
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const logRef = useRef(null);
  const isLoading = status === "loading";

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, status, isOpen]);

  const close = () => {
    setIsOpen(false);
    launcherRef.current?.focus();
  };

  const send = async (text) => {
    const content = text.trim();
    if (!content || isLoading) return;

    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setDraft("");
    setStatus("loading");
    inputRef.current?.focus();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-MAX_MESSAGES) }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { reply } = await response.json();
      setMessages([...next, { role: "assistant", content: reply }]);
      setStatus("idle");
    } catch {
      // Se devuelve la pregunta al campo para poder reintentar
      setMessages(messages);
      setDraft(content);
      setStatus("error");
    }
  };

  return (
    <div className="chat-widget" onKeyDown={(e) => e.key === "Escape" && isOpen && close()}>
      {isOpen && (
        <section id="chat-panel" className="chat-panel" role="dialog" aria-label={t("chat.title")}>
          <header className="chat-header">
            <div>
              <h2 className="chat-title">{t("chat.title")}</h2>
              <p className="chat-note">{t("chat.note")}</p>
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
                  <button key={question} type="button" className="chat-suggestion" onClick={() => send(question)}>
                    {question}
                  </button>
                ))}
              </div>
            )}
            {isLoading && <p className="chat-msg chat-msg--assistant chat-msg--loading">{t("chat.loading")}</p>}
            {status === "error" && <p className="chat-error">{t("chat.error")}</p>}
          </div>

          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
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
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className="chat-launcher"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "chat-panel" : undefined}
        aria-label={isOpen ? t("chat.close") : t("chat.open")}
      >
        {isOpen ? <FaTimes aria-hidden="true" /> : <FaCommentDots aria-hidden="true" />}
      </button>
    </div>
  );
}
