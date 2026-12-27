// Textos del portafolio en inglés y español.
// Para cambiar un texto, edítalo aquí en ambos idiomas.

export const translations = {
  en: {
    nav: { home: "H O M E", work: "W O R K", contact: "C O N T A C T", openMenu: "Open menu", closeMenu: "Close menu", mainLabel: "Main navigation", mobileLabel: "Mobile navigation" },
    lang: { switchTo: "ES", label: "Ver en español" },

    hero: {
      badge: "Available for new projects",
      roles: ["Full-Stack Developer", "AI Automation Developer", "n8n Workflow Builder", "React & Laravel Developer"],
      roleLabel: "Full-Stack Development & AI Automation",
      desc1: "I build web platforms and AI-powered automations with n8n",
      desc2: "to connect tools, simplify workflows, and solve real problems.",
      ctaWork: "View my work",
      ctaContact: "Get in touch",
      ctaCv: "Download CV ↓",
      cvFile: "/cv/Alejandro-Ceron-CV-EN.pdf",
    },

    about: {
      eyebrow: "About Me",
      heading1: "Turning ideas into",
      heading2: "real products",
      body1:
        "I'm a full-stack developer specializing in React, React Native, TypeScript, Laravel, PHP and MySQL. I also design AI-powered automations and n8n workflows that connect tools, reduce repetitive work and help teams move faster.",
      body2:
        "From marketplaces and healthcare platforms to mobile apps, I bring software development and automation together to solve real business needs. I care about clean architecture, useful AI integrations and clear communication — with clients and teams.",
      stats: {
        years: "Years of Experience",
        projects: "Projects Shipped",
        countries: "Countries Served",
        mobile: "Mobile Platforms",
      },
      highlights: [
        "Full-stack web & mobile development",
        "Bilingual — English & Spanish",
        "AI workflows with n8n and API integrations",
        "Open to remote opportunities worldwide",
      ],
    },

    video: { eyebrow: "Introduction", heading1: "Get to know", heading2: "me", play: "Play video presentation" },

    services: {
      eyebrow: "What I Do",
      heading: "Services",
      sub: "AI automations, web and mobile development — practical solutions that connect your tools and help your business grow.",
      items: [
        {
          title: "AI & Workflow Automation",
          desc: "I build n8n workflows that connect your apps, automate repetitive tasks and bring AI into your processes — from smart assistants to reliable API integrations.",
        },
        {
          title: "Web Development",
          desc: "Modern, responsive web apps from landing pages to complex admin dashboards. I build frontends with React and Next.js and back them with solid APIs — clean code, great performance, and built to scale.",
        },
        {
          title: "Mobile Apps",
          desc: "Cross-platform mobile apps that feel native. From Expo projects to Bare React Native with custom Swift and Kotlin modules — I build mobile experiences that users actually enjoy.",
        },
        {
          title: "API & Backend",
          desc: "Robust REST APIs with Laravel, PHP and Node.js — clean data modeling, role-based auth, and real-time capabilities. I design backends that handle traffic spikes, complex business logic, and third-party integrations.",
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
          role: "Full-Stack & Mobile Developer",
          company: "IT Oeste · Argentina (Remote)",
          period: "Feb 2024 — Present",
          current: true,
          points: [
            "Tienda Camión: built a React Native (Expo) app, a React landing page and a Laravel + MySQL REST backend from scratch to production, published on the App Store and Google Play.",
            "Redux Toolkit state, Firebase push notifications, in-app messaging and a back office where the client updates content without developer support; faster screens with pagination, DB indexes, caching and React.memo.",
            "Navsat: real-time fleet tracking in React Native with live GPS, maps, REST APIs and WebSockets for vehicle status and alerts.",
            "PanamaERP Pro: multi-company ERP in Laravel 10, MySQL and Blade — 15+ modules, isolated data per company and role-based access, over 280+ commits.",
            "EXIURG: full stack for a medical urgencies platform in Mexico — Laravel API, MySQL, React Native + TypeScript app and doctor verification against the SEP national registry.",
            "App Store and Google Play releases with Expo EAS, root-cause debugging in production, and sprint planning with the product manager in Scrum and Kanban.",
          ],
        },
        {
          role: "Full-Stack Developer",
          company: "Freelance (Remote)",
          period: "Feb 2023 — Feb 2024",
          points: [
            "Delivered web and mobile solutions for clients with React, Laravel and MySQL, including REST API integrations.",
            "Handled UI/UX decisions independently, from wireframe to production, and deployed sites to Vercel.",
          ],
        },
        {
          role: "E-commerce Administrator",
          company: "Pistilo Eco Fashion Store (Remote)",
          period: "Nov 2021 — Jan 2024",
          points: [
            "Managed the online store on Shopify and WordPress: products, collections and store pages.",
            "Processed and tracked customer orders from purchase to delivery.",
            "Configured payment gateways and shipping options and rates.",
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
      years: "Experience asked: {n}+ years — I have almost 4 years of professional experience (since 2021).",
      english: "English required — I have an upper-intermediate level (B2).",
      ctaTitle: "Want to talk about this role?",
      whatsapp: "WhatsApp",
      email: "Email",
      waMessage: "Hi Alejandro! I ran your AI Job Match ({score}%) and I'd like to talk about a role.",
      disclaimer: "Automatic analysis — it can make mistakes. Model: all-MiniLM-L6-v2 (sentence embeddings) + a tech dictionary.",
      error: "The AI model couldn't load. Check your connection and try again.",
      launcher: "AI Job Match",
      example1: `Full Stack Developer (React + Laravel)
Requirements:
- 3+ years of experience with React and TypeScript
- Experience building RESTful APIs with Laravel or Node.js
- Strong knowledge of Redux and responsive design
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
      sub: "A selection of web, mobile, and full-stack products I've built. I also design AI automations with n8n to connect tools and streamline workflows.",
      filters: { all: "All", web: "Web", mobile: "Mobile", fullstack: "Backend / Full-Stack" },
      viewDetails: "View details →",
      visit: "Visit Project ↗",
      github: "View on GitHub",
      appStore: "App Store ↗",
      playStore: "Google Play ↗",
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

    footer: { role: "Full-Stack & AI Automation · Colombia 🇨🇴", built: "Built with React" },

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
    nav: { home: "I N I C I O", work: "P R O Y E C T O S", contact: "C O N T A C T O", openMenu: "Abrir menú", closeMenu: "Cerrar menú", mainLabel: "Navegación principal", mobileLabel: "Navegación móvil" },
    lang: { switchTo: "EN", label: "View in English" },

    hero: {
      badge: "Disponible para nuevos proyectos",
      roles: ["Desarrollador Full-Stack", "Automatización con IA", "Flujos de trabajo en n8n", "Desarrollo React & Laravel"],
      roleLabel: "Desarrollo Full-Stack y Automatización con IA",
      desc1: "Creo plataformas web y automatizaciones con IA usando n8n",
      desc2: "para conectar herramientas, optimizar procesos y resolver problemas.",
      ctaWork: "Ver mis proyectos",
      ctaContact: "Contáctame",
      ctaCv: "Descargar CV ↓",
      cvFile: "/cv/Alejandro-Ceron-CV-ES.pdf",
    },

    about: {
      eyebrow: "Sobre mí",
      heading1: "Convierto ideas en",
      heading2: "productos reales",
      body1:
        "Soy desarrollador full-stack, especializado en React, React Native, TypeScript, Laravel, PHP y MySQL. También diseño automatizaciones con IA y flujos en n8n para conectar herramientas, reducir tareas repetitivas y ayudar a los equipos a trabajar mejor.",
      body2:
        "He trabajado en marketplaces, plataformas de salud y apps móviles. Combino desarrollo de software y automatización para resolver necesidades reales de negocio, con arquitectura clara, integraciones de IA útiles y comunicación directa con clientes y equipos.",
      stats: {
        years: "Años de experiencia",
        projects: "Proyectos entregados",
        countries: "Países atendidos",
        mobile: "Plataformas móviles",
      },
      highlights: [
        "Desarrollo full-stack web y móvil",
        "Bilingüe — inglés y español",
        "Automatizaciones con IA, n8n e integraciones API",
        "Abierto a oportunidades remotas en todo el mundo",
      ],
    },

    video: { eyebrow: "Presentación", heading1: "Conóceme", heading2: "un poco más", play: "Reproducir video de presentación" },

    services: {
      eyebrow: "Lo que hago",
      heading: "Servicios",
      sub: "Automatizaciones con IA, desarrollo web y móvil — soluciones prácticas que conectan tus herramientas y ayudan a crecer tu negocio.",
      items: [
        {
          title: "Automatización con IA y n8n",
          desc: "Creo flujos en n8n que conectan tus aplicaciones, automatizan tareas repetitivas e integran IA en tus procesos: desde asistentes inteligentes hasta integraciones API confiables.",
        },
        {
          title: "Desarrollo Web",
          desc: "Aplicaciones web modernas y responsivas, desde landing pages hasta paneles administrativos complejos. Construyo frontends con React y Next.js respaldados por APIs sólidas — código limpio, gran rendimiento y listo para escalar.",
        },
        {
          title: "Apps Móviles",
          desc: "Apps multiplataforma que se sienten nativas. Desde proyectos con Expo hasta React Native Bare con módulos propios en Swift y Kotlin — creo experiencias móviles que la gente disfruta usar.",
        },
        {
          title: "APIs y Backend",
          desc: "APIs REST robustas con Laravel, PHP y Node.js — modelado de datos limpio, autenticación por roles y funciones en tiempo real. Diseño backends que soportan picos de tráfico, lógica de negocio compleja e integraciones con terceros.",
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
          role: "Desarrollador Full Stack y Móvil",
          company: "IT Oeste · Argentina (Remoto)",
          period: "Feb 2024 — Actualidad",
          current: true,
          points: [
            "Tienda Camión: desarrollé desde cero hasta producción una app en React Native (Expo), una landing en React y un backend REST en Laravel + MySQL, publicados en App Store y Google Play.",
            "Estado global con Redux Toolkit, notificaciones push con Firebase, mensajería en la app y un back office donde el cliente actualiza el contenido sin depender de un desarrollador; mejor rendimiento con paginación, índices, caché y React.memo.",
            "Navsat: rastreo de flotas en tiempo real en React Native con GPS en vivo, mapas, APIs REST y WebSockets para estado de vehículos y alertas.",
            "PanamaERP Pro: ERP multiempresa en Laravel 10, MySQL y Blade — más de 15 módulos, datos aislados por empresa y acceso por roles, en más de 280 commits.",
            "EXIURG: todo el stack de una plataforma de urgencias médicas en México — API en Laravel, MySQL, app en React Native + TypeScript y verificación de médicos contra el registro nacional de la SEP.",
            "Publicaciones en App Store y Google Play con Expo EAS, depuración de errores en producción hasta su causa raíz y planificación de sprints con el product manager en Scrum y Kanban.",
          ],
        },
        {
          role: "Desarrollador Full Stack",
          company: "Freelance (Remoto)",
          period: "Feb 2023 — Feb 2024",
          points: [
            "Entregué soluciones web y móviles para clientes con React, Laravel y MySQL, incluyendo integraciones con APIs REST.",
            "Tomé las decisiones de UI/UX de forma independiente, desde el wireframe hasta producción, y publiqué sitios en Vercel.",
          ],
        },
        {
          role: "Administrador de E-commerce",
          company: "Pistilo Eco Fashion Store (Remoto)",
          period: "Nov 2021 — Ene 2024",
          points: [
            "Administré la tienda online en Shopify y WordPress: productos, colecciones y páginas.",
            "Procesé y di seguimiento a los pedidos de clientes, desde la compra hasta la entrega.",
            "Configuré pasarelas de pago y opciones y tarifas de envío.",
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
      years: "Experiencia pedida: {n}+ años — tengo casi 4 años de experiencia profesional (desde 2021).",
      english: "Piden inglés — tengo nivel intermedio alto (B2).",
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
      sub: "Una selección de productos web, móviles y full-stack que he construido. También diseño automatizaciones con IA y n8n para conectar herramientas y optimizar procesos.",
      filters: { all: "Todos", web: "Web", mobile: "Móvil", fullstack: "Backend / Full-Stack" },
      viewDetails: "Ver detalles →",
      visit: "Visitar proyecto ↗",
      github: "Ver en GitHub",
      appStore: "App Store ↗",
      playStore: "Google Play ↗",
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

    footer: { role: "Full-Stack y Automatización con IA · Colombia 🇨🇴", built: "Hecho con React" },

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
