// Web Worker: carga el modelo de IA y analiza la vacante sin congelar la página.
// Todo ocurre en el navegador del visitante: la vacante nunca se envía a un servidor.

import { pipeline, env } from "@huggingface/transformers";
import { buildCorpus, corpusHash } from "./corpus.js";
import { MODEL, dequantize } from "./vectors.js";
import { analyzeJob } from "./engine.js";

// Modelo ~23 MB (cuantizado); el navegador lo guarda en caché tras la primera visita

env.allowLocalModels = false;

let extractor = null;
let corpusData = null;

const embed = async (texts) => (await extractor(texts, { pooling: "mean", normalize: true })).tolist();

// Vectores del perfil precalculados en el build (public/jobmatch-index.json)
async function loadIndex(corpus) {
  try {
    const res = await fetch("/jobmatch-index.json");
    if (!res.ok) return null;
    const idx = await res.json();
    if (idx.model !== MODEL || idx.hash !== corpusHash(corpus)) return null;
    return dequantize(idx.data, idx.dims);
  } catch {
    return null;
  }
}

// Una sola carga aunque lleguen "warmup" y "analyze" a la vez
let readyPromise = null;
function ensureReady() {
  if (!readyPromise) {
    readyPromise = load().catch((err) => {
      readyPromise = null;
      throw err;
    });
  }
  return readyPromise;
}

async function load() {
  if (!extractor) {
    const files = {};
    extractor = await pipeline("feature-extraction", MODEL, {
      dtype: "q8",
      progress_callback: (p) => {
        if (p.status === "progress" && p.total) {
          files[p.file] = { loaded: p.loaded, total: p.total };
          const all = Object.values(files);
          const loaded = all.reduce((a, f) => a + f.loaded, 0);
          const total = all.reduce((a, f) => a + f.total, 0);
          self.postMessage({ type: "progress", stage: "download", pct: Math.round((loaded / total) * 100) });
        }
      },
    });
  }
  if (!corpusData) {
    self.postMessage({ type: "progress", stage: "profile" });
    const corpus = buildCorpus();
    corpusData = { corpus, corpusVectors: (await loadIndex(corpus)) ?? (await embed(corpus.map((c) => c.text))) };
  }
}

self.onmessage = async (e) => {
  const { type, text, id } = e.data;
  try {
    if (type === "warmup") {
      await ensureReady();
      self.postMessage({ type: "ready" });
      return;
    }
    if (type === "analyze") {
      await ensureReady();
      self.postMessage({ type: "progress", stage: "analyze" });
      const result = await analyzeJob(text, { embed, ...corpusData });
      self.postMessage({ type: "result", id, result });
    }
  } catch (err) {
    self.postMessage({ type: "error", id, message: String(err?.message || err) });
  }
};
