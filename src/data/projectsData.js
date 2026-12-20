/**
 * Project Portfolio Data for Bright Bentum Eshun (DEV CYPHER / phantom-cypher)
 * Grounded directly in public GitHub repositories under github.com/phantom-cypher.
 */

export const projectsData = [
  {
    id: "phantom-language",
    title: "P.H.A.N.T.O.M.",
    badge: "Live & Open Source",
    statusType: "completed",
    subtitle: "Plain Human Algorithmic Notation That Opens Minds",
    shortDescription: "A student-friendly, statically typed programming language with a custom bytecode VM, CLI compiler/REPL, VS Code support, and a 100% offline browser playground.",
    fullDescription: "P.H.A.N.T.O.M. is an educational programming language and toolchain engineered in TypeScript to make algorithmic thinking approachable for students. It ships with static type-checking, a bytecode virtual machine, interactive REPL, standalone single-file offline HTML playground with 9 guided lessons, and a live GitHub Pages web playground.",
    keyFeatures: [
      "Custom static type-checker, bytecode VM, and interactive CLI/REPL",
      "Zero-setup standalone offline HTML playground with 9 guided lessons",
      "Published live web playground on GitHub Pages with .ph file export"
    ],
    technologies: ["TypeScript", "Bytecode VM", "Compiler Design", "Node.js", "HTML/CSS"],
    category: "Compilers & EdTech",
    githubUrl: "https://github.com/phantom-cypher/phantom",
    demoUrl: "https://phantom-cypher.github.io/phantom/",
    isPlaceholder: false,
    featured: true,
    accentColor: "cyan",
    completionProgress: 100
  },
  {
    id: "merryme-greetings",
    title: "MERRYME",
    badge: "Open Source",
    statusType: "completed",
    subtitle: "Multilingual Interactive Celebration & Greeting Studio",
    shortDescription: "A free interactive celebration platform supporting English, Twi, Ga, Ewe, and Dagbani with Web Speech read-aloud, 6 animated 3D card reveals, QR gift tags, and scheduled delivery.",
    fullDescription: "MERRYME is a full-stack TypeScript celebration and greeting card studio built for Christmas and all-occasion sharing. It includes verified templates across 5 languages spoken in Ghana, browser Web Speech API read-aloud, 6 interactive reveal experiences, group wish moderation, QR code gift tags, and a Node.js + SQLite delivery scheduler.",
    keyFeatures: [
      "Multilingual support in English, Twi (Akan), Ga, Ewe, and Dagbani",
      "6 interactive reveal animations, Web Speech read-aloud, and QR gift tags",
      "Node.js + SQLite scheduled delivery, group greetings, and PNG/video exports"
    ],
    technologies: ["TypeScript", "React", "Node.js", "SQLite", "Web Speech API"],
    category: "Full-Stack Web",
    githubUrl: "https://github.com/phantom-cypher/merryme",
    demoUrl: null,
    isPlaceholder: false,
    featured: true,
    accentColor: "teal",
    completionProgress: 100
  },
  {
    id: "pulsemeet-webrtc",
    title: "PulseMeet",
    badge: "Open Source",
    statusType: "completed",
    subtitle: "Encrypted Real-Time Communication & Video App",
    shortDescription: "A real-time communication web app featuring peer-to-peer WebRTC video & screen sharing, Socket.IO signaling, collaborative whiteboard, and AES-256-GCM end-to-end encryption.",
    fullDescription: "Built as part of the CodeAlpha Full-Stack track, PulseMeet combines WebRTC peer-to-peer media mesh connections with Socket.IO signaling, JWT httpOnly cookie authentication, collaborative drawing boards, and client-side Web Crypto API (AES-256-GCM) encryption for secure real-time collaboration.",
    keyFeatures: [
      "Peer-to-peer WebRTC multi-user video calling and screen sharing",
      "AES-256-GCM end-to-end encryption via the browser Web Crypto API",
      "Socket.IO real-time signaling, collaborative whiteboard, and JWT auth"
    ],
    technologies: ["JavaScript", "WebRTC", "Socket.IO", "Web Crypto (AES-256)", "Express.js"],
    category: "Security & Real-Time",
    githubUrl: "https://github.com/phantom-cypher/CodeAlpha_RealTimeCommunicationApp",
    demoUrl: null,
    isPlaceholder: false,
    featured: true,
    accentColor: "cyan",
    completionProgress: 100
  },
  {
    id: "strideboard-kanban",
    title: "StrideBoard",
    badge: "Open Source",
    statusType: "completed",
    subtitle: "Real-Time Collaborative Kanban Project Manager",
    shortDescription: "A Trello-inspired team project management platform with drag-and-drop Kanban boards, task assignments, comment threads, and live WebSocket synchronization.",
    fullDescription: "StrideBoard enables teams to create group projects, invite collaborators, and manage tasks across To Do, In Progress, In Review, and Done columns. Powered by Express.js, SQLite, and native WebSockets, board updates and task comments broadcast instantaneously across connected team members.",
    keyFeatures: [
      "Drag-and-drop Kanban task boards with priority badges and due dates",
      "Live WebSocket (/ws) synchronization and persistent notifications",
      "JWT httpOnly cookie authentication with bcryptjs password hashing"
    ],
    technologies: ["JavaScript", "WebSockets", "Express.js", "SQLite", "JWT Auth"],
    category: "Full-Stack Web",
    githubUrl: "https://github.com/phantom-cypher/CodeAlpha_ProjectManagementTool",
    demoUrl: null,
    isPlaceholder: false,
    featured: true,
    accentColor: "teal",
    completionProgress: 100
  },
  {
    id: "kith-social",
    title: "Kith Social",
    badge: "Open Source",
    statusType: "completed",
    subtitle: "Full-Stack Mini Social Media Platform",
    shortDescription: "A social networking web application supporting user profiles, topic-tagged posts, threaded comments, likes, and For You / Following feeds.",
    fullDescription: "Kith Social is a full-stack social web platform built with vanilla HTML/CSS/JavaScript, Express.js, and SQLite. Users can register unique handles, customize profile bios, publish posts, switch between personalized and following feeds, comment on threads, and follow other creators.",
    keyFeatures: [
      "User profiles with unique @handles, follower/following counts, and bios",
      "Topic-tagged posts, search, likes, and threaded comment management",
      "Express.js REST API backed by relational SQLite storage and test suite"
    ],
    technologies: ["JavaScript", "Express.js", "SQLite", "HTML5", "CSS3"],
    category: "Full-Stack Web",
    githubUrl: "https://github.com/phantom-cypher/CodeAlpha_SocialMediaPlatform",
    demoUrl: null,
    isPlaceholder: false,
    featured: false,
    accentColor: "cyan",
    completionProgress: 100
  },
  {
    id: "atelier-goods",
    title: "Atelier Goods",
    badge: "Open Source",
    statusType: "completed",
    subtitle: "Full-Stack E-Commerce Store & Order Engine",
    shortDescription: "An end-to-end e-commerce storefront with category filtering, persistent shopping cart, JWT checkout authentication, and atomic SQLite order transactions.",
    fullDescription: "Atelier Goods implements a complete online storefront with live stock tracking, price/category sorting, cart persistence, and server-authoritative order processing. Atomic SQLite transactions verify inventory and compute totals securely on checkout, complete with an authenticated order receipt history.",
    keyFeatures: [
      "Catalog search, category filters, sorting, and live product stock tracking",
      "Atomic SQLite order transactions preventing race-condition overselling",
      "End-to-end API and database transaction test coverage"
    ],
    technologies: ["JavaScript", "Express.js", "SQLite", "JWT Auth", "REST API"],
    category: "Full-Stack Web",
    githubUrl: "https://github.com/phantom-cypher/CodeAlpha_EcommerceStore",
    demoUrl: null,
    isPlaceholder: false,
    featured: false,
    accentColor: "teal",
    completionProgress: 100
  }
];

export const projectCategories = [
  "All",
  "Compilers & EdTech",
  "Security & Real-Time",
  "Full-Stack Web"
];
