function youtubeThumbnail(embedUrl) {
  const id = embedUrl?.match(/embed\/([a-zA-Z0-9_-]+)/)?.[1];
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}

export const projects = [
  {
    id: "tiendacamion",
    title: "🚛 TiendaCamion",
    imageSrc: "/images/tiendacamion-5.jpg",
    screenshots: [
      "/images/tiendacamion-1.jpg",
      "/images/tiendacamion-5.jpg",
      "/images/tiendacamion-2.jpg",
      "/images/tiendacamion-3.jpg",
      "/images/tiendacamion-4.jpg",
    ],
    externalLink: "https://redtiendacamion.com/",
    tags: ["React Native", "Laravel", "MySQL", "REST API", "Full-Stack"],
    category: "Full-Stack Platform",
    description: [
      "TiendaCamion is a specialized marketplace for the truck and heavy vehicle industry — available as a mobile app (iOS & Android) and a web platform. It connects buyers and sellers of trucks, trailers, and cargo services across Latin America.",
      "I was responsible for the full backend architecture in Laravel, the MySQL database design, the REST API, and the React Native mobile app. The app includes sections for Compra-Venta, Cargas, Servicios, Beneficios, and GPS para Camiones.",
      "Features include real-time messaging between buyers and sellers, reservation management, a vendor dashboard with listing management, user profiles, dark mode, and push notifications — all built to handle real-world usage at scale.",
    ],
    note: "Commercial project — source code is private.",
  },
  {
    id: "exiurg",
    title: "🏥 EXIURG",
    imageSrc: "/images/exiurg-7.jpg",
    screenshots: [
      "/images/exiurg-7.jpg",
      "/images/exiurg-6.jpg",
      "/images/exiurg-8.jpg",
      "/images/exiurg-9.jpg",
    ],
    externalLink: "https://panel.exiurg.online/",
    tags: ["React Native", "Laravel", "Firebase", "MySQL", "Mobile App"],
    category: "MedTech Platform",
    description: [
      "EXIURG is a medical urgencies platform that connects patients in Mexico with verified doctors for immediate care — via phone call, video call, in-clinic consultation, or home visit.",
      "I worked across the entire stack: backend API in Laravel, MySQL database architecture, the React Native mobile app (iOS & Android), and the marketing landing page. The platform includes real credential verification against Mexico's SEP national registry, Firebase push notifications, and flexible scheduling.",
      "The app gives each doctor complete control — they set their own availability, service types, and pricing. Patients can filter by specialty, location, and rating to find the right doctor in seconds.",
    ],
    note: "Commercial project under active development — source code is private.",
  },
  {
    id: "saved-likes",
    title: "📱 Saved Likes",
    youtubeLink: "https://www.youtube.com/embed/1GP8WDd6388",
    externalLink:
      "https://play.google.com/store/apps/details?id=com.mysavedlikes.MySavedLikes2024&pli=1",
    tags: ["React Native", "iOS", "Android", "Swift", "Push Notifications"],
    category: "Mobile App",
    description: [
      "Saved Likes is a mobile utility that lets users save and organize content shared from any other app — links, images, and posts — all in one place.",
      "Built with Bare React Native to unlock native capabilities not possible with Expo alone: a custom Share Extension for iOS (written in Swift), Android intent handling (Java/Kotlin), push notifications, and deep gallery access.",
      "Developed under ITOeste and published on the Google Play Store. The result is a smooth, native-feeling app that integrates seamlessly into the user's everyday workflow.",
    ],
    note: "Company project — available in select regions, source code is private.",
  },
  {
    id: "ryes",
    title: "🦷 Ryes",
    youtubeLink: "https://www.youtube.com/embed/HWG4GxArpPA",
    externalLink: "https://appadvice.com/app/ryes/6736531029",
    tags: ["Expo", "React Native", "Firebase", "iOS", "Android"],
    category: "Healthcare App",
    description: [
      "Ryes is a mobile companion app for clients of a dental clinic, simplifying appointment booking and providing personalized access to treatment history and medical information.",
      "Built with Expo for cross-platform deployment on iOS and Android, the app features user registration, secure login, Firebase push notifications for appointment reminders, and a backend integration for real-time data sync.",
      "The project involved both the client-facing mobile UI and deep backend integration, delivering a polished experience from first login to follow-up care.",
    ],
    note: "Company project (ITOeste) — not publicly available, source code is private.",
  },
  {
    id: "nutricionista",
    title: "🥗 Marcela Nutricionista",
    imageSrc: "/images/marcela.png",
    externalLink: "https://marcelanutricionista.vercel.app/",
    githubLink: "https://github.com/ALEJANROCERONB/marcelanutricionista",
    tags: ["React", "CSS", "Responsive Design", "Landing Page"],
    category: "Landing Page",
    description: [
      "A professional landing page built entirely in React for a certified nutritionist. The goal was to present her services, credentials, and contact options in a visually attractive and trustworthy way.",
      "I handled the full process — from initial design decisions to component architecture, color palette, layout structure, and responsive CSS — with no templates or UI libraries.",
      "Deployed on Vercel and optimized for both desktop and mobile, the site converts visitors into clients with clear calls-to-action and an approachable visual identity.",
    ],
    note: "Independent project — open source.",
  },
  {
    id: "tasks-and-projects",
    title: "📋 Tasks & Projects App",
    imageSrc: "/images/projects.png",
    externalLink: "https://projects-and-tasks-hazel.vercel.app/",
    githubLink: "https://github.com/ALEJANROCERONB/PROJECTS-AND-TASKS.git",
    tags: ["React", "State Management", "CRUD", "Responsive"],
    category: "Web App",
    description: [
      "A clean task management app built in React for organizing projects and their associated tasks in a visual, intuitive way.",
      "Users can create projects, add and complete tasks within them, and track progress — all with a responsive interface that works seamlessly on any screen size.",
      "This project served as a deep-dive into component-driven architecture, lifting state across multiple layers, and building real-world CRUD flows without any external state library.",
    ],
    note: "Independent project — open source.",
  },
  {
    id: "game-timer",
    title: "⏱ Game Timer",
    imageSrc: "/images/countgame.png",
    externalLink: "https://game-timer-pearl.vercel.app/",
    githubLink: "https://github.com/ALEJANROCERONB/game-timer",
    tags: ["React", "Hooks", "CSS", "Mini App"],
    category: "Web App",
    description: [
      "Game Timer is a focused React app providing a fully customizable countdown timer for board games, sports, study sessions, or any timed activity.",
      "Users can start, pause, and reset the timer with a single click, while the UI provides clear visual feedback for each state.",
      "A compact but complete project that demonstrates precise control over React hooks, interval management, and clean event handling.",
    ],
    note: "Independent project — open source.",
  },
  {
    id: "tictactoe",
    title: "❌ Tic Tac Toe",
    imageSrc: "/images/tictactoe.png",
    externalLink: "https://07-tic-tac-toe-starting-project-sand.vercel.app/",
    githubLink: "https://github.com/ALEJANROCERONB/07-tic-tac-toe-starting-project.git",
    tags: ["React", "Game Logic", "State Management"],
    category: "Web App",
    description: [
      "A fully functional Tic Tac Toe game built with React, where two players take turns and the app automatically detects wins, draws, and game resets.",
      "The focus was on pure React component architecture — managing game state, tracking turn order, and calculating winners with clean, side-effect-free logic.",
    ],
    note: "Independent project — open source.",
  },
].map((project) => ({
  ...project,
  thumbnail: project.imageSrc || youtubeThumbnail(project.youtubeLink),
}));
