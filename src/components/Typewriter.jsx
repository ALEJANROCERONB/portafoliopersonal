import React, { useEffect, useState } from "react";

/**
 * Escribe y borra una lista de palabras en bucle, con cursor parpadeante.
 * Los lectores de pantalla leen solo `label` (texto fijo).
 */
export default function Typewriter({ words, label, className = "", typeSpeed = 70, deleteSpeed = 35, pause = 1600 }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  const list = Array.isArray(words) && words.length ? words : [label];
  const word = list[index % list.length];

  // Si cambia el idioma, reinicia la animación
  useEffect(() => {
    setIndex(0);
    setText("");
    setDeleting(false);
  }, [words]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(word);
      return;
    }
    let timeout;
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % list.length);
    } else {
      timeout = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, word, list.length, typeSpeed, deleteSpeed, pause]);

  return (
    <p className={`typewriter ${className}`} aria-label={label}>
      <span aria-hidden="true">{text}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </p>
  );
}
