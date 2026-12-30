import React from "react";

// Avatar animado: parpadea siempre y ladea la cabeza mientras piensa.
// Los párpados están colocados sobre los ojos de public/images/assistant.webp
export default function ChatAvatar({ isThinking = false, className = "" }) {
  return (
    <span className={`chat-avatar ${isThinking ? "is-thinking" : ""} ${className}`} aria-hidden="true">
      <span className="chat-avatar-figure">
        <img src="/images/assistant.webp" alt="" width="640" height="640" />
        <span className="chat-avatar-lid chat-avatar-lid--left" />
        <span className="chat-avatar-lid chat-avatar-lid--right" />
      </span>
    </span>
  );
}
