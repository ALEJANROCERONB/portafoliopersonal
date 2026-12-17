import { useCallback, useEffect, useRef, useState } from "react";

// Hook que maneja el Web Worker del analizador.
// status: "idle" | "loading" | "done" | "error"
export default function useJobMatch() {
  const workerRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [stage, setStage] = useState(null); // download | profile | analyze
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const getWorker = useCallback(() => {
    if (!workerRef.current) {
      const w = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
      w.onmessage = (e) => {
        const msg = e.data;
        if (msg.type === "progress") {
          setStage(msg.stage);
          if (msg.pct != null) setProgress(msg.pct);
        } else if (msg.type === "result") {
          setResult(msg.result);
          setStatus("done");
          setStage(null);
        } else if (msg.type === "error") {
          setError(msg.message);
          setStatus("error");
          setStage(null);
        }
      };
      workerRef.current = w;
    }
    return workerRef.current;
  }, []);

  useEffect(() => () => workerRef.current?.terminate(), []);

  const analyze = useCallback(
    (text) => {
      setStatus("loading");
      setError(null);
      setResult(null);
      setProgress(0);
      getWorker().postMessage({ type: "analyze", text, id: Date.now() });
    },
    [getWorker]
  );

  // Descarga el modelo por adelantado (cuando el visitante enfoca el cuadro de texto)
  const warmup = useCallback(() => getWorker().postMessage({ type: "warmup" }), [getWorker]);

  const reset = useCallback(() => {
    setStatus("idle");
    setResult(null);
    setError(null);
  }, []);

  return { status, stage, progress, result, error, analyze, warmup, reset };
}
