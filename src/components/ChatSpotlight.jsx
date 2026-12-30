import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { MAX_CHARS, useChat } from "../chat/ChatContext";
import { useLang } from "../i18n/LanguageContext";
import ChatAvatar from "./ChatAvatar";

// Sección de la portada: la pregunta se responde en el chat flotante
export default function ChatSpotlight() {
  const { t } = useLang();
  const { ask, status } = useChat();
  const [question, setQuestion] = useState("");
  const isLoading = status === "loading";

  const submit = (text) => {
    ask(text);
    setQuestion("");
  };

  return (
    <section className="ask-section" aria-labelledby="ask-heading">
      <div className="ask-card" data-reveal>
        <div className="ask-stage">
          <ChatAvatar isThinking={isLoading} />
        </div>

        <div className="ask-copy">
          <span className="ask-eyebrow">{t("chat.eyebrow")}</span>
          <h2 id="ask-heading" className="ask-heading">{t("chat.heading")}</h2>
          <p className="ask-sub">{t("chat.sub")}</p>

          <form
            className="ask-form"
            onSubmit={(e) => {
              e.preventDefault();
              submit(question);
            }}
          >
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={MAX_CHARS}
              placeholder={t("chat.placeholder")}
              aria-label={t("chat.placeholder")}
              autoComplete="off"
            />
            <button type="submit" disabled={isLoading}>
              <span>{t("chat.ask")}</span>
              <FaArrowRight aria-hidden="true" />
            </button>
          </form>

          <div className="ask-suggestions">
            {t("chat.suggestions").map((text) => (
              <button key={text} type="button" disabled={isLoading} onClick={() => submit(text)}>
                {text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
