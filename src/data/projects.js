// Proyectos del portafolio. Cada texto va en español (es) e inglés (en).
//   summary: una frase, se ve en la tarjeta.
//   details: qué hice yo, se ve al abrir el proyecto.
// Los primeros cuatro aparecen en la portada.

const img = (name) => `/images/${name}.jpg`;

export const projects = [
  {
    id: "tiendacamion",
    title: "TiendaCamion",
    image: img("tiendacamion-cover"),
    screenshots: ["cover", "5", "2", "3", "4", "admin-dashboard", "admin-reservas"].map((n) => img(`tiendacamion-${n}`)),
    tags: ["React Native", "Laravel", "MySQL", "Firebase"],
    es: {
      summary: "App para comprar y vender camiones, publicar cargas y encontrar servicios en ruta.",
      details:
        "Hice la app, la API, la base de datos y el panel desde el que el cliente aprueba comercios y sigue las reservas. Está en App Store y Google Play.",
    },
    en: {
      summary: "An app to buy and sell trucks, post loads and find services on the road.",
      details:
        "I built the app, the API, the database and the admin panel the client uses to approve businesses and track reservations. It's on the App Store and Google Play.",
    },
  },
  {
    id: "exiurg",
    title: "EXIURG",
    image: img("exiurg-web"),
    screenshots: ["web", "7", "6", "8", "9", "admin-inicio", "admin-pagos"].map((n) => img(`exiurg-${n}`)),
    links: { web: "https://panel.exiurg.online/" },
    tags: ["React Native", "Laravel", "MySQL", "Mercado Pago"],
    es: {
      summary: "Conecta pacientes en México con médicos verificados, por llamada, video, consultorio o a domicilio.",
      details:
        "Trabajé en la app, la API, la web y el panel de administración. Lo más delicado fue comprobar la cédula de cada médico contra el registro nacional de la SEP y llevar los pagos mensuales con Mercado Pago. Sigue en desarrollo.",
    },
    en: {
      summary: "Connects patients in Mexico with verified doctors by phone, video, in clinic or at home.",
      details:
        "I worked on the app, the API, the website and the admin panel. The delicate parts were checking each doctor's license against Mexico's national SEP registry and handling monthly payouts with Mercado Pago. Still in development.",
    },
  },
  {
    id: "navmi-car",
    title: "NAVmi Car",
    image: img("navmi-car"),
    screenshots: ["car", "dashboard", "map", "trip", "tools"].map((n) => img(`navmi-${n}`)),
    links: { web: "https://navsat.com/navmi-car/" },
    tags: ["React Native", "WebSockets", "GPS"],
    es: {
      summary: "Tu carro en el celular: dónde está, cuánto combustible tiene y qué ruta hizo.",
      details:
        "Es la app de NAVSAT, una empresa de rastreo GPS de Costa Rica. Trabajé en la parte móvil: el mapa en vivo, el historial de viajes, el estado del vehículo y las alertas. También participé en las publicaciones para iOS y Android.",
    },
    en: {
      summary: "Your car on your phone: where it is, how much fuel is left and where it's been.",
      details:
        "This is the app of NAVSAT, a GPS tracking company in Costa Rica. I worked on the mobile side: live map, trip history, vehicle status and alerts. I also took part in the iOS and Android releases.",
    },
  },
  {
    id: "panama-erp",
    title: "PanamaERP Pro",
    image: img("panamaerp-cover"),
    screenshots: ["cover", "invoices", "products", "clients", "banking", "orders"].map((n) => img(`panamaerp-${n}`)),
    tags: ["Laravel", "MySQL", "Blade"],
    es: {
      summary: "Ventas, compras, inventario y contabilidad para empresas de Panamá.",
      details:
        "Lo construí completo. Son más de 15 módulos y una misma instalación atiende a varias empresas sin mezclar sus datos. Las capturas son de una demo con datos ficticios.",
    },
    en: {
      summary: "Sales, purchasing, inventory and accounting for companies in Panama.",
      details:
        "I built all of it. It has more than 15 modules, and one installation serves several companies without mixing their data. Screenshots come from a demo with made-up data.",
    },
  },
  {
    id: "saved-likes",
    title: "Saved Likes",
    image: img("savedlikes-cover"),
    screenshots: ["cover", "folders", "restaurants", "decor", "create"].map((n) => img(`savedlikes-${n}`)),
    links: {
      web: "https://savedlikes.com/",
      appStore: "https://apps.apple.com/uy/app/saved-likes/id6744977413",
      video: "https://www.youtube.com/watch?v=1GP8WDd6388",
    },
    tags: ["React Native", "Swift"],
    es: {
      summary: "Guarda en carpetas lo que te gusta de Instagram, TikTok o Google Maps.",
      details:
        "Para que apareciera en el menú Compartir del teléfono escribí una extensión de iOS en Swift y su equivalente en Android. Está en App Store y Google Play.",
    },
    en: {
      summary: "Save what you like from Instagram, TikTok or Google Maps into folders.",
      details:
        "To make it show up in the phone's Share menu I wrote an iOS extension in Swift and its Android counterpart. It's on the App Store and Google Play.",
    },
  },
  {
    id: "ryes",
    title: "Ryes",
    image: img("ryes-cover"),
    screenshots: ["cover", "welcome", "dental", "ortho"].map((n) => img(`ryes-${n}`)),
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.ryesapp.ryesapp",
      video: "https://www.youtube.com/watch?v=HWG4GxArpPA",
    },
    tags: ["React Native", "Expo", "Firebase"],
    es: {
      summary: "Turnos, pagos y plan de ortodoncia para pacientes de una red odontológica argentina.",
      details:
        "Los pacientes piden y cambian turnos, ven sus pagos y reciben un recordatorio antes de cada cita. Tiene más de 1.000 descargas en Google Play.",
    },
    en: {
      summary: "Appointments, payments and orthodontic plans for patients of a dental network in Argentina.",
      details:
        "Patients book and move appointments, check their payments and get a reminder before each visit. It has more than 1,000 downloads on Google Play.",
    },
  },
  {
    id: "quepasa",
    title: "¿Qué Pasa? Social Hostel",
    image: img("quepasa"),
    screenshots: ["quepasa", "quepasa-rooms", "quepasa-amenities", "quepasa-vibe", "quepasa-booking"].map(img),
    links: { web: "https://quepasahostel.vip/" },
    tags: ["React", "Laravel", "MySQL"],
    es: {
      summary: "La web de un hostal para mochileros en Filipinas.",
      details:
        "Diseñé e hice el sitio, con habitaciones, tarifas y enlaces de reserva. El panel para manejar las reservas está en desarrollo.",
    },
    en: {
      summary: "The website of a backpacker hostel in the Philippines.",
      details:
        "I designed and built the site, with rooms, rates and booking links. The panel to manage reservations is in development.",
    },
  },
  {
    id: "mini-ale",
    title: "Mini Ale",
    image: "/images/mini-ale-cover.webp",
    links: { github: "https://github.com/ALEJANROCERONB/portafoliopersonal" },
    tags: ["OpenAI API", "n8n", "Node.js"],
    es: {
      summary: "El asistente de esta página. Responde preguntas sobre mi trabajo.",
      details:
        "Empezó como un flujo en n8n y ahora corre en una función de Vercel. Contesta solo con información que yo le di y avisa cuando no sabe algo.",
    },
    en: {
      summary: "The assistant on this page. It answers questions about my work.",
      details:
        "It started as an n8n workflow and now runs on a Vercel function. It only answers with information I gave it and says so when it doesn't know.",
    },
  },
];

// Proyectos pequeños: solo un enlace en la página de proyectos
export const smallProjects = [
  { title: "Marcela Nutricionista", href: "https://marcelanutricionista.vercel.app/", es: "Página de una nutricionista", en: "A nutritionist's website" },
  { title: "Expense Tracker", href: "https://expense-tracker-zeta-blond-69.vercel.app/", es: "Control de gastos personales", en: "Personal expense tracking" },
  { title: "DevTools Hub", href: "https://dev-tools-hub-lovat.vercel.app/", es: "Utilidades para programar", en: "Small tools for developers" },
  { title: "Pomodoro Pro", href: "https://pomodoro-pro-nine.vercel.app/", es: "Temporizador para concentrarse", en: "A focus timer" },
];
