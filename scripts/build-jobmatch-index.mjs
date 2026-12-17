// Precalcula los vectores (embeddings) de las frases del perfil para el
// analizador de vacantes, así el navegador no tiene que calcularlos en cada visita.
// Se ejecuta solo antes de `npm run build` (prebuild). Si falla (p. ej. sin
// internet), no rompe el build: el navegador los calcula en el momento.
import { writeFileSync } from "node:fs";
import { pipeline } from "@huggingface/transformers";
import { buildCorpus, corpusHash } from "../src/jobmatch/corpus.js";
import { MODEL, quantize } from "../src/jobmatch/vectors.js";

const OUT = new URL("../public/jobmatch-index.json", import.meta.url);

try {
  const corpus = buildCorpus();
  const extractor = await pipeline("feature-extraction", MODEL, { dtype: "q8" });
  const vectors = (await extractor(corpus.map((c) => c.text), { pooling: "mean", normalize: true })).tolist();
  writeFileSync(OUT, JSON.stringify({ model: MODEL, hash: corpusHash(corpus), dims: vectors[0].length, data: quantize(vectors) }));
  console.log(`jobmatch: índice del perfil generado (${corpus.length} frases)`);
} catch (err) {
  console.warn("jobmatch: no se pudo generar el índice, se calculará en el navegador.", err?.message ?? err);
}
