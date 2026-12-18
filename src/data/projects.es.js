// Versión en español de los textos de cada proyecto (por id).
// Si un proyecto no aparece aquí, se muestra en inglés.

export const projectsEs = {
  "navmi-car": {
    category: "App de Vehículo Conectado",
    description: [
      "NAVmi Car es la app de vehículo conectado de NAVSAT, empresa de rastreo GPS de flotas en Costa Rica. Permite a dueños de vehículos particulares — y a su familia — controlar su carro desde el celular, con versiones en App Store y Google Play.",
      "Trabajé en la app móvil en React Native: ubicación del vehículo en vivo sobre el mapa, historial de viajes con ruta, duración, distancia y combustible consumido, y un panel con el estado del carro leído de su computadora — kilometraje, voltaje de batería, nivel de combustible, RPM y velocidad.",
      "Incluye además bloqueo remoto del encendido y control de puertas, puntuación de hábitos de conducción, alertas configurables de averías del motor y actividad del vehículo, y un selector para manejar varios vehículos. Los datos en vivo llegan por APIs REST y WebSockets, y participé en las publicaciones para iOS y Android.",
    ],
    note: "Proyecto de empresa (IT Oeste) para NAVSAT — trabajé en la app móvil; el código fuente es privado.",
  },
  "cv-match": {
    category: "App Web",
    description: [
      "CV Match compara tu hoja de vida con una oferta de trabajo y calcula qué tan compatibles son. Subes tu CV (PDF, DOCX o TXT), pegas la oferta y la app te guía en cuatro pasos: CV y oferta, requisitos detectados, preguntas y resultado.",
      "Lee archivos PDF y Word en el navegador (pdf.js y mammoth), detecta las habilidades que pide la oferta con un diccionario de habilidades y sinónimos, marca cada una como obligatoria o deseable según su sección y reconoce los años de experiencia y el nivel de idioma que se piden. Solo pregunta por lo que el CV no deja claro.",
      "El puntaje final da doble peso a lo obligatorio, muestra el resultado solo con el CV frente al resultado con tus respuestas y da recomendaciones concretas, como palabras clave para pasar los filtros ATS. Hecho con Vue 3 y TypeScript, con toda la lógica de comparación en TypeScript puro, sin depender del framework. Todo corre en el navegador: el CV nunca llega a un servidor.",
    ],
    note: "Proyecto independiente — código abierto.",
  },
  tiendacamion: {
    category: "Plataforma Full-Stack",
    description: [
      "TiendaCamion es un marketplace especializado en la industria de camiones y vehículos pesados — disponible como app móvil (iOS y Android) y plataforma web. Conecta compradores y vendedores de camiones, remolques y servicios de carga en Latinoamérica.",
      "Fui responsable de toda la arquitectura backend en Laravel, el diseño de la base de datos MySQL, la API REST y la app móvil en React Native. La app incluye secciones de Compra-Venta, Cargas, Servicios, Beneficios y GPS para Camiones.",
      "Incluye mensajería en tiempo real entre compradores y vendedores, gestión de reservas, panel de vendedor con administración de publicaciones, perfiles de usuario, modo oscuro y notificaciones push — todo pensado para uso real a escala.",
      "También desarrollé el panel de administración web: un dashboard con usuarios, chats activos, reservas, cargas publicadas, red de servicios y paradores; una tabla de reservas con seguimiento de vencimiento, pago y estado; y un módulo de red de servicios donde el administrador aprueba, edita o desactiva comercios por categoría y plan (Básico / Enterprise).",
    ],
    note: "Proyecto comercial — el código fuente es privado.",
  },
  exiurg: {
    category: "Plataforma MedTech",
    description: [
      "EXIURG es una plataforma de urgencias médicas que conecta pacientes en México con médicos verificados para atención inmediata — por llamada, videollamada, consulta en clínica o visita a domicilio.",
      "Trabajé en todo el stack: API backend en Laravel, arquitectura de la base de datos MySQL, la app móvil en React Native (iOS y Android) y la landing page. La plataforma verifica credenciales reales contra el registro nacional SEP de México, usa notificaciones push de Firebase y agenda flexible.",
      "Cada médico tiene control total: define su disponibilidad, tipos de servicio y precios. Los pacientes filtran por especialidad, ubicación y calificación para encontrar al médico indicado en segundos.",
      "También desarrollé el panel de administración web que maneja toda la operación: un dashboard con médicos activos, citas del día, pacientes registrados y formaciones pendientes de revisión; gestión de médicos, pacientes, especialidades, ubicaciones, denuncias y reintegros; un CMS que edita cada sección de la landing pública; y un módulo de pagos con Mercado Pago que registra y emite los pagos mensuales a los médicos.",
    ],
    note: "Proyecto comercial en desarrollo activo — el código fuente es privado.",
  },
  quepasa: {
    category: "Plataforma Hotelera",
    description: [
      "¿Qué Pasa? Social Hostel es la plataforma web de un hostal social en Filipinas, pensado para mochileros, nómadas digitales y viajeros solos. El sitio público presenta habitaciones y tarifas, servicios, la experiencia social, la ubicación y enlaces directos de reserva a Hostelworld, Booking.com y Airbnb.",
      "Detrás de la landing hay un panel de control para el administrador, construido sobre una API REST en Laravel y una base de datos MySQL, donde el equipo del hostal gestiona las reservas — disponibilidad, huéspedes, check-in/check-out y estado de cada reserva — todo desde un solo lugar.",
      "El panel también mide el tráfico de usuarios y el comportamiento de los visitantes, dando a los dueños métricas claras de cómo llegan al hostal y qué habitaciones convierten mejor. El front es una SPA en React rápida y totalmente responsiva, con una identidad visual audaz y colorida hecha desde cero.",
    ],
    note: "Proyecto comercial — el código fuente es privado.",
  },
  "panama-erp": {
    category: "Plataforma ERP",
    description: [
      "PanamaERP Pro es un ERP multiempresa para negocios en Panamá: una sola plataforma para gestionar ventas, compras, inventario, bancos y contabilidad — con los datos de cada empresa totalmente aislados.",
      "Lo construí de punta a punta con Laravel 10 y MySQL: más de 15 módulos, entre ellos clientes y proveedores (con tipos de identificación panameños como Cédula y RUC/DV, contactos y ubicación en Google Maps), productos con categorías, bodegas, umbrales de stock y campos de impuestos/contabilidad, facturas de venta, órdenes de compra vinculadas a facturas de compra, bancos y plan de cuentas.",
      "Destaca el control de acceso por roles con un superadministrador que crea empresas y les asigna usuarios, el cambio rápido entre empresas, listas de precios con aumentos masivos por porcentaje y una interfaz en Blade basada en componentes, con modales y validación en vivo — más de 280 commits.",
    ],
    note: "Proyecto comercial para un cliente — el código fuente es privado. Las capturas muestran una demo local con datos ficticios.",
  },
  "saved-likes": {
    category: "App Móvil",
    description: [
      "Saved Likes permite guardar todo lo que te gusta — recetas, rutinas, restaurantes, decoración, ropa — en un solo lugar, sin mezclar capturas de pantalla con las fotos familiares. El usuario crea carpetas con el título y el color que quiera, guarda contenido en ellas desde cualquier app y lo encuentra después con un buscador por palabra clave. Está publicada en App Store y Google Play.",
      "La función clave es compartir: desde Instagram, TikTok, Google Maps o el navegador, el usuario toca Compartir y envía el enlace directo a Saved Likes, que lo muestra como una tarjeta con su imagen de vista previa. También se puede compartir contenido desde Saved Likes hacia otras apps. El inicio de sesión funciona con correo y contraseña o con una cuenta de Google.",
      "Construida con React Native Bare para acceder a capacidades nativas que Expo no permite: una Share Extension propia para iOS escrita en Swift, manejo de intents en Android para que la app aparezca en el menú de compartir del sistema, inicio de sesión con Google, notificaciones push y acceso a la galería.",
    ],
    note: "Proyecto de empresa (ITOeste) — disponible en App Store y Google Play; el código fuente es privado.",
  },
  ryes: {
    category: "App de Salud",
    description: [
      "Ryes es la app para pacientes de Ryes, una red odontológica en Argentina que ofrece planes de ortodoncia prepagos y odontología general. Está publicada en App Store y Google Play, donde superó las 1.000 descargas.",
      "La app se organiza en dos áreas. En Plan de Ortodoncia, el paciente ve servicios y precios, novedades y promociones, sedes, tips de cuidado y su propio plan, y puede referir a un amigo. En Odontología, encuentra especialidades y sucursales, solicita y reprograma turnos, consulta sus pagos, lee qué hacer ante una emergencia, contacta a un asesor y califica su atención.",
      "Construida con Expo y React Native, con registro e inicio de sesión de pacientes, notificaciones push de Firebase que recuerdan los próximos turnos e integración con el backend de la clínica.",
    ],
    note: "Proyecto de empresa (ITOeste) — disponible en App Store y Google Play; el código fuente es privado.",
  },
  nutricionista: {
    category: "Landing Page",
    description: [
      "Una landing page profesional hecha en React para una nutricionista certificada. El objetivo era presentar sus servicios, credenciales y formas de contacto de manera atractiva y confiable.",
      "Me encargué de todo el proceso — desde las decisiones de diseño hasta la arquitectura de componentes, la paleta de colores, el layout y el CSS responsivo — sin plantillas ni librerías de UI.",
      "Desplegada en Vercel y optimizada para escritorio y móvil, convierte visitantes en clientes con llamados a la acción claros y una identidad visual cercana.",
    ],
    note: "Proyecto independiente — código abierto.",
  },
  "expense-tracker": {
    category: "App Web",
    description: [
      "Expense Tracker es un panel de finanzas personales para registrar, categorizar y visualizar tus gastos en tiempo real — pensado para ser claro y fácil de usar.",
      "Incluye un gráfico de dona que divide los gastos por categoría (Comida, Transporte, Servicios, Entretenimiento, Salud, Educación), lista de transacciones con filtros y orden, y un resumen con total gastado, gasto mensual y mayor gasto.",
      "Hecho con React y Vite, con componentes bien separados y sin librerías de gráficos — la dona está construida desde cero con SVG para tener control total.",
    ],
    note: "Proyecto independiente — código abierto.",
  },
  "pomodoro-pro": {
    category: "App Web",
    description: [
      "Pomodoro Pro es un temporizador de productividad basado en la Técnica Pomodoro — ayuda a desarrolladores y estudiantes a mantener el foco con ciclos de trabajo y descanso.",
      "Tiene tres modos (Foco, Descanso corto, Descanso largo), contador de sesiones, estadísticas y ajustes personalizables. Incluye tema claro y oscuro.",
      "Hecho con React y Vite, con una arquitectura de componentes limpia y transiciones suaves que hacen la experiencia fluida y sin distracciones.",
    ],
    note: "Proyecto independiente — código abierto.",
  },
  "devtools-hub": {
    category: "App Web",
    description: [
      "DevTools Hub reúne utilidades del día a día para desarrolladores en una interfaz limpia y rápida. Sin anuncios ni registros, solo herramientas que funcionan.",
      "Incluye formateador y validador de JSON, codificador/decodificador Base64, selector de color, probador de Regex, generador de UUID y de Lorem Ipsum — cada herramienta es un componente React independiente con copiar al portapapeles y respuesta instantánea.",
      "Hecho con React y Vite para una experiencia ágil, con una barra lateral que hace muy fácil pasar de una herramienta a otra.",
    ],
    note: "Proyecto independiente — código abierto.",
  },
  "tasks-and-projects": {
    category: "App Web",
    description: [
      "Una app de gestión de tareas hecha en React para organizar proyectos y sus tareas de forma visual e intuitiva.",
      "Puedes crear proyectos, agregar y completar tareas dentro de ellos y seguir su progreso — con una interfaz responsiva que funciona en cualquier pantalla.",
      "Fue una inmersión profunda en arquitectura basada en componentes, manejo de estado entre varios niveles y flujos CRUD reales sin librerías externas de estado.",
    ],
    note: "Proyecto independiente — código abierto.",
  },
  "game-timer": {
    category: "App Web",
    description: [
      "Game Timer es una app en React con un temporizador totalmente configurable para juegos de mesa, deportes, sesiones de estudio o cualquier actividad con tiempo.",
      "Puedes iniciar, pausar y reiniciar con un clic, y la interfaz muestra claramente cada estado.",
      "Un proyecto compacto pero completo que demuestra control preciso de los hooks de React, manejo de intervalos y eventos limpios.",
    ],
    note: "Proyecto independiente — código abierto.",
  },
  tictactoe: {
    category: "App Web",
    description: [
      "Un Tres en Raya completamente funcional hecho con React: dos jugadores se turnan y la app detecta automáticamente victorias, empates y reinicios.",
      "El foco estuvo en la arquitectura pura de componentes React — manejo del estado del juego, orden de turnos y cálculo del ganador con lógica limpia y sin efectos secundarios.",
    ],
    note: "Proyecto independiente — código abierto.",
  },
};
