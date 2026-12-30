// Textos del portafolio en inglés y español.
// Para cambiar un texto, edítalo aquí en ambos idiomas.
// Los proyectos están en src/data/projects.js

export const translations = {
  en: {
    nav: { home: "Home", automation: "AI automation", work: "Projects", skills: "Skills", experience: "Experience", contact: "Contact", openMenu: "Open menu", closeMenu: "Close menu", label: "Main navigation" },
    lang: { label: "Language" },

    hero: {
      heading: "I automate work with AI and build the software around it.",
      body: "I'm Alejandro Cerón, a full-stack developer from Colombia. I connect AI models to the tools a business already uses, and when an app or a system is missing, I build that too. Open to new projects.",
      ctaWork: "See projects",
      ctaCv: "Download CV",
      cvFile: "/cv/Alejandro-Ceron-CV-EN.pdf",
    },

    work: {
      heading: "Projects",
      featured: "Apps and systems I've built",
      all: "See all projects",
      small: "Smaller projects",
      web: "Visit website",
      appStore: "App Store",
      playStore: "Google Play",
      github: "Code on GitHub",
      video: "Watch video",
      close: "Close",
      prev: "Previous screenshot",
      next: "Next screenshot",
      screenshot: "Screenshot",
    },

    automations: {
      heading: "What I can automate for you",
      steps: ["Comes in", "The AI", "Goes out"],
      note: "These flows are examples.",
      items: [
        { title: "WhatsApp and Instagram replies", desc: "Common questions get an answer at any hour, and a person takes over when needed.", flow: ["“Are you open on Sundays?”", "Looks up the opening hours in your business information", "“Yes, from 9 to 2. Shall I book you a table?”"] },
        { title: "Email", desc: "Quote requests arrive sorted, with a draft reply ready for you to review.", flow: ["Quote request for 40 uniforms", "Labels it as a sale and writes the reply", "A draft waiting for your review"] },
        { title: "Bookings and reminders", desc: "A patient books by chat and gets a reminder the day before.", flow: ["“I need an appointment on Thursday”", "Checks the calendar and suggests a time", "Thursday at 10:00, with a reminder on Wednesday"] },
        { title: "Leads", desc: "New contacts from forms and ads reach your CRM with a summary.", flow: ["A new form on your website", "Sums up what they need and how urgent it is", "A new contact in your CRM"] },
        { title: "Invoices and documents", desc: "The data goes from the PDF to your spreadsheet.", flow: ["invoice-0192.pdf", "Reads the supplier, date and total", "A new row in your spreadsheet"] },
        { title: "Reports", desc: "Every Monday you get last week's sales in your inbox.", flow: ["Monday, 8:00 a.m.", "Gathers the week's sales", "A summary in your inbox"] },
      ],
    },

    ask: {
      heading: "Try one I built",
      body: "Mini Ale answers questions about my work in English and Spanish. I prototyped it in n8n and it now runs on the OpenAI API and a Vercel function.",
      send: "Ask",
      example: "What could I automate with AI in my business?",
    },

    skills: {
      heading: "Skills",
      groups: { ai: "AI and automation", backend: "Backend", frontend: "Frontend", mobile: "Mobile", devops: "Servers and deployment", tools: "Tools" },
    },

    experience: {
      heading: "Experience",
      jobs: [
        { period: "2024 to now", role: "Full-stack and mobile developer", company: "IT Oeste, Argentina", desc: "Apps with React Native and systems with Laravel, from the first requirements to the App Store and Google Play." },
        { period: "2023 to 2024", role: "Full-stack developer", company: "Freelance", desc: "Websites and apps for clients with React, Laravel and MySQL, from design to launch." },
        { period: "2021 to 2024", role: "Online store administrator", company: "Pistilo Eco Fashion Store", desc: "Shopify and WordPress: products, orders, payments and shipping." },
      ],
      more: "I also have a law degree, and I work in Spanish and English.",
      play: "Play my video introduction",
    },

    contact: { heading: "Tell me what you need.", cv: "CV" },

    chat: {
      title: "Mini Ale",
      role: "Alejandro's AI assistant",
      note: "AI-generated answers may contain mistakes. Don't share personal data.",
      greeting: "Hi, I'm Mini Ale. What would you like to know about Alejandro?",
      suggestions: ["What projects has Alejandro built?", "Does Alejandro have mobile experience?"],
      placeholder: "Type your question",
      loading: "Typing",
      error: "I couldn't reply right now. Please try again, or write to Alejandro using the contact details at the bottom of the page.",
      open: "Chat with Mini Ale",
      close: "Close chat",
      send: "Send",
      log: "Conversation",
    },
  },

  es: {
    nav: { home: "Inicio", automation: "Automatización con IA", work: "Proyectos", skills: "Skills", experience: "Experiencia", contact: "Contacto", openMenu: "Abrir menú", closeMenu: "Cerrar menú", label: "Navegación principal" },
    lang: { label: "Idioma" },

    hero: {
      heading: "Automatizo trabajo con IA y desarrollo el software que haga falta.",
      body: "Soy Alejandro Cerón, desarrollador full-stack de Colombia. Conecto modelos de IA con las herramientas que un negocio ya usa, y si falta una app o un sistema, también lo hago. Abierto a nuevos proyectos.",
      ctaWork: "Ver proyectos",
      ctaCv: "Descargar CV",
      cvFile: "/cv/Alejandro-Ceron-CV-ES.pdf",
    },

    work: {
      heading: "Proyectos",
      featured: "Apps y sistemas que he construido",
      all: "Ver todos los proyectos",
      small: "Proyectos más pequeños",
      web: "Visitar la web",
      appStore: "App Store",
      playStore: "Google Play",
      github: "Código en GitHub",
      video: "Ver video",
      close: "Cerrar",
      prev: "Captura anterior",
      next: "Captura siguiente",
      screenshot: "Captura",
    },

    automations: {
      heading: "Qué puedo automatizar por ti",
      steps: ["Entra", "La IA", "Sale"],
      note: "Los flujos son ejemplos.",
      items: [
        { title: "Respuestas en WhatsApp e Instagram", desc: "Las preguntas frecuentes se contestan a cualquier hora, y una persona entra cuando hace falta.", flow: ["“¿Abren los domingos?”", "Busca el horario en la información de tu negocio", "“Sí, de 9 a 2. ¿Te reservo una mesa?”"] },
        { title: "Correo", desc: "Las solicitudes de cotización llegan clasificadas y con un borrador listo para revisar.", flow: ["Solicitud de cotización de 40 uniformes", "La clasifica como venta y redacta la respuesta", "Un borrador listo para que lo revises"] },
        { title: "Reservas y recordatorios", desc: "Un paciente reserva por chat y recibe un aviso el día anterior.", flow: ["“Necesito una cita el jueves”", "Mira la agenda y propone una hora", "Jueves a las 10:00, con aviso el miércoles"] },
        { title: "Clientes potenciales", desc: "Los contactos de formularios y anuncios llegan a tu CRM con un resumen.", flow: ["Un formulario nuevo en tu web", "Resume qué necesita y qué tan urgente es", "Un contacto nuevo en tu CRM"] },
        { title: "Facturas y documentos", desc: "Los datos pasan del PDF a tu hoja de cálculo.", flow: ["factura-0192.pdf", "Lee el proveedor, la fecha y el total", "Una fila nueva en tu hoja de cálculo"] },
        { title: "Reportes", desc: "Cada lunes recibes en tu correo las ventas de la semana anterior.", flow: ["Lunes, 8:00 a. m.", "Reúne las ventas de la semana", "Un resumen en tu correo"] },
      ],
    },

    ask: {
      heading: "Prueba uno que hice yo",
      body: "Mini Ale responde preguntas sobre mi trabajo en español e inglés. Hice el prototipo en n8n y ahora funciona con la API de OpenAI y una función en Vercel.",
      send: "Preguntar",
      example: "¿Qué puedo automatizar con IA en mi negocio?",
    },

    skills: {
      heading: "Skills",
      groups: { ai: "IA y automatización", backend: "Backend", frontend: "Frontend", mobile: "Móvil", devops: "Servidores y despliegue", tools: "Herramientas" },
    },

    experience: {
      heading: "Experiencia",
      jobs: [
        { period: "2024 a hoy", role: "Desarrollador full-stack y móvil", company: "IT Oeste, Argentina", desc: "Apps con React Native y sistemas con Laravel, desde los primeros requisitos hasta App Store y Google Play." },
        { period: "2023 a 2024", role: "Desarrollador full-stack", company: "Freelance", desc: "Sitios y apps para clientes con React, Laravel y MySQL, del diseño a la publicación." },
        { period: "2021 a 2024", role: "Administrador de tienda online", company: "Pistilo Eco Fashion Store", desc: "Shopify y WordPress: productos, pedidos, pagos y envíos." },
      ],
      more: "También soy abogado, y trabajo en español e inglés.",
      play: "Reproducir mi video de presentación",
    },

    contact: { heading: "Cuéntame qué necesitas.", cv: "CV" },

    chat: {
      title: "Mini Ale",
      role: "Asistente con IA de Alejandro",
      note: "Respuestas generadas por IA; pueden contener errores. No compartas datos personales.",
      greeting: "Hola, soy Mini Ale. ¿Qué quieres saber sobre Alejandro?",
      suggestions: ["¿Qué proyectos ha desarrollado Alejandro?", "¿Tiene experiencia en apps móviles?"],
      placeholder: "Escribe tu pregunta",
      loading: "Escribiendo",
      error: "No pude responder en este momento. Inténtalo de nuevo o escríbele a Alejandro por los medios de contacto al final de la página.",
      open: "Chatear con Mini Ale",
      close: "Cerrar chat",
      send: "Enviar",
      log: "Conversación",
    },
  },
};
