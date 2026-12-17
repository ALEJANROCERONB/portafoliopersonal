// Textos del portafolio en inglés y español.
// Para cambiar un texto, edítalo aquí en ambos idiomas.

export const translations = {
  en: {
    nav: { home: "H O M E", work: "W O R K", contact: "C O N T A C T", openMenu: "Open menu" },
    lang: { switchTo: "ES", label: "Ver en español" },

    hero: {
      badge: "Available for new projects",
      roles: ["Full-Stack Developer", "Angular & React Developer", "Java & Spring Boot Developer", "Mobile Developer"],
      roleLabel: "Full-Stack & Mobile Developer",
      desc1: "I build web platforms, mobile apps, and backend systems",
      desc2: "that solve real problems — from Colombia to the world.",
      ctaWork: "View my work",
      ctaContact: "Get in touch",
      ctaCv: "Download CV ↓",
    },

    about: {
      eyebrow: "About Me",
      heading1: "Turning ideas into",
      heading2: "real products",
      body1:
        "I'm a passionate full-stack developer specializing in Angular, React, TypeScript on the frontend and Java, Spring Boot and microservices on the backend. My journey started from a genuine curiosity about how things are built on the web — and that curiosity turned into a career shipping real products that people use every day.",
      body2:
        "From specialized marketplaces and healthcare platforms in Latin America to a hospitality platform in the Philippines and mobile utility apps, I thrive at the intersection of clean architecture and great user experience. I care deeply about performance, scalability, and writing code that future-me will still understand. My background in law adds something extra: analytical thinking and clear, structured communication — with clients and with teams.",
      stats: {
        years: "Years of Experience",
        projects: "Projects Shipped",
        countries: "Countries Served",
        mobile: "Mobile Platforms",
      },
      highlights: [
        "Full-stack web & mobile development",
        "Bilingual — English & Spanish",
        "Angular, React, TypeScript, Java & Spring Boot",
        "Open to remote opportunities worldwide",
      ],
    },

    video: { eyebrow: "Introduction", heading1: "Get to know", heading2: "me", play: "Play video presentation" },

    services: {
      eyebrow: "What I Do",
      heading: "Services",
      sub: "End-to-end development across web, mobile, and backend — everything your product needs to go from idea to launch.",
      items: [
        {
          title: "Web Development",
          desc: "Modern, responsive web apps from landing pages to complex admin dashboards. I build frontends with Angular and React and back them with solid APIs — clean code, great performance, and built to scale.",
        },
        {
          title: "Mobile Apps",
          desc: "Cross-platform mobile apps that feel native. From Expo projects to Bare React Native with custom Swift and Kotlin modules — I build mobile experiences that users actually enjoy.",
        },
        {
          title: "API & Backend",
          desc: "Robust REST APIs and microservices with Java & Spring Boot, Laravel, and Node.js — clean data modeling, role-based auth, and real-time capabilities. I design backends that handle traffic spikes, complex business logic, and third-party integrations.",
        },
        {
          title: "Database Design",
          desc: "Scalable schemas, optimized queries, and clean migrations. Whether relational or NoSQL, I focus on data integrity, indexing, and query performance that holds up at any scale.",
        },
        {
          title: "UI / UX Design",
          desc: "From wireframes to polished interfaces — I design experiences that are both beautiful and functional. User research, prototyping, and usability testing are part of my process.",
        },
        {
          title: "Deployment & DevOps",
          desc: "I take projects all the way to production: CI/CD pipelines, cloud deployments, environment configuration, and monitoring. No handoffs — I ship and maintain.",
        },
      ],
    },

    experience: {
      eyebrow: "Experience",
      heading: "The road so far",
      sub: "Where I've worked, what I've built, and how I got here.",
      present: "Present",
      jobs: [
        {
          role: "Full-Stack Developer",
          company: "IT Oeste · Argentina (Remote)",
          period: "Jan 2024 — Present",
          current: true,
          points: [
            "Built cross-platform mobile apps (iOS & Android) with React Native and Expo for clients in Argentina, Mexico and Latin America.",
            "Designed scalable REST APIs with Laravel and MySQL: complex business logic, multi-tenant data and auth flows (JWT, Sanctum).",
            "Led TiendaCamion end to end — a logistics marketplace with mobile app, REST backend and web platform.",
            "Built EXIURG, a telemedicine platform with credential verification against Mexico's national SEP registry.",
            "Real-time features: in-app chat, push notifications, GPS tracking and WebSockets; production deploys on Linux VPS with Nginx and SSL.",
          ],
        },
        {
          role: "Freelance Developer",
          company: "Independent · Colombia",
          period: "2020 — 2023",
          points: [
            "Delivered mobile apps with Flutter and React Native for small and medium businesses.",
            "Built landing pages, e-commerce prototypes and custom CMS solutions with PHP, MySQL and JavaScript.",
            "Owned the full lifecycle: requirements, design, development, deployment and client training.",
          ],
        },
      ],
    },

    match: {
      eyebrow: "AI Job Match",
      heading1: "Does my profile",
      heading2: "fit your role?",
      sub: "Paste a job description and an AI model compares it with my experience, skills and projects — requirement by requirement.",
      privacy: "Runs 100% in your browser: the text never leaves your device.",
      placeholder: "Paste the job description here (in English or Spanish)…",
      analyze: "Analyze with AI ✨",
      example: "Try an example",
      clear: "Clear",
      again: "Analyze another role",
      minChars: "Paste a little more text (at least 80 characters).",
      stages: {
        download: "Downloading the AI model (23 MB, only the first time)…",
        profile: "Learning about my profile…",
        analyze: "Reading the job description…",
      },
      verdicts: {
        strong: "Strong match",
        good: "Good match",
        partial: "Partial match",
        low: "Not my main profile",
      },
      verdictText: {
        strong: "My experience covers most of what this role needs.",
        good: "I cover the core of the role; a few points are worth talking about.",
        partial: "I cover part of the role — here's exactly what and what not.",
        low: "This role leans on technologies I don't use day to day. Still happy to talk!",
      },
      stackHave: "Stack I work with",
      stackBasic: "Basic knowledge",
      stackMissing: "Not in my profile",
      requirements: "Requirement by requirement",
      covered: "Covered",
      partialLabel: "Partial",
      gap: "Not in profile",
      nice: "nice to have",
      years: "Experience asked: {n}+ years — I have 3+ years in companies and have been building software since 2020.",
      english: "English required — I have an advanced level (C1).",
      ctaTitle: "Want to talk about this role?",
      whatsapp: "WhatsApp",
      email: "Email",
      waMessage: "Hi Alejandro! I ran your AI Job Match ({score}%) and I'd like to talk about a role.",
      disclaimer: "Automatic analysis — it can make mistakes. Model: all-MiniLM-L6-v2 (sentence embeddings) + a tech dictionary.",
      error: "The AI model couldn't load. Check your connection and try again.",
      launcher: "AI Job Match",
      example1: `Full Stack Developer (Java + Angular)
Requirements:
- 3+ years of experience with Java and Spring Boot
- Experience designing microservices and RESTful APIs
- Strong knowledge of Angular and TypeScript
- Experience with relational databases (PostgreSQL or MySQL)
- Familiarity with Docker and CI/CD pipelines
- Good communication skills and ability to work in a remote team
- English level B2 or higher
Nice to have: Kubernetes, AWS, Kafka`,
    },

    skills: {
      eyebrow: "My Stack",
      heading: "Skills & Technologies",
      sub: "The tools I reach for to build fast, scalable, and maintainable products.",
      groups: { frontend: "Frontend", mobile: "Mobile", backend: "Backend & DB", tools: "Tools" },
    },

    work: {
      eyebrow: "Portfolio",
      heading: "My Work",
      sub: "A selection of web, mobile, and full-stack projects — from commercial platforms to open-source experiments. Click any card to see the full story.",
      filters: { all: "All", web: "Web", mobile: "Mobile", fullstack: "Backend / Full-Stack" },
      viewDetails: "View details →",
      visit: "Visit Project ↗",
      github: "View on GitHub",
      close: "Close",
      prev: "Previous",
      next: "Next",
      screenshot: "Screenshot",
    },

    contact: {
      eyebrow: "Get in Touch",
      heading: "Let's Build Something",
      sub: "Have a project in mind, an idea to explore, or just want to say hi? Pick the channel that works best for you — I'm always open to talking.",
      cv: "📄 View / Download my CV",
      email: { label: "Email", desc: "Drop me a message any time — I reply within 24 hours." },
      whatsapp: { label: "WhatsApp", value: "Chat directly with me", desc: "Prefer a quick chat? Let's talk on WhatsApp." },
      linkedin: { label: "LinkedIn", desc: "Connect with me professionally and see my full CV." },
      github: { label: "GitHub", desc: "Browse my open-source projects and contributions." },
    },

    footer: { role: "Full-Stack & Mobile Developer · Colombia 🇨🇴", built: "Built with React" },

    trail: {
      about: "Hi! Nice to meet you 👋",
      video: "Press play, it's short 🎬",
      services: "Here's what I can do for you",
      experience: "My journey so far 🧭",
      skills: "My everyday toolbox 🛠",
      work: "Things I've built 🚀",
      contact: "Let's talk! ✉️",
      match: "Paste a job, I'll check the fit 🤖",
    },
  },

  es: {
    nav: { home: "I N I C I O", work: "P R O Y E C T O S", contact: "C O N T A C T O", openMenu: "Abrir menú" },
    lang: { switchTo: "EN", label: "View in English" },

    hero: {
      badge: "Disponible para nuevos proyectos",
      roles: ["Desarrollador Full-Stack", "Desarrollador Angular & React", "Desarrollador Java & Spring Boot", "Desarrollador Mobile"],
      roleLabel: "Desarrollador Full-Stack & Mobile",
      desc1: "Construyo plataformas web, apps móviles y sistemas backend",
      desc2: "que resuelven problemas reales — desde Colombia para el mundo.",
      ctaWork: "Ver mis proyectos",
      ctaContact: "Contáctame",
      ctaCv: "Descargar CV ↓",
    },

    about: {
      eyebrow: "Sobre mí",
      heading1: "Convierto ideas en",
      heading2: "productos reales",
      body1:
        "Soy un desarrollador full-stack apasionado, especializado en Angular, React y TypeScript en el frontend, y en Java, Spring Boot y microservicios en el backend. Todo empezó con una curiosidad genuina por saber cómo se construye la web, y esa curiosidad se convirtió en una carrera lanzando productos reales que la gente usa todos los días.",
      body2:
        "Desde marketplaces especializados y plataformas de salud en Latinoamérica hasta una plataforma hotelera en Filipinas y apps móviles utilitarias, disfruto trabajar donde se unen una arquitectura limpia y una gran experiencia de usuario. Me importan el rendimiento, la escalabilidad y escribir código que mi yo del futuro siga entendiendo. Mi formación en derecho me suma algo más: pensamiento analítico y una comunicación clara y estructurada, tanto con clientes como con equipos.",
      stats: {
        years: "Años de experiencia",
        projects: "Proyectos entregados",
        countries: "Países atendidos",
        mobile: "Plataformas móviles",
      },
      highlights: [
        "Desarrollo full-stack web y móvil",
        "Bilingüe — inglés y español",
        "Angular, React, TypeScript, Java y Spring Boot",
        "Abierto a oportunidades remotas en todo el mundo",
      ],
    },

    video: { eyebrow: "Presentación", heading1: "Conóceme", heading2: "un poco más", play: "Reproducir video de presentación" },

    services: {
      eyebrow: "Lo que hago",
      heading: "Servicios",
      sub: "Desarrollo de punta a punta en web, móvil y backend — todo lo que tu producto necesita para pasar de la idea al lanzamiento.",
      items: [
        {
          title: "Desarrollo Web",
          desc: "Aplicaciones web modernas y responsivas, desde landing pages hasta paneles administrativos complejos. Construyo frontends con Angular y React respaldados por APIs sólidas — código limpio, gran rendimiento y listo para escalar.",
        },
        {
          title: "Apps Móviles",
          desc: "Apps multiplataforma que se sienten nativas. Desde proyectos con Expo hasta React Native Bare con módulos propios en Swift y Kotlin — creo experiencias móviles que la gente disfruta usar.",
        },
        {
          title: "APIs y Backend",
          desc: "APIs REST y microservicios robustos con Java y Spring Boot, Laravel y Node.js — modelado de datos limpio, autenticación por roles y funciones en tiempo real. Diseño backends que soportan picos de tráfico, lógica de negocio compleja e integraciones con terceros.",
        },
        {
          title: "Diseño de Bases de Datos",
          desc: "Esquemas escalables, consultas optimizadas y migraciones limpias. Relacional o NoSQL, me enfoco en la integridad de los datos, los índices y un rendimiento que se mantiene a cualquier escala.",
        },
        {
          title: "Diseño UI / UX",
          desc: "De wireframes a interfaces pulidas — diseño experiencias bonitas y funcionales. La investigación de usuarios, los prototipos y las pruebas de usabilidad son parte de mi proceso.",
        },
        {
          title: "Despliegue y DevOps",
          desc: "Llevo los proyectos hasta producción: pipelines de CI/CD, despliegues en la nube, configuración de entornos y monitoreo. Sin intermediarios — lanzo y mantengo.",
        },
      ],
    },

    experience: {
      eyebrow: "Experiencia",
      heading: "Mi recorrido",
      sub: "Dónde he trabajado, qué he construido y cómo llegué hasta aquí.",
      present: "Actualidad",
      jobs: [
        {
          role: "Desarrollador Full-Stack",
          company: "IT Oeste · Argentina (Remoto)",
          period: "Ene 2024 — Actualidad",
          current: true,
          points: [
            "Desarrollé apps móviles multiplataforma (iOS y Android) con React Native y Expo para clientes de Argentina, México y Latinoamérica.",
            "Diseñé APIs REST escalables con Laravel y MySQL: lógica de negocio compleja, datos multi-tenant y flujos de autenticación (JWT, Sanctum).",
            "Lideré TiendaCamion de punta a punta — un marketplace de logística con app móvil, backend REST y plataforma web.",
            "Construí EXIURG, una plataforma de telemedicina con verificación de credenciales contra el registro nacional SEP de México.",
            "Funciones en tiempo real: chat, notificaciones push, rastreo GPS y WebSockets; despliegues en producción sobre VPS Linux con Nginx y SSL.",
          ],
        },
        {
          role: "Desarrollador Freelance",
          company: "Independiente · Colombia",
          period: "2020 — 2023",
          points: [
            "Entregué apps móviles con Flutter y React Native para pequeñas y medianas empresas.",
            "Construí landing pages, prototipos de e-commerce y CMS a medida con PHP, MySQL y JavaScript.",
            "Me encargué del ciclo completo: requisitos, diseño, desarrollo, despliegue y capacitación al cliente.",
          ],
        },
      ],
    },

    match: {
      eyebrow: "Análisis con IA",
      heading1: "¿Encajo en",
      heading2: "tu vacante?",
      sub: "Pega la descripción del puesto y un modelo de IA la compara con mi experiencia, habilidades y proyectos — requisito por requisito.",
      privacy: "Funciona 100% en tu navegador: el texto nunca sale de tu dispositivo.",
      placeholder: "Pega aquí la descripción de la vacante (en español o inglés)…",
      analyze: "Analizar con IA ✨",
      example: "Probar con un ejemplo",
      clear: "Borrar",
      again: "Analizar otra vacante",
      minChars: "Pega un poco más de texto (mínimo 80 caracteres).",
      stages: {
        download: "Descargando el modelo de IA (23 MB, solo la primera vez)…",
        profile: "Aprendiendo sobre mi perfil…",
        analyze: "Leyendo la vacante…",
      },
      verdicts: {
        strong: "Encaje fuerte",
        good: "Buen encaje",
        partial: "Encaje parcial",
        low: "No es mi perfil principal",
      },
      verdictText: {
        strong: "Mi experiencia cubre la mayor parte de lo que pide el puesto.",
        good: "Cubro lo esencial del puesto; hay algunos puntos que vale la pena conversar.",
        partial: "Cubro una parte del puesto — aquí ves exactamente qué sí y qué no.",
        low: "Este puesto se apoya en tecnologías que no uso a diario. ¡Igual me encantaría conversar!",
      },
      stackHave: "Stack que manejo",
      stackBasic: "Conocimiento básico",
      stackMissing: "No está en mi perfil",
      requirements: "Requisito por requisito",
      covered: "Cubierto",
      partialLabel: "Parcial",
      gap: "No está en el perfil",
      nice: "deseable",
      years: "Experiencia pedida: {n}+ años — tengo 3+ años en empresas y construyo software desde 2020.",
      english: "Piden inglés — tengo nivel avanzado (C1).",
      ctaTitle: "¿Hablamos de este puesto?",
      whatsapp: "WhatsApp",
      email: "Correo",
      waMessage: "¡Hola Alejandro! Usé tu análisis con IA ({score}%) y me gustaría hablar de una vacante.",
      disclaimer: "Análisis automático — puede equivocarse. Modelo: all-MiniLM-L6-v2 (embeddings de frases) + un diccionario técnico.",
      error: "No se pudo cargar el modelo de IA. Revisa tu conexión e inténtalo de nuevo.",
      launcher: "¿Encajo en tu vacante?",
      example1: `Desarrollador Mobile Semi Senior
Responsabilidades:
• Desarrollar y mantener aplicaciones móviles para iOS y Android con React Native.
• Integrar APIs REST y servicios de terceros como pasarelas de pago.
• Implementar notificaciones push y funcionalidades en tiempo real.
• Publicar las apps en App Store y Google Play.
• Trabajar en equipo con diseñadores y backend.
Requisitos: 2 años de experiencia, conocimientos de Firebase y Git.
Deseable: Kotlin o Swift.`,
    },

    skills: {
      eyebrow: "Mi stack",
      heading: "Habilidades y Tecnologías",
      sub: "Las herramientas que uso para construir productos rápidos, escalables y mantenibles.",
      groups: { frontend: "Frontend", mobile: "Móvil", backend: "Backend y BD", tools: "Herramientas" },
    },

    work: {
      eyebrow: "Portafolio",
      heading: "Mis Proyectos",
      sub: "Una selección de proyectos web, móviles y full-stack — desde plataformas comerciales hasta experimentos open source. Haz clic en cualquier tarjeta para ver la historia completa.",
      filters: { all: "Todos", web: "Web", mobile: "Móvil", fullstack: "Backend / Full-Stack" },
      viewDetails: "Ver detalles →",
      visit: "Visitar proyecto ↗",
      github: "Ver en GitHub",
      close: "Cerrar",
      prev: "Anterior",
      next: "Siguiente",
      screenshot: "Captura",
    },

    contact: {
      eyebrow: "Contacto",
      heading: "Construyamos algo juntos",
      sub: "¿Tienes un proyecto en mente, una idea por explorar o solo quieres saludar? Elige el canal que prefieras — siempre estoy abierto a conversar.",
      cv: "📄 Ver / Descargar mi CV",
      email: { label: "Correo", desc: "Escríbeme cuando quieras — respondo en menos de 24 horas." },
      whatsapp: { label: "WhatsApp", value: "Escríbeme directamente", desc: "¿Prefieres algo rápido? Hablemos por WhatsApp." },
      linkedin: { label: "LinkedIn", desc: "Conectemos profesionalmente y mira mi CV completo." },
      github: { label: "GitHub", desc: "Explora mis proyectos open source y contribuciones." },
    },

    footer: { role: "Desarrollador Full-Stack & Mobile · Colombia 🇨🇴", built: "Hecho con React" },

    trail: {
      about: "¡Hola! Mucho gusto 👋",
      video: "Dale play, es cortito 🎬",
      services: "Esto es lo que puedo hacer por ti",
      experience: "Mi recorrido hasta hoy 🧭",
      skills: "Mi caja de herramientas 🛠",
      work: "Cosas que he construido 🚀",
      contact: "¡Hablemos! ✉️",
      match: "Pega una vacante y lo reviso 🤖",
    },
  },
};
