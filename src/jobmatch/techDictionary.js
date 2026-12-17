// Diccionario técnico del analizador de vacantes.
//
// - level "strong": lo dominas (está en Skills / CV con experiencia real)
// - level "basic":  lo conoces poco (cuenta como coincidencia parcial)
// - level "none":   no está en tu perfil → se muestra como "no aparece en el perfil"
//
// `evidence` son ids de proyectos (src/data/projects.js) o "job:itoeste" / "job:freelance".
// Si aprendes algo nuevo, cambia su level aquí (y agrégalo en MySkills).

export const TECH = [
  // ── Frontend ──
  { id: "angular", label: "Angular", aliases: ["angular", "angularjs", "angular js"], level: "none" },
  { id: "react", label: "React", aliases: ["react", "reactjs", "react js", "react.js"], level: "strong", evidence: ["quepasa", "expense-tracker", "nutricionista"] },
  { id: "typescript", label: "TypeScript", aliases: ["typescript", "ts"], level: "strong" },
  { id: "javascript", label: "JavaScript", aliases: ["javascript", "js", "es6", "ecmascript", "vanilla js"], level: "strong", evidence: ["panama-erp", "devtools-hub"] },
  { id: "html", label: "HTML", aliases: ["html", "html5"], level: "strong" },
  { id: "css", label: "CSS", aliases: ["css", "css3", "sass", "scss", "responsive design", "diseño responsivo", "responsive"], level: "strong", evidence: ["nutricionista"] },
  { id: "tailwind", label: "Tailwind CSS", aliases: ["tailwind", "tailwindcss", "tailwind css"], level: "strong" },
  { id: "nextjs", label: "Next.js", aliases: ["next.js", "nextjs", "next js"], level: "strong" },
  { id: "redux", label: "Redux", aliases: ["redux", "redux toolkit", "rtk"], level: "strong" },
  { id: "vite", label: "Vite", aliases: ["vite"], level: "strong", evidence: ["expense-tracker", "pomodoro-pro"] },
  { id: "bootstrap", label: "Bootstrap", aliases: ["bootstrap"], level: "basic" },
  { id: "vue", label: "Vue", aliases: ["vue", "vue.js", "vuejs", "vue 3", "nuxt", "nuxt.js"], level: "basic", evidence: ["cv-match"] },
  { id: "svelte", label: "Svelte", aliases: ["svelte", "sveltekit"], level: "none" },

  // ── Mobile ──
  { id: "reactnative", label: "React Native", aliases: ["react native", "react-native"], level: "strong", evidence: ["tiendacamion", "exiurg", "navmi-car", "saved-likes"] },
  { id: "expo", label: "Expo", aliases: ["expo"], level: "strong", evidence: ["ryes"] },
  { id: "ios", label: "iOS", aliases: ["ios", "app store"], level: "strong", evidence: ["saved-likes", "ryes"] },
  { id: "android", label: "Android", aliases: ["android", "google play", "play store"], level: "strong", evidence: ["saved-likes", "ryes"] },
  { id: "flutter", label: "Flutter", aliases: ["flutter", "dart"], level: "basic", evidence: ["job:freelance"] },
  { id: "swift", label: "Swift", aliases: ["swift", "swiftui"], level: "basic", evidence: ["saved-likes"] },
  { id: "kotlin", label: "Kotlin", aliases: ["kotlin"], level: "none" },
  { id: "push", label: "Push notifications", labelEs: "Notificaciones push", aliases: ["push notifications", "notificaciones push", "fcm", "apns"], level: "strong", evidence: ["exiurg", "ryes"] },

  // ── Backend ──
  { id: "java", label: "Java", aliases: ["java"], level: "none" },
  { id: "spring", label: "Spring Boot", aliases: ["spring boot", "springboot", "spring", "spring framework", "spring cloud"], level: "none" },
  { id: "microservices", label: "Microservices", labelEs: "Microservicios", aliases: ["microservices", "microservice", "microservicios", "microservicio", "micro servicios"], level: "none" },
  { id: "laravel", label: "Laravel", aliases: ["laravel", "eloquent", "blade"], level: "strong", evidence: ["tiendacamion", "exiurg", "panama-erp", "quepasa"] },
  { id: "php", label: "PHP", aliases: ["php"], level: "strong", evidence: ["panama-erp", "tiendacamion"] },
  { id: "node", label: "Node.js", aliases: ["node", "node.js", "nodejs"], level: "strong" },
  { id: "express", label: "Express", aliases: ["express.js", "expressjs", "express js"], level: "strong" },
  { id: "rest", label: "REST APIs", aliases: ["restful", "rest api", "rest apis", "api rest", "apis rest", "apis", "api"], level: "strong", evidence: ["tiendacamion", "exiurg"] },
  { id: "graphql", label: "GraphQL", aliases: ["graphql"], level: "basic" },
  { id: "websockets", label: "WebSockets", aliases: ["websocket", "websockets", "socket.io", "tiempo real", "real-time", "real time"], level: "strong", evidence: ["navmi-car", "tiendacamion", "job:itoeste"] },
  { id: "auth", label: "Auth (JWT / OAuth)", labelEs: "Autenticación (JWT / OAuth)", aliases: ["google sign-in", "google login", "social login", "inicio de sesion con google", "jwt", "oauth", "oauth2", "sanctum", "passport", "autenticación", "authentication"], level: "strong", evidence: ["saved-likes", "job:itoeste", "panama-erp"] },
  { id: "python", label: "Python", aliases: ["python"], level: "basic" },
  { id: "dotnet", label: ".NET / C#", aliases: [".net", "dotnet", "c#", "asp.net"], level: "none" },
  { id: "go", label: "Go", aliases: ["golang"], level: "none" },
  { id: "ruby", label: "Ruby on Rails", aliases: ["ruby", "rails", "ruby on rails"], level: "none" },
  { id: "django", label: "Django", aliases: ["django", "flask", "fastapi"], level: "none" },
  { id: "hibernate", label: "Hibernate / JPA", aliases: ["hibernate", "jpa"], level: "none" },
  { id: "kafka", label: "Kafka / RabbitMQ", aliases: ["kafka", "rabbitmq", "message broker", "mensajería asíncrona"], level: "none" },

  // ── Bases de datos ──
  { id: "mysql", label: "MySQL", aliases: ["mysql", "mariadb"], level: "strong", evidence: ["tiendacamion", "exiurg", "panama-erp", "quepasa"] },
  { id: "postgres", label: "PostgreSQL", aliases: ["postgresql", "postgres"], level: "strong" },
  { id: "sql", label: "SQL", aliases: ["sql", "bases de datos relacionales", "relational databases", "base de datos relacional"], level: "strong", evidence: ["panama-erp"] },
  { id: "mongodb", label: "MongoDB", aliases: ["mongodb", "mongo", "nosql"], level: "strong" },
  { id: "firebase", label: "Firebase", aliases: ["firebase", "firestore"], level: "strong", evidence: ["exiurg", "ryes"] },
  { id: "redis", label: "Redis", aliases: ["redis"], level: "basic" },
  { id: "oracle", label: "Oracle / SQL Server", aliases: ["oracle", "sql server", "mssql", "pl/sql"], level: "none" },
  { id: "elastic", label: "Elasticsearch", aliases: ["elasticsearch", "elastic search"], level: "none" },

  // ── DevOps / Cloud / Herramientas ──
  { id: "git", label: "Git", aliases: ["git", "github", "gitlab", "bitbucket", "control de versiones", "version control"], level: "strong" },
  { id: "docker", label: "Docker", aliases: ["docker", "contenedores", "containers"], level: "strong" },
  { id: "kubernetes", label: "Kubernetes", aliases: ["kubernetes", "k8s"], level: "none" },
  { id: "cicd", label: "CI/CD", aliases: ["ci/cd", "ci cd", "github actions", "pipelines", "integración continua", "continuous integration"], level: "strong" },
  { id: "linux", label: "Linux / Nginx", aliases: ["linux", "nginx", "vps", "ubuntu"], level: "strong", evidence: ["job:itoeste"] },
  { id: "aws", label: "AWS", aliases: ["aws", "amazon web services", "ec2", "s3", "lambda"], level: "strong" },
  { id: "digitalocean", label: "DigitalOcean", aliases: ["digitalocean", "digital ocean"], level: "strong" },
  { id: "vercel", label: "Vercel", aliases: ["vercel", "netlify"], level: "strong", evidence: ["nutricionista", "expense-tracker"] },
  { id: "azure", label: "Azure", aliases: ["azure"], level: "none" },
  { id: "gcp", label: "Google Cloud", aliases: ["gcp", "google cloud"], level: "basic" },
  { id: "terraform", label: "Terraform", aliases: ["terraform", "infrastructure as code"], level: "none" },
  { id: "agile", label: "Agile (Scrum / Kanban)", labelEs: "Metodologías ágiles (Scrum / Kanban)", aliases: ["agile", "scrum", "kanban", "metodologias agiles", "metodologia agil", "sprint planning", "sprints"], level: "strong", evidence: ["job:itoeste"] },
  { id: "security", label: "Security (OWASP)", labelEs: "Seguridad (OWASP)", aliases: ["owasp", "secure coding", "seguridad informatica", "web security"], level: "strong" },
  { id: "figma", label: "Figma", aliases: ["figma"], level: "strong" },
  { id: "postman", label: "Postman", aliases: ["postman"], level: "strong" },
  { id: "testing", label: "Automated testing", labelEs: "Pruebas automatizadas", aliases: ["jest", "junit", "cypress", "playwright", "unit testing", "pruebas unitarias", "tdd", "testing"], level: "basic" },
  // ── Otras áreas (no están en tu perfil) ──
  { id: "ml", label: "Machine Learning", aliases: ["machine learning", "deep learning", "tensorflow", "pytorch", "scikit-learn", "aprendizaje automatico", "llm", "nlp"], level: "none" },
  { id: "data", label: "Data engineering", labelEs: "Ingeniería de datos", aliases: ["pandas", "numpy", "spark", "hadoop", "airflow", "data science", "ciencia de datos", "etl", "data warehouse"], level: "none" },
  { id: "bi", label: "BI (Power BI / Tableau)", aliases: ["power bi", "tableau", "looker"], level: "none" },
  { id: "erpsaas", label: "SAP / Salesforce", aliases: ["sap", "salesforce", "abap"], level: "none" },
  { id: "cpp", label: "C / C++ / Rust", aliases: ["c++", "rust", "embedded", "embebidos"], level: "none" },
  { id: "games", label: "Unity / Unreal", aliases: ["unity", "unreal", "game engine"], level: "none" },
  { id: "wordpress", label: "WordPress / Shopify", aliases: ["wordpress", "woocommerce", "shopify"], level: "strong", evidence: ["job:pistilo"] },

  { id: "maps", label: "Google Maps / GPS", labelEs: "Google Maps / GPS", aliases: ["google maps", "gps", "geolocalización", "geolocation"], level: "strong", evidence: ["navmi-car", "tiendacamion", "panama-erp"] },
  { id: "payments", label: "Payment gateways", labelEs: "Pasarelas de pago", aliases: ["stripe", "mercadopago", "mercado pago", "pasarela de pago", "pasarelas de pago", "payment gateway", "payment gateways", "pagos en linea"], level: "strong", evidence: ["job:itoeste"] },
];

// Ids de los proyectos/trabajos citados como evidencia → nombre corto
export const EVIDENCE_LABELS = {
  "job:itoeste": "IT Oeste",
  "job:freelance": "Freelance",
};
