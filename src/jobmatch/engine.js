// Motor del analizador de vacantes.
// Combina dos señales:
//  1) Diccionario técnico: detecta tecnologías en la vacante y si están en tu perfil.
//  2) IA (embeddings): compara cada requisito con frases de tu experiencia
//     por significado, aunque esté escrito con otras palabras.
// `embed(texts)` debe devolver vectores normalizados (la similitud es el producto punto).

import { TECH } from "./techDictionary.js";
import { refLabel } from "./corpus.js";

// Umbrales de similitud (ajustados probando con vacantes reales)
export const SIM_COVERED = 0.5;
export const SIM_PARTIAL = 0.4;
const SIM_RELEVANT = 0.25; // por debajo, la frase no tiene que ver con trabajo técnico

const PROFILE_YEARS = 3; // casi 4 años de experiencia (desde nov 2021)
const levelValue = { strong: 1, basic: 0.5, none: 0 };

const strip = (s) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

// Raíces de palabras con contenido (5 primeras letras de palabras de 4+ letras).
// Se usan para una pequeña bonificación por palabras en común (búsqueda híbrida),
// que corrige al modelo cuando la vacante está en español.
const STOP = new Set(["with", "para", "como", "that", "this", "your", "will", "from", "have", "experience", "experiencia", "years", "anos", "work", "trabajo", "trabajar", "ability", "strong", "good", "knowledge", "conocimientos", "manejo", "using", "sobre", "entre", "desde", "hasta", "nuestro", "nuestra", "their", "they", "them", "also"]);
const stems = (s) =>
  new Set(
    strip(s)
      .split(/[^a-z0-9+#.]+/)
      .filter((w) => w.length >= 4 && !STOP.has(w))
      .map((w) => w.slice(0, 5))
  );
const LEXICAL_WEIGHT = 0.15;
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\/#]/g, "\\$&");

// Alias ordenados del más largo al más corto: así "react native" se detecta
// antes que "react" y "spring boot" antes que "spring".
const ALIASES = TECH.flatMap((t) => t.aliases.map((a) => ({ tech: t, alias: strip(a) })))
  .sort((a, b) => b.alias.length - a.alias.length)
  .map((x) => ({ ...x, re: new RegExp(`(?<![a-z0-9])${escape(x.alias)}(?![a-z0-9+#])`, "g") }));

export function detectTech(text) {
  let work = strip(text);
  const found = new Map();
  for (const { tech, re } of ALIASES) {
    re.lastIndex = 0;
    if (re.test(work)) {
      found.set(tech.id, tech);
      re.lastIndex = 0;
      work = work.replace(re, (m) => " ".repeat(m.length)); // consume el texto
    }
  }
  return [...found.values()];
}

// Frases de relleno: la empresa, beneficios, salario, cómo postular…
const FLUFF = /^(about (us|the company)|who we are|we are\b|we offer|what we offer|benefits|perks|salary|compensation|sobre nosotros|quienes somos|somos\b|ofrecemos|que ofrecemos|beneficios|salario|sueldo|how to apply|como postular|postulate|apply)/;
const NICE = /(nice to have|bonus|a plus|is a plus|preferred|deseable|valorable|se valora|plus\b|opcional)/;
const ENGLISH = /\b(english|ingles)\b/;

// Parte la vacante en requisitos (líneas, viñetas, oraciones)
export function splitRequirements(text) {
  const lines = text.replace(/\r/g, "").split("\n");
  // La primera línea corta suele ser el título del puesto
  const firstIdx = lines.findIndex((l) => l.trim());
  if (firstIdx >= 0 && lines[firstIdx].trim().length < 70 && !/[.:]$/.test(lines[firstIdx].trim())) {
    lines.splice(firstIdx, 1);
  }

  const parts = lines
    .join("\n")
    .split(/\n+|[•·▪●◦]|;\s+|(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡])/)
    .map((s) => s.replace(/^[\s\-–*>✓✔☑]+|\s+$/g, "").trim())
    .filter((s) => s.length >= 12 && s.length <= 320)
    .filter((s) => !(s.endsWith(":") && s.length < 45))
    .filter((s) => !FLUFF.test(strip(s)));

  const seen = new Set();
  return parts
    .filter((s) => {
      const k = strip(s);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .slice(0, 40);
}

function detectYears(text) {
  const norm = strip(text);
  const nums = [...norm.matchAll(/(\d{1,2})\s*\+?\s*(?:years?|yrs|anos|ano)\b/g)]
    .map((m) => Number(m[1]))
    .filter((n) => n > 0 && n <= 20);
  return nums.length ? Math.max(...nums) : null;
}

/**
 * Analiza la vacante.
 * Devuelve { score, techs: {have, basic, missing}, requirements, years, english }
 */
export async function analyzeJob(text, { embed, corpus, corpusVectors }) {
  const corpusStems = corpus.map((c) => c.stems ?? (c.stems = stems(c.text)));
  const requirements = splitRequirements(text);
  const reqVectors = requirements.length ? await embed(requirements) : [];

  const techWeights = new Map(); // id → { tech, weight }
  const addTech = (t, weight) => {
    const prev = techWeights.get(t.id);
    if (!prev || prev.weight < weight) techWeights.set(t.id, { tech: t, weight });
  };
  // Tecnologías que solo aparecen en el título también cuentan
  detectTech(text).forEach((t) => addTech(t, 0.5));

  const analyzed = requirements.map((req, i) => {
    const v = reqVectors[i];
    const reqStems = stems(req);
    let best = -1;
    let bestIdx = -1;
    corpusVectors.forEach((cv, j) => {
      let dot = 0;
      for (let k = 0; k < v.length; k++) dot += v[k] * cv[k];
      if (reqStems.size) {
        let common = 0;
        reqStems.forEach((w) => corpusStems[j].has(w) && common++);
        dot += LEXICAL_WEIGHT * (common / reqStems.size);
      }
      if (dot > best) {
        best = dot;
        bestIdx = j;
      }
    });

    const norm = strip(req);
    const nice = NICE.test(norm);
    const reqTechs = detectTech(req);
    reqTechs.forEach((t) => addTech(t, nice ? 0.5 : 1));

    let value;
    let evidenceRef = null;
    let evidenceText = null;

    if (ENGLISH.test(norm) && reqTechs.length === 0) {
      // Inglés: el perfil declara B2 (intermedio alto)
      // Si piden C1/C2, "fluido" o nativo, B2 cubre solo en parte
      value = /\b(c1|c2|fluent|fluido|fluida|fluency|native|nativo|bilingual|bilingue|advanced|avanzado)\b/.test(norm) ? 0.5 : 1;
      evidenceText = "English B2";
    } else if (reqTechs.length) {
      // Si el requisito nombra tecnologías, manda el diccionario (es exacto)
      // "Java o Kotlin" / "deseable": basta con la mejor opción; "Java y Spring": promedio
      const anyOf = nice || /\b(or|o|u|either)\b/.test(norm);
      const vals = reqTechs.map((t) => levelValue[t.level]);
      value = anyOf ? Math.max(...vals) : vals.reduce((a, b) => a + b, 0) / vals.length;
      const strongWithEvidence = reqTechs.find((t) => t.level !== "none" && t.evidence?.length);
      evidenceRef = strongWithEvidence?.evidence[0] ?? null;
      if (!evidenceRef && best >= SIM_COVERED && value > 0) evidenceRef = corpus[bestIdx]?.ref;
    } else {
      // Si no, decide la IA por significado
      value = best >= SIM_COVERED ? 1 : best >= SIM_PARTIAL ? 0.5 : 0;
      if (best >= SIM_PARTIAL) evidenceRef = corpus[bestIdx]?.ref;
    }

    const status = value >= 0.75 ? "covered" : value >= 0.4 ? "partial" : "gap";
    return {
      text: req,
      status,
      value,
      nice,
      similarity: Number(best.toFixed(3)),
      techs: reqTechs.map((t) => ({ label: t.label, level: t.level })),
      evidence: evidenceText ?? (evidenceRef ? refLabel(evidenceRef) : null),
      evidenceRef,
    };
  });

  // Solo requisitos con relación al trabajo técnico/profesional
  const relevant = analyzed.filter((r) => r.techs.length || r.similarity >= SIM_RELEVANT);

  // ── Puntaje ── (lo "deseable" pesa la mitad)
  const weighted = (items, val, w) => {
    const total = items.reduce((a, x) => a + w(x), 0);
    return total ? items.reduce((a, x) => a + val(x) * w(x), 0) / total : null;
  };
  const techList = [...techWeights.values()];
  const techScore = weighted(techList, (x) => levelValue[x.tech.level], (x) => x.weight);
  const reqScore = weighted(relevant, (r) => r.value, (r) => (r.nice ? 0.5 : 1));

  let score =
    techScore !== null && reqScore !== null ? 0.6 * techScore + 0.4 * reqScore : techScore ?? reqScore ?? 0;

  const years = detectYears(text);
  let yearsStatus = null;
  if (years !== null) {
    yearsStatus = years <= PROFILE_YEARS ? "covered" : years <= 6 ? "partial" : "gap";
    if (yearsStatus === "partial") score -= 0.05;
    if (yearsStatus === "gap") score -= 0.12;
  }
  score = Math.round(Math.max(0, Math.min(1, score)) * 100);

  const byLevel = (lvl) => techList
      .filter((x) => x.tech.level === lvl)
      .map((x) => ({ en: x.tech.label, es: x.tech.labelEs ?? x.tech.label }));
  return {
    score,
    techs: { have: byLevel("strong"), basic: byLevel("basic"), missing: byLevel("none") },
    requirements: relevant,
    years: years !== null ? { required: years, status: yearsStatus } : null,
    english: ENGLISH.test(strip(text)),
  };
}
