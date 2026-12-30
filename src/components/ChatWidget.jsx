import { useEffect, useRef } from "react";
import { FaPaperPlane, FaTimes } from "react-icons/fa";
import { MAX_CHARS, useChat } from "../chat/ChatContext";
import { useLang } from "../i18n/LanguageContext";
import ChatAvatar from "./ChatAvatar";
import "../styles/ChatWidget.css";

const isTouch = () => window.matchMedia("(pointer: coarse)").matches;

// Chat flotante. Las respuestas llegan de api/chat.js
export default function ChatWidget() {
  const { t } = useLang();
  const { isOpen, setIsOpen, messages, draft, setDraft, status, ask } = useChat();
  const panelRef = useRef(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const wasOpen = useRef(false);
  const isLoading = status === "loading";

  // En pantallas táctiles, abrir o preguntar no enfoca el campo: el teclado taparía la conversación.
  // Al llegar la respuesta no se toca el foco, por si ya se está escribiendo otra pregunta
  const isReply = messages.at(-1)?.role === "assistant";
  useEffect(() => {
    if (isOpen && wasOpen.current && isReply && isTouch()) return;
    if (isOpen) (isTouch() ? panelRef : inputRef).current.focus({ preventScroll: true });
    else if (wasOpen.current) launcherRef.current.focus({ preventScroll: true });
    wasOpen.current = isOpen;
  }, [isOpen, messages.length, isReply]);

  useEffect(() => {
    const scroll = scrollRef.current;
    if (scroll) scroll.scrollTop = scroll.scrollHeight;
  }, [messages, status, isOpen]);

  // El teclado del teléfono reduce solo el "visual viewport": el panel se ajusta a lo que queda a la vista
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!isOpen || !viewport) return;
    let height = 0;
    const fit = () => {
      if (viewport.scale > 1.01) return; // zoom con los dedos, no teclado
      panelRef.current.style.setProperty("--view-top", `${viewport.offsetTop}px`);
      panelRef.current.style.setProperty("--view-height", `${viewport.height}px`);
      if (viewport.height !== height) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      height = viewport.height;
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
    };
  }, [isOpen]);

  if (!isOpen) {
    return (
      <button
        ref={launcherRef}
        type="button"
        className="chat-launcher"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-label={t("chat.open")}
      >
        <ChatAvatar />
      </button>
    );
  }

  const close = () => setIsOpen(false);

  return (
    <section
      ref={panelRef}
      className="chat-panel"
      role="dialog"
      aria-label={t("chat.title")}
      tabIndex={-1}
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div ref={scrollRef} className="chat-scroll">
        <header className="chat-header">
          <div className="chat-header-avatar"><ChatAvatar isThinking={isLoading} /></div>
          <div className="chat-header-copy">
            <h2 className="chat-title">{t("chat.title")}</h2>
            <p className="chat-role">{t("chat.role")}</p>
          </div>
          <button type="button" className="chat-close" onClick={close} aria-label={t("chat.close")}>
            <FaTimes aria-hidden="true" />
          </button>
        </header>

        <div className="chat-log" role="log" aria-live="polite" tabIndex={0} aria-label={t("chat.log")}>
          <p className="chat-note">{t("chat.note")}</p>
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
            enterKeyHint="send"
          />
          <button type="submit" className="chat-send" disabled={isLoading || !draft.trim()} aria-label={t("chat.send")}>
            <FaPaperPlane aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
