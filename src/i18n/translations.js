// Textos del portafolio en inglés y español.
// Para cambiar un texto, edítalo aquí en ambos idiomas.

export const translations = {
  en: {
    nav: { home: "Home", work: "Work", contact: "Contact", openMenu: "Open menu", closeMenu: "Close menu", mainLabel: "Main navigation", mobileLabel: "Mobile navigation" },
    lang: { switchTo: "ES", label: "Ver en español" },

    hero: {
      badge: "Available for new projects",
      roles: ["Full-Stack Developer", "AI Automation Developer", "LLM Integration Developer", "React & Laravel Developer"],
      roleLabel: "Full-Stack Development & AI Automation",
      desc1: "I build web platforms and AI-powered automations",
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
        "I'm a full-stack developer specializing in React, React Native, TypeScript, Laravel, PHP and MySQL. I also design AI-powered automations that connect tools, reduce repetitive work and help teams move faster.",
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
        "AI workflows and API integrations",
        "Open to remote opportunities worldwide",
      ],
    },

    video: { eyebrow: "Introduction", heading1: "Get to know", heading2: "me", play: "Play video presentation" },

    services: {
      eyebrow: "What I Do",
      heading: "Services",
      sub: "AI automations, web and mobile development — practical solutions that connect your tools and help your business grow.",
      aiOffers: [
        {
          icon: "whatsapp",
          title: "WhatsApp chatbots",
          desc: "Answer common questions, share your catalog and hand the chat to a person when needed.",
          example: "A customer asks for opening hours at 11 pm and gets an answer right away.",
        },
        {
          icon: "social",
          title: "Instagram and Facebook messages",
          desc: "Automatic replies to direct messages, with the information of your business.",
          example: "Someone asks about a product and receives the details and the link.",
        },
        {
          icon: "web",
          title: "Assistants for your website",
          desc: "A chatbot like Mini Ale that knows your services and guides your visitors.",
          example: "A visitor describes what they need and finds the right service.",
        },
        {
          icon: "email",
          title: "Email automation",
          desc: "Sort your inbox, prepare draft replies and send follow-ups on time.",
          example: "Quote requests arrive labeled, with a reply ready for you to review.",
        },
        {
          icon: "content",
          title: "Social media content",
          desc: "Ideas, drafts and scheduled posts in your brand's voice. You approve before publishing.",
          example: "One blog article becomes a week of draft posts.",
        },
        {
          icon: "leads",
          title: "Leads and follow-up",
          desc: "Collect contacts from forms, chats and ads, organize them and remind you who to call.",
          example: "A new contact reaches your CRM or spreadsheet with a summary.",
        },
        {
          icon: "bookings",
          title: "Bookings and reminders",
          desc: "Schedule appointments, confirm them and send reminders without back-and-forth messages.",
          example: "A patient books by chat and gets a reminder the day before.",
        },
        {
          icon: "documents",
          title: "Documents and invoices",
          desc: "Extract data from files and find answers inside your own documents.",
          example: "Invoice details go from a PDF to your spreadsheet.",
        },
        {
          icon: "reports",
          title: "Automatic reports",
          desc: "Gather data from your tools and turn it into a clear summary.",
          example: "Every Monday you receive last week's sales in your inbox.",
        },
      ],
      aiCta: "Tell me about your project",
      aiExample: "Example",
      aiAsk: "What could I automate?",
      aiQuestion: "What could I automate with AI in my business?",
      items: [
        {
          title: "AI & Workflow Automation",
          desc: "Let AI handle the repetitive work: replying to messages, sorting emails, booking appointments. I connect it to the tools and systems you already use.",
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
          desc: "I deploy and maintain applications on Linux VPS and cloud platforms. I configure Docker, Nginx, reverse proxies, SSL certificates, CI/CD pipelines, environment secrets, process managers, and production monitoring.",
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
          role: "AI Automation Developer",
          company: "Independent project · Mini Ale",
          period: "Dec 2026",
          points: [
            "Mini Ale: designed and built the bilingual AI assistant on this website, which answers questions about my work.",
            "Prototyped the conversation flow in n8n with the OpenAI API and memory, then moved it to a serverless function on Vercel.",
            "Kept the API key on the server and added limits on messages, history and responses to control cost and misuse.",
          ],
        },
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

    skills: {
      eyebrow: "My Stack",
      heading: "Skills & Technologies",
      sub: "The tools I reach for to build fast, scalable, and maintainable products.",
      groups: { frontend: "Frontend", mobile: "Mobile", backend: "Backend & DB", tools: "Tools", automation: "AI & Automation", deployment: "Deployment & DevOps", linux: "Linux" },
    },

    work: {
      eyebrow: "Portfolio",
      heading: "My Work",
      sub: "A selection of web, mobile, and full-stack products I've built. I also design AI automations to connect tools and streamline workflows.",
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

    chat: {
      title: "Mini Ale",
      role: "Alejandro's AI assistant",
      eyebrow: "AI assistant",
      heading: "Skip the CV. Ask Mini Ale.",
      sub: "Projects, tech stack, experience… Ask in English or Spanish and get an answer in seconds.",
      ask: "Ask",
      teaser: "Hi, I'm Mini Ale. Got a question about Alejandro?",
      dismiss: "Dismiss message",
      note: "AI-generated answers may contain mistakes. Don't share personal data.",
      greeting: "Hi, I'm Mini Ale! Ask me about Alejandro's projects, skills or experience.",
      suggestions: ["What projects has Alejandro built?", "Does Alejandro have mobile experience?", "How can I get in touch?"],
      placeholder: "Type your question…",
      loading: "Typing…",
      error: "I couldn't reply right now. Please try again, or write to Alejandro from the Contact page.",
      open: "Chat with Mini Ale",
      close: "Close chat",
      send: "Send",
      log: "Conversation",
    },

    trail: {
      about: "Hi! Nice to meet you 👋",
      video: "Press play, it's short 🎬",
      services: "Here's what I can do for you",
      experience: "My journey so far 🧭",
      skills: "My everyday toolbox 🛠",
      work: "Things I've built 🚀",
      contact: "Let's talk! ✉️",
    },
  },

  es: {
    nav: { home: "Inicio", work: "Proyectos", contact: "Contacto", openMenu: "Abrir menú", closeMenu: "Cerrar menú", mainLabel: "Navegación principal", mobileLabel: "Navegación móvil" },
    lang: { switchTo: "EN", label: "View in English" },

    hero: {
      badge: "Disponible para nuevos proyectos",
      roles: ["Desarrollador Full-Stack", "Automatización con IA", "Integración de LLMs", "Desarrollo React & Laravel"],
      roleLabel: "Desarrollo Full-Stack y Automatización con IA",
      desc1: "Creo plataformas web y automatizaciones con IA",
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
        "Soy desarrollador full-stack, especializado en React, React Native, TypeScript, Laravel, PHP y MySQL. También diseño automatizaciones con IA para conectar herramientas, reducir tareas repetitivas y ayudar a los equipos a trabajar mejor.",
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
        "Automatizaciones con IA e integraciones API",
        "Abierto a oportunidades remotas en todo el mundo",
      ],
    },

    video: { eyebrow: "Presentación", heading1: "Conóceme", heading2: "un poco más", play: "Reproducir video de presentación" },

    services: {
      eyebrow: "Lo que hago",
      heading: "Servicios",
      sub: "Automatizaciones con IA, desarrollo web y móvil — soluciones prácticas que conectan tus herramientas y ayudan a crecer tu negocio.",
      aiOffers: [
        {
          icon: "whatsapp",
          title: "Chatbots de WhatsApp",
          desc: "Responde preguntas frecuentes, comparte tu catálogo y pasa la conversación a una persona cuando haga falta.",
          example: "Un cliente pregunta el horario a las 11 de la noche y recibe la respuesta al momento.",
        },
        {
          icon: "social",
          title: "Mensajes de Instagram y Facebook",
          desc: "Respuestas automáticas a mensajes directos con la información de tu negocio.",
          example: "Alguien pregunta por un producto y recibe los detalles y el enlace.",
        },
        {
          icon: "web",
          title: "Asistentes para tu web",
          desc: "Un chatbot como Mini Ale que conoce tus servicios y orienta a tus visitantes.",
          example: "Un visitante cuenta lo que necesita y encuentra el servicio adecuado.",
        },
        {
          icon: "email",
          title: "Automatización de correos",
          desc: "Clasifica tu bandeja, prepara borradores de respuesta y envía seguimientos a tiempo.",
          example: "Las solicitudes de cotización llegan etiquetadas y con una respuesta lista para revisar.",
        },
        {
          icon: "content",
          title: "Contenido para redes sociales",
          desc: "Ideas, borradores y publicaciones programadas con el tono de tu marca. Tú apruebas antes de publicar.",
          example: "Un artículo de tu blog se convierte en borradores para una semana.",
        },
        {
          icon: "leads",
          title: "Clientes potenciales y seguimiento",
          desc: "Reúne contactos de formularios, chats y anuncios, los organiza y te recuerda a quién llamar.",
          example: "Un contacto nuevo llega a tu CRM u hoja de cálculo con un resumen.",
        },
        {
          icon: "bookings",
          title: "Reservas y recordatorios",
          desc: "Agenda citas, las confirma y envía recordatorios sin cadenas de mensajes.",
          example: "Un paciente reserva por chat y recibe un recordatorio el día anterior.",
        },
        {
          icon: "documents",
          title: "Documentos y facturas",
          desc: "Extrae datos de archivos y encuentra respuestas dentro de tus propios documentos.",
          example: "Los datos de una factura pasan del PDF a tu hoja de cálculo.",
        },
        {
          icon: "reports",
          title: "Reportes automáticos",
          desc: "Reúne los datos de tus herramientas y los convierte en un resumen claro.",
          example: "Cada lunes recibes en tu correo las ventas de la semana anterior.",
        },
      ],
      aiCta: "Cuéntame tu proyecto",
      aiExample: "Ejemplo",
      aiAsk: "¿Qué puedo automatizar?",
      aiQuestion: "¿Qué puedo automatizar con IA en mi negocio?",
      items: [
        {
          title: "Automatización con IA",
          desc: "Deja que la IA se encargue de lo repetitivo: responder mensajes, clasificar correos, agendar citas. La conecto con las herramientas y sistemas que ya usas.",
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
          desc: "Despliego y mantengo aplicaciones en VPS Linux y plataformas cloud. Configuro Docker, Nginx, proxies inversos, certificados SSL, pipelines CI/CD, variables secretas, gestores de procesos y monitoreo en producción.",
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
          role: "Desarrollador de Automatización con IA",
          company: "Proyecto propio · Mini Ale",
          period: "Dic 2026",
          points: [
            "Mini Ale: diseñé y desarrollé el asistente bilingüe con IA de esta web, que responde preguntas sobre mi trabajo.",
            "Hice el prototipo de la conversación en n8n con la API de OpenAI y memoria, y después lo pasé a una función serverless en Vercel.",
            "Mantuve la clave de la API en el servidor y añadí límites de mensajes, historial y respuestas para controlar el costo y el abuso.",
          ],
        },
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

    skills: {
      eyebrow: "Mi stack",
      heading: "Habilidades y Tecnologías",
      sub: "Las herramientas que uso para construir productos rápidos, escalables y mantenibles.",
      groups: { frontend: "Frontend", mobile: "Móvil", backend: "Backend y BD", tools: "Herramientas", automation: "IA y Automatización", deployment: "Despliegue y DevOps", linux: "Linux" },
    },

    work: {
      eyebrow: "Portafolio",
      heading: "Mis Proyectos",
      sub: "Una selección de productos web, móviles y full-stack que he construido. También diseño automatizaciones con IA para conectar herramientas y optimizar procesos.",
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

    chat: {
      title: "Mini Ale",
      role: "Asistente con IA de Alejandro",
      eyebrow: "Asistente con IA",
      heading: "Sáltate el CV. Pregúntale a Mini Ale.",
      sub: "Proyectos, tecnologías, experiencia… Pregunta en español o inglés y recibe la respuesta en segundos.",
      ask: "Preguntar",
      teaser: "Hola, soy Mini Ale. ¿Tienes alguna pregunta sobre Alejandro?",
      dismiss: "Cerrar mensaje",
      note: "Respuestas generadas por IA; pueden contener errores. No compartas datos personales.",
      greeting: "¡Hola, soy Mini Ale! Pregúntame sobre los proyectos, habilidades o experiencia de Alejandro.",
      suggestions: ["¿Qué proyectos ha desarrollado Alejandro?", "¿Tiene experiencia en apps móviles?", "¿Cómo puedo contactar a Alejandro?"],
      placeholder: "Escribe tu pregunta…",
      loading: "Escribiendo…",
      error: "No pude responder en este momento. Inténtalo de nuevo o escríbele a Alejandro desde la página Contacto.",
      open: "Chatear con Mini Ale",
      close: "Cerrar chat",
      send: "Enviar",
      log: "Conversación",
    },

    trail: {
      about: "¡Hola! Mucho gusto 👋",
      video: "Dale play, es cortito 🎬",
      services: "Esto es lo que puedo hacer por ti",
      experience: "Mi recorrido hasta hoy 🧭",
      skills: "Mi caja de herramientas 🛠",
      work: "Cosas que he construido 🚀",
      contact: "¡Hablemos! ✉️",
    },
  },
};
