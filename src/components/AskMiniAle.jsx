import { useState } from "react";
import { MAX_CHARS, useChat } from "../chat/ChatContext";
import { useLang } from "../i18n/LanguageContext";
import ChatAvatar from "./ChatAvatar";

// Demostración en la portada: la respuesta aparece en el chat flotante
export default function AskMiniAle() {
  const { t } = useLang();
  const { ask, status } = useChat();
  const [question, setQuestion] = useState("");
  const isLoading = status === "loading";

  const submit = (text) => {
    if (!text.trim()) return;
    ask(text);
    setQuestion("");
  };

  return (
    <section className="ask" data-reveal>
      <div className="ask-inner">
        <div className="ask-copy">
          <h2>{t("ask.heading")}</h2>
          <p>{t("ask.body")}</p>
          <form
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
            <button type="submit" disabled={isLoading}>{t("ask.send")}</button>
          </form>
          <button type="button" className="text-button" disabled={isLoading} onClick={() => submit(t("ask.example"))}>
            {t("ask.example")}
          </button>
        </div>
        <div className="ask-avatar"><ChatAvatar isThinking={isLoading} /></div>
      </div>
    </section>
  );
}
