import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

const MAX_MESSAGES = 9; // el servidor usa la pregunta y los 8 mensajes anteriores
export const MAX_CHARS = 500;

const ChatContext = createContext(null);

// Conversación compartida entre el chat flotante y la sección de la portada
export function ChatProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | error

  const ask = useCallback(
    async (text) => {
      const content = text.trim();
      setIsOpen(true);
      if (!content || status === "loading") return;

      const next = [...messages, { role: "user", content }];
      setMessages(next);
      setDraft("");
      setStatus("loading");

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
    },
    [messages, status]
  );

  const value = useMemo(
    () => ({ isOpen, setIsOpen, messages, draft, setDraft, status, ask }),
    [isOpen, messages, draft, status, ask]
  );
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used inside <ChatProvider>");
  return ctx;
}
