// Genera los dos CV del portafolio (public/cv/*.pdf).
// Para actualizarlos, edita los textos de abajo en ambos idiomas y ejecuta: npm run cv
// Usa Chrome o Edge para imprimir el PDF. Si no lo encuentra, indica la ruta en CHROME_PATH.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const contact = [
  ["alejoceronbacares@gmail.com", "mailto:alejoceronbacares@gmail.com"],
  ["alejandrocerondev.com", "https://alejandrocerondev.com/"],
  ["linkedin.com/in/alejandro-ceron-bacares", "https://www.linkedin.com/in/alejandro-ceron-bacares/"],
  ["github.com/ALEJANROCERONB", "https://github.com/ALEJANROCERONB"],
];

const cvs = {
  es: {
    file: "Alejandro-Ceron-CV-ES.pdf",
    role: "Desarrollador full-stack y móvil, automatización con IA",
    availability: "Colombia. Trabajo remoto, con horario flexible para coincidir con equipos de EE. UU., Latinoamérica y Europa.",
    titles: { summary: "Perfil", experience: "Experiencia", projects: "Proyectos", skills: "Habilidades", education: "Educación", languages: "Idiomas" },
    summary:
      "Desarrollador full-stack con casi 4 años de experiencia creando y publicando aplicaciones web y móviles, varias de ellas en App Store y Google Play. Trabajo sobre todo con React, React Native, TypeScript y Laravel. Hoy me enfoco en la automatización con IA: conecto modelos de lenguaje con APIs y herramientas de negocio. Diseñé y publiqué Mini Ale, un asistente bilingüe hecho con n8n y la API de OpenAI. También soy abogado con tarjeta profesional en Colombia.",
    jobs: [
      {
        role: "Desarrollador full-stack y móvil",
        company: "IT Oeste (Argentina, remoto)",
        period: "Feb 2024 – Actualidad",
        points: [
          "Desarrollo apps móviles, sitios web y sistemas internos, desde los requisitos hasta la publicación y el soporte posterior.",
          "Creo APIs REST con Laravel y MySQL e integro servicios externos: autenticación de Google, mapas, notificaciones push y pagos.",
          "Gestiono las publicaciones para iOS y Android: compilaciones, certificados, fichas de las tiendas y versiones.",
          "Investigo errores de producción hasta su causa raíz y los corrijo.",
          "Mejoro el rendimiento con paginación, índices en la base de datos, caché e imágenes optimizadas.",
          "Trabajo con product managers en requisitos, planificación de sprints y revisión de código (Scrum y Kanban).",
        ],
      },
      {
        role: "Desarrollador full-stack",
        company: "Freelance (remoto)",
        period: "Feb 2023 – Feb 2024",
        points: [
          "Entregué soluciones web y móviles para clientes con React, Laravel y MySQL, incluidas integraciones con APIs REST.",
          "Me encargué del diseño de interfaz, desde los wireframes hasta la publicación en Vercel.",
        ],
      },
      {
        role: "Administrador de tienda online",
        company: "Pistilo Eco Fashion Store (remoto)",
        period: "Nov 2021 – Ene 2024",
        points: ["Administré la tienda en Shopify y WordPress: productos, pedidos, pasarelas de pago y envíos."],
      },
    ],
    projects: [
      ["Mini Ale, asistente con IA", "OpenAI API, n8n, Node.js, React, Vercel", "Asistente bilingüe que responde preguntas sobre mi trabajo en mi portafolio. Hice el prototipo en n8n con memoria de conversación y lo llevé a una función serverless que protege la clave y limita el uso. Responde solo con la información que le di."],
      ["TiendaCamion, marketplace de camiones", "React Native, Expo, React, Laravel, MySQL, Firebase", "Hice desde cero la app, la API, la landing page y el panel de administración, con mensajería, reservas y notificaciones push. Publicada en App Store y Google Play."],
      ["EXIURG, urgencias médicas en México", "React Native, TypeScript, Laravel, MySQL, Mercado Pago", "Conecta pacientes con médicos por teléfono, video, consultorio o a domicilio. Trabajé en todo el stack, incluida la verificación de cada médico contra el registro nacional de la SEP y los pagos. En desarrollo."],
      ["PanamaERP Pro, ERP multiempresa", "Laravel, PHP, MySQL, Blade", "Lo construí completo: más de 15 módulos de ventas, compras, inventario, bancos y contabilidad, con datos aislados por empresa y acceso por roles."],
      ["NAVmi Car, vehículo conectado (NAVSAT, Costa Rica)", "React Native, WebSockets, GPS", "Trabajé en la app móvil: mapa en vivo, historial de viajes, estado del vehículo y alertas. Participé en las publicaciones para iOS y Android."],
      ["Saved Likes, enlaces guardados en carpetas", "React Native, Swift", "Escribí la extensión para el menú Compartir de iOS en Swift y su equivalente en Android. Publicada en App Store y Google Play."],
      ["Ryes, app para pacientes odontológicos (Argentina)", "React Native, Expo, Firebase", "Turnos, pagos, plan de ortodoncia y recordatorios. Más de 1.000 descargas en Google Play."],
      ["¿Qué Pasa? Social Hostel (Filipinas)", "React, Laravel, MySQL", "Diseñé e hice el sitio web del hostal: quepasahostel.vip. El panel de reservas está en desarrollo."],
    ],
    skills: [
      ["IA y automatización", "n8n, OpenAI API, Claude API, agentes de IA, integración de LLM, RAG, LangChain, embeddings, bases de datos vectoriales, MCP, prompt engineering, structured outputs, webhooks"],
      ["Backend", "Laravel, PHP, Node.js, APIs REST, WebSockets, MySQL, MongoDB, Laravel Sanctum, OAuth 2.0, control de acceso por roles"],
      ["Frontend", "React, Next.js, TypeScript, JavaScript, Redux Toolkit, Tailwind CSS, HTML, CSS"],
      ["Móvil", "React Native, Expo (EAS), Firebase, App Store Connect, Google Play Console"],
      ["Servidores y despliegue", "Docker, Linux, Nginx, CI/CD, GitHub Actions, Vercel, AWS, DigitalOcean, Google Cloud Platform"],
      ["Calidad y seguridad", "Jest, pruebas unitarias, depuración, revisión de código (también del generado con IA), prácticas OWASP Top 10"],
      ["Herramientas", "Git, GitHub, Postman, Figma, Shopify, WordPress, Scrum, Kanban"],
    ],
    education: [
      ["Abogado", "Universidad Autónoma del Cauca, Colombia. Tarjeta profesional vigente."],
      ["Técnico en Sistemas", "Colombia"],
      ["Curso de automatización con IA", "Automate Everything: n8n, LLMs, OpenAI API, Claude, Ollama, MCP & RAG (completado)"],
      ["Otros cursos", "Desarrollo web y móvil en Udemy, Microsoft y Coursera"],
    ],
    languages: "Español (nativo), inglés (B2, intermedio alto)",
  },

  en: {
    file: "Alejandro-Ceron-CV-EN.pdf",
    role: "Full-Stack and Mobile Developer, AI Automation",
    availability: "Colombia. Remote, with flexible hours to overlap with US, Latin American and European teams.",
    titles: { summary: "Summary", experience: "Experience", projects: "Projects", skills: "Skills", education: "Education", languages: "Languages" },
    summary:
      "Full-stack developer with almost 4 years of experience building and shipping web and mobile applications, several of them on the App Store and Google Play. I work mostly with React, React Native, TypeScript and Laravel. My current focus is AI automation: connecting language models to APIs and business tools. I designed and launched Mini Ale, a bilingual assistant built with n8n and the OpenAI API. I am also a licensed attorney in Colombia.",
    jobs: [
      {
        role: "Full-Stack and Mobile Developer",
        company: "IT Oeste (Argentina, remote)",
        period: "Feb 2024 – Present",
        points: [
          "Develop mobile apps, websites and internal systems, from requirements through release and post-launch support.",
          "Build REST APIs with Laravel and MySQL and integrate external services: Google sign-in, maps, push notifications and payments.",
          "Manage iOS and Android releases: builds, certificates, store listings and version updates.",
          "Trace production bugs to their root cause and fix them.",
          "Improve performance with pagination, database indexing, caching and image optimization.",
          "Work with product managers on requirements, sprint planning and code reviews (Scrum and Kanban).",
        ],
      },
      {
        role: "Full-Stack Developer",
        company: "Freelance (remote)",
        period: "Feb 2023 – Feb 2024",
        points: [
          "Delivered web and mobile solutions for clients with React, Laravel and MySQL, including REST API integrations.",
          "Handled interface design, from wireframes to deployment on Vercel.",
        ],
      },
      {
        role: "Online Store Administrator",
        company: "Pistilo Eco Fashion Store (remote)",
        period: "Nov 2021 – Jan 2024",
        points: ["Ran the store on Shopify and WordPress: products, orders, payment gateways and shipping."],
      },
    ],
    projects: [
      ["Mini Ale, AI assistant", "OpenAI API, n8n, Node.js, React, Vercel", "Bilingual assistant that answers questions about my work on my portfolio. I prototyped it in n8n with conversation memory, then moved it to a serverless function that protects the API key and limits usage. It only answers with information I gave it."],
      ["TiendaCamion, truck marketplace", "React Native, Expo, React, Laravel, MySQL, Firebase", "Built the app, API, landing page and admin panel from scratch, with messaging, reservations and push notifications. Published on the App Store and Google Play."],
      ["EXIURG, urgent medical care in Mexico", "React Native, TypeScript, Laravel, MySQL, Mercado Pago", "Connects patients with doctors by phone, video, in clinic or at home. Worked across the full stack, including checking each doctor against Mexico's national SEP registry and handling payments. In development."],
      ["PanamaERP Pro, multi-company ERP", "Laravel, PHP, MySQL, Blade", "Built all of it: more than 15 modules for sales, purchasing, inventory, banking and accounting, with isolated company data and role-based access."],
      ["NAVmi Car, connected vehicle app (NAVSAT, Costa Rica)", "React Native, WebSockets, GPS", "Worked on the mobile app: live map, trip history, vehicle status and alerts. Took part in the iOS and Android releases."],
      ["Saved Likes, links saved into folders", "React Native, Swift", "Wrote the iOS Share menu extension in Swift and its Android counterpart. Published on the App Store and Google Play."],
      ["Ryes, dental patient app (Argentina)", "React Native, Expo, Firebase", "Appointments, payments, orthodontic plans and reminders. More than 1,000 downloads on Google Play."],
      ["¿Qué Pasa? Social Hostel (Philippines)", "React, Laravel, MySQL", "Designed and built the hostel's website: quepasahostel.vip. The reservations panel is in development."],
    ],
    skills: [
      ["AI and automation", "n8n, OpenAI API, Claude API, AI agents, LLM integration, RAG, LangChain, embeddings, vector databases, MCP, prompt engineering, structured outputs, webhooks"],
      ["Backend", "Laravel, PHP, Node.js, REST APIs, WebSockets, MySQL, MongoDB, Laravel Sanctum, OAuth 2.0, role-based access control"],
      ["Frontend", "React, Next.js, TypeScript, JavaScript, Redux Toolkit, Tailwind CSS, HTML, CSS"],
      ["Mobile", "React Native, Expo (EAS), Firebase, App Store Connect, Google Play Console"],
      ["Servers and deployment", "Docker, Linux, Nginx, CI/CD, GitHub Actions, Vercel, AWS, DigitalOcean, Google Cloud Platform"],
      ["Quality and security", "Jest, unit testing, debugging, code review (including AI-generated code), OWASP Top 10 practices"],
      ["Tools", "Git, GitHub, Postman, Figma, Shopify, WordPress, Scrum, Kanban"],
    ],
    education: [
      ["Law Degree (Abogado)", "Universidad Autónoma del Cauca, Colombia. Licensed attorney."],
      ["Technical Degree in IT Systems", "Colombia"],
      ["AI automation course", "Automate Everything: n8n, LLMs, OpenAI API, Claude, Ollama, MCP & RAG (completed)"],
      ["Other courses", "Web and mobile development on Udemy, Microsoft and Coursera"],
    ],
    languages: "Spanish (native), English (B2, upper-intermediate)",
  },
};

const css = `
  @page { size: A4; margin: 15mm 17mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font: 9.6pt/1.45 "Schibsted Grotesk", Arial, sans-serif; color: #16190f; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 23pt; line-height: 1.1; letter-spacing: -0.03em; }
  .role { margin: 3pt 0 7pt; font-size: 12pt; font-weight: 600; color: #23401b; }
  .contact { display: flex; flex-wrap: wrap; gap: 0 14pt; }
  .contact a { border-bottom: 0.5pt solid #aab09f; }
  .muted { color: #5a6050; }
  h2 { margin: 15pt 0 6pt; padding-top: 7pt; border-top: 0.75pt solid #d9dcd2; font-size: 13pt; line-height: 1.2; letter-spacing: -0.015em; color: #23401b; break-after: avoid; }
  h3 { font-size: 10pt; font-weight: 700; }
  .job, .project { break-inside: avoid; }
  .job + .job { margin-top: 9pt; }
  .project + .project { margin-top: 7pt; }
  .head { display: flex; justify-content: space-between; gap: 12pt; }
  .head span { flex: none; }
  ul { margin-top: 3pt; padding-left: 12pt; }
  li { margin-top: 1.5pt; }
  .line { margin-top: 3pt; break-inside: avoid; }
`;

const esc = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const lines = (rows) => rows.map(([label, text]) => `<p class="line"><b>${esc(label)}:</b> ${esc(text)}</p>`).join("");

const page = (lang, cv) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<title>Alejandro Cerón Bacares, CV</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;600;700&display=block">
<style>${css}</style></head><body>
<h1>Alejandro Cerón Bacares</h1>
<p class="role">${esc(cv.role)}</p>
<p class="contact">${contact.map(([text, href]) => `<a href="${href}">${text}</a>`).join(" ")}</p>
<p class="muted">${esc(cv.availability)}</p>
<h2>${cv.titles.summary}</h2><p>${esc(cv.summary)}</p>
<h2>${cv.titles.experience}</h2>${cv.jobs
  .map((job) => `<div class="job"><div class="head"><h3>${esc(job.role)}, ${esc(job.company)}</h3> <span class="muted">${job.period}</span></div><ul>${job.points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul></div>`)
  .join("")}
<h2>${cv.titles.skills}</h2>${lines(cv.skills)}
<h2>${cv.titles.projects}</h2>${cv.projects
  .map(([name, stack, text]) => `<div class="project"><h3>${esc(name)}</h3><p class="muted">${esc(stack)}</p><p>${esc(text).replace("quepasahostel.vip", '<a href="https://quepasahostel.vip/">$&</a>')}</p></div>`)
  .join("")}
<h2>${cv.titles.education}</h2>${lines(cv.education)}
<h2>${cv.titles.languages}</h2><p>${esc(cv.languages)}</p>
</body></html>`;

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((path) => path && existsSync(path));
if (!browser) throw new Error("No encontré Chrome ni Edge. Indica la ruta en CHROME_PATH.");

const temp = mkdtempSync(join(tmpdir(), "cv-"));
try {
  for (const [lang, cv] of Object.entries(cvs)) {
    const html = join(temp, `${lang}.html`);
    const pdf = resolve("public/cv", cv.file);
    const start = Date.now();
    writeFileSync(html, page(lang, cv));
    execFileSync(browser, ["--headless=new", "--disable-gpu", `--user-data-dir=${join(temp, "profile")}`, "--no-pdf-header-footer", "--virtual-time-budget=10000", `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { stdio: "ignore", timeout: 60000 });
    if (statSync(pdf).mtimeMs < start - 1000) throw new Error(`No se generó ${cv.file}`);
    console.log(`Listo: public/cv/${cv.file}`);
  }
} finally {
  rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
