// Frases de "evidencia" sobre tu perfil. La IA compara cada requisito de la
// vacante con estas frases para decidir si lo cubres y con qué lo demuestras.
// Se generan solas a partir de tus proyectos, experiencia y servicios, así que
// al actualizar esos textos el analizador se actualiza también.

import { projects } from "../data/projects.js";
import { projectsEs } from "../data/projects.es.js";
import { translations } from "../i18n/translations.js";

// Capacidades que no salen literalmente en los textos del sitio (EN + ES)
const EXTRA = [
  ["Builds backend services and REST APIs with Laravel, PHP and Node.js.", "job:itoeste"],
  ["Desarrolla servicios backend y APIs REST con Laravel, PHP y Node.js.", "job:itoeste"],
  ["Builds frontend applications with React, TypeScript and Redux.", "skill:react"],
  ["Desarrolla aplicaciones frontend con React, TypeScript y Redux.", "skill:react"],
  ["Builds modern single page applications with React, Next.js and Redux.", "skill:react"],
  ["Develops end-to-end full-stack products: frontend, backend, database and deployment.", "job:itoeste"],
  ["Desarrolla productos full-stack de punta a punta: frontend, backend, base de datos y despliegue.", "job:itoeste"],
  ["Works remotely with distributed teams and clients in Argentina, Mexico, Panama, Filipinas, Costa Rica and Colombia.", "job:itoeste"],
  ["Trabaja de forma remota con equipos y clientes en Argentina, México, Panamá, Filipinas, Costa Rica y Colombia.", "job:itoeste"],
  ["Communicates clearly with clients and teammates, gathers requirements and trains end users.", "job:freelance"],
  ["Se comunica con claridad con clientes y compañeros, levanta requerimientos y capacita a usuarios.", "job:freelance"],
  ["Strong analytical thinking and structured problem solving, with a background in law.", "about"],
  ["Pensamiento analítico y resolución estructurada de problemas, con formación en derecho.", "about"],
  ["Designs relational database schemas, migrations and optimized SQL queries.", "panama-erp"],
  ["Diseña esquemas de bases de datos relacionales, migraciones y consultas SQL optimizadas.", "panama-erp"],
  ["Deploys applications to production on Linux servers, AWS, DigitalOcean and Vercel with Docker and CI/CD.", "job:itoeste"],
  ["Despliega aplicaciones en producción en servidores Linux, AWS, DigitalOcean y Vercel con Docker y CI/CD.", "job:itoeste"],
  ["Publishes cross-platform mobile apps for iOS and Android to the App Store and Google Play.", "saved-likes"],
  ["Publica apps móviles multiplataforma para iOS y Android en App Store y Google Play.", "saved-likes"],
  ["Designs user interfaces in Figma with attention to UX, accessibility and responsive design.", "nutricionista"],
  ["Diseña interfaces en Figma cuidando la experiencia de usuario, la accesibilidad y el diseño responsivo.", "nutricionista"],
  ["Writes clean, maintainable code and cares about performance and scalability.", "about"],
  ["Escribe código limpio y mantenible, y cuida el rendimiento y la escalabilidad.", "about"],
  ["Builds ERP and business management systems: billing, inventory, purchasing, accounting and reports.", "panama-erp"],
  ["Construye sistemas ERP y de gestión: facturación, inventario, compras, contabilidad y reportes.", "panama-erp"],
  ["Builds admin dashboards and internal tools for operations teams.", "quepasa"],
  ["Integrates third-party services: payment gateways, maps, SMS, email and government APIs.", "job:itoeste"],
  ["Integra servicios de terceros: pasarelas de pago, mapas, SMS, correo y APIs gubernamentales.", "job:itoeste"],
  ["Bilingual: native Spanish and upper-intermediate English (B2).", "about"],
  ["Works in Agile teams with Scrum and Kanban: sprint planning, prioritization and requirements with the product manager.", "job:itoeste"],
  ["Trabaja en equipos ágiles con Scrum y Kanban: planificación de sprints, priorización y requerimientos con el product manager.", "job:itoeste"],
  ["Reviews AI-generated code for correctness, security and performance, and applies OWASP Top 10 security practices.", "about"],
  ["Revisa código generado por IA en corrección, seguridad y rendimiento, y aplica buenas prácticas de seguridad OWASP Top 10.", "about"],
  ["Managed an e-commerce store on Shopify and WordPress: products, orders, payment gateways and shipping.", "job:pistilo"],
  ["Administró una tienda e-commerce en Shopify y WordPress: productos, pedidos, pasarelas de pago y envíos.", "job:pistilo"],
  ["Works in teams with designers, frontend and backend developers using Git and code reviews.", "job:itoeste"],
  ["Trabaja en equipo con diseñadores y desarrolladores frontend y backend usando Git y revisiones de código.", "job:itoeste"],
  ["Builds features end to end, from the database schema and API to a polished user interface.", "job:itoeste"],
  ["Construye funcionalidades de punta a punta, desde el esquema de base de datos y la API hasta una interfaz pulida.", "job:itoeste"],
];

const splitSentences = (text) =>
  text
    .split(/(?<=[.!?])\s+|\s+—\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 25 && s.length <= 320);

export function buildCorpus() {
  const items = [];
  const add = (text, ref) => splitSentences(text).forEach((t) => items.push({ text: t, ref }));

  projects.forEach((p) => {
    p.description.forEach((d) => add(d, p.id));
    projectsEs[p.id]?.description.forEach((d) => add(d, p.id));
  });

  for (const lang of ["en", "es"]) {
    const exp = translations[lang].experience.jobs;
    const refs = ["job:itoeste", "job:freelance", "job:pistilo"];
    exp.forEach((job, i) => job.points.forEach((pt) => add(pt, refs[i] ?? "about")));
    translations[lang].services.items.forEach((s) => add(s.desc, "services"));
  }

  EXTRA.forEach(([text, ref]) => items.push({ text, ref }));
  return items;
}

// Nombre visible de una referencia de evidencia
export function refLabel(ref) {
  if (ref.startsWith("job:")) return { "job:itoeste": "IT Oeste", "job:freelance": "Freelance", "job:pistilo": "Pistilo (e-commerce)" }[ref] ?? null;
  if (ref.startsWith("skill:")) return null; // capacidad general, sin proyecto concreto
  if (ref === "about" || ref === "services") return null;
  const p = projects.find((x) => x.id === ref);
  return p ? p.title : null;
}

// Huella del corpus: si cambian los textos, el índice precalculado deja de valer
export function corpusHash(corpus) {
  let h = 2166136261;
  const s = corpus.map((c) => c.text).join("\n");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}
