import { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  personal: {
    name: "Rayhan Alam Towhid",
    designation: "Software Engineer | Problem Solver | Curious Learner",
    secondaryTitles: [
      "Backend Developer & Engineer",
      "Full Stack Developer (Next.js & MERN)",
      "CSE Undergraduate @ BAIUST",
      "BAIUST CSE Fest Champion 2025"
    ],
    avatarUrl: "/profile.jpg",
    tagline: "Driven Computer Science student and aspiring Software Engineer dedicated to solving complex challenges and building scalable, impactful applications.",
    shortBio: "BSc in CSE student at BAIUST. Champion of BAIUST CSE Fest 2025 and Top 10 Finalist at Technovation 2025 National Hackathon.",
    location: "Cumilla, Bangladesh (Available Worldwide for Remote & Onsite)",
    email: "rayhanalamtowhid@gmail.com",
    status: "Available for New Opportunities",
    resumeDownloadPath: "/Rayhan_Alam_Towhid_Resume.pdf",
  },

  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/Rayhan4741",
      icon: "Github",
      username: "@Rayhan4741"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/rayhan18-cse-baiust/",
      icon: "Linkedin",
      username: "rayhan18-cse-baiust"
    },
    {
      name: "Twitter / X",
      url: "https://twitter.com",
      icon: "Twitter",
      username: "@rayhan_dev"
    },
    {
      name: "Facebook",
      url: "https://facebook.com",
      icon: "Facebook",
      username: "rayhan.alam.towhid"
    }
  ],

  about: {
    summary: "Driven Computer Science student and aspiring Software Engineer with a strong foundation in algorithms, C/C++, JavaScript, Node.js, and databases. Strong background in competitive programming, high-pressure hackathons, and full-stack product development.",
    journey: "My journey in computer science began with algorithmic problem solving and writing clean, structured code in C, C++, and Python. Progressing through coursework and self-directed engineering, I discovered my deep passion for web architectures, scalable backend services, and modern JavaScript environments like Node.js and Next.js. I've actively put my skills to the test in high-pressure competitive environments—winning Champion at the 2025 BAIUST CSE Fest and placing as a Top 10 Finalist in the prestigious Technovation 2025 National Hackathon. Today, I continue to build robust full-stack applications and explore modern cloud technologies.",
    workEnjoyed: "I enjoy building scalable backend architectures, designing optimized database schemas (MongoDB, MySQL, PostgreSQL), and crafting snappy, accessible web frontends with Next.js and TailwindCSS. From writing concurrency-safe RESTful APIs to containerizing services with Docker and deploying to Vercel and Netlify, I love seeing ideas turn into reliable digital products.",
    hobbies: [
      {
        title: "Playing Football",
        description: "Active football player on weekends. It sharpens team coordination, tactical discipline, and agility under pressure.",
        icon: "Trophy"
      },
      {
        title: "Travelling & Exploring",
        description: "Exploring new places and scenic landscapes, discovering fresh perspectives and recharging creative energy.",
        icon: "Camera"
      },
      {
        title: "Gaming & Simulations",
        description: "Strategy and simulation gaming that tests reflexes, resource management, and strategic foresight.",
        icon: "Cpu"
      },
      {
        title: "Reading Books & Running",
        description: "Reading literature and staying physically fit through regular running for mental focus and continuous learning.",
        icon: "BookOpen"
      }
    ],
    personality: [
      "Curious Problem Solver: Methodical approach to isolating algorithmic bottlenecks and architecting clean solutions.",
      "Adaptable & Resilient: Proven ability to deliver in fast-paced hackathons and collaborative team projects.",
      "Collaborative Leadership: Active in leading team discussions, organizing coding meetups, and sharing knowledge.",
      "Lifelong Learner: Constantly upgrading capabilities in emerging cloud patterns, AI tooling, and systems programming."
    ]
  },

  skills: {
    frontend: [
      { name: "Next.js", level: 92, experience: "2+ Years", color: "from-blue-500 to-indigo-500" },
      { name: "React.js", level: 90, experience: "2+ Years", color: "from-cyan-400 to-blue-500" },
      { name: "TailwindCSS", level: 94, experience: "2+ Years", color: "from-teal-400 to-emerald-500" },
      { name: "HTML5 & CSS3", level: 98, experience: "3+ Years", color: "from-orange-400 to-red-500" },
      { name: "JavaScript (ES6+)", level: 94, experience: "3+ Years", color: "from-yellow-400 to-amber-500" }
    ],
    backend: [
      { name: "Node.js", level: 92, experience: "2+ Years", color: "from-emerald-500 to-green-600" },
      { name: "Express.js", level: 94, experience: "2+ Years", color: "from-slate-400 to-slate-600" },
      { name: "Firebase Backend", level: 86, experience: "1.5 Years", color: "from-amber-400 to-orange-500" },
      { name: "Docker Containerization", level: 80, experience: "1 Year", color: "from-blue-500 to-cyan-500" },
      { name: "RESTful API Architecture", level: 95, experience: "2+ Years", color: "from-indigo-400 to-purple-500" }
    ],
    databases: [
      { name: "MongoDB", level: 90, experience: "2+ Years", color: "from-green-500 to-emerald-600" },
      { name: "MySQL / SQL", level: 88, experience: "2+ Years", color: "from-sky-500 to-blue-600" },
      { name: "Firebase Firestore", level: 85, experience: "1.5 Years", color: "from-amber-400 to-orange-500" },
      { name: "PostgreSQL", level: 84, experience: "1.5 Years", color: "from-blue-600 to-indigo-700" }
    ],
    tools: [
      { name: "Git & GitHub", level: 95, experience: "3+ Years", color: "from-orange-500 to-red-600" },
      { name: "Linux OS", level: 88, experience: "2+ Years", color: "from-yellow-500 to-amber-600" },
      { name: "Vercel & Netlify Deployment", level: 94, experience: "2+ Years", color: "from-slate-200 to-slate-400" },
      { name: "Figma UI/UX", level: 82, experience: "1.5 Years", color: "from-pink-500 to-purple-500" },
      { name: "C / C++ Programming", level: 90, experience: "3+ Years", color: "from-blue-600 to-slate-700" },
      { name: "Python", level: 86, experience: "2+ Years", color: "from-yellow-400 to-blue-500" }
    ]
  },

  education: [],

  experience: [],

  achievements: [
    {
      title: "Champion - 2025",
      event: "BAIUST CSE Fest",
      location: "Comilla, BD",
      description: "Awarded 1st place in the university-wide CSE Fest for engineering an innovative, high-impact software project."
    },
    {
      title: "Top 10 Finalist - 2025",
      event: "Technovation 2025 National Hackathon",
      location: "Dhaka, BD",
      description: "Ranked among the top 10 national finalists competing in a high-intensity hackathon among university engineering teams from across the country."
    }
  ],

  projects: [
    {
      id: "virtual-queue",
      name: "Virtual Queue - Smart Queue Management Platform",
      tagline: "Real-time remote token and queue management SaaS platform for banks, hospitals, and public offices.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      category: "Full Stack & Real-Time SaaS",
      techStack: ["Next.js 15", "TypeScript", "TailwindCSS", "Express 5", "MongoDB", "Redis", "Socket.io"],
      briefDescription: "A full-stack, real-time remote token and queue management platform built for banks, hospitals, and public offices with live Socket.IO tracking, kiosk displays, and multi-interface dashboards.",
      liveLink: "https://virtual-queue-alpha.vercel.app/",
      clientRepoLink: "https://github.com/Rayhan4741/Virtual-Queue",
      overview: "Virtual Queue eliminates physical waiting lines by letting citizens and customers book remote queue tokens from anywhere. It features a Customer Web Application with live Socket.IO queue tracking and routing, plus dedicated interfaces for organizations, service counters, and kiosk displays.",
      challenges: [
        "Synchronizing live queue token positions and counter transitions across customer devices, kiosks, and staff dashboards in real time.",
        "Calculating accurate wait-time estimates when service durations vary across different counters and organization types.",
        "Supporting multi-interface workflows cleanly within a unified monorepo architecture."
      ],
      solutions: [
        "Built event-driven Socket.IO channels backed by Redis and MongoDB for instant token status updates across all connected clients.",
        "Implemented Exponential Moving Average (EMA) wait-time estimation to dynamically adapt to counter throughput.",
        "Structured clean workspace separation between the Next.js App Router frontend and Express 5 backend API."
      ],
      futurePlans: [
        "Add SMS and push notification alerts when a customer's token is next in line.",
        "Introduce AI-based peak-hour demand forecasting for organization administrators.",
        "Expand multilingual kiosk accessibility support."
      ]
    },
    {
      id: "salonbook",
      name: "SalonBook - Luxury Salon Booking Platform",
      tagline: "Modern web application for luxury salon treatment discovery, real-time appointment booking, and Stripe payments.",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      category: "Full Stack & Booking",
      techStack: ["Next.js 14", "React", "TypeScript", "TailwindCSS", "Better Auth", "Axios"],
      briefDescription: "A high-aesthetic web application for salon treatment discovery, real-time appointment scheduling, and verified Stripe Checkout payments built for clientele and salon administrators.",
      liveLink: "https://salon-book-client-kappa.vercel.app",
      clientRepoLink: "https://github.com/Rayhan4741/SalonBook-Client",
      overview: "SalonBook streamlines luxury wellness and salon reservations with an intuitive treatment catalog, stylist and time-slot selection, secure authentication via Better Auth, and integrated Stripe Checkout payment verification.",
      challenges: [
        "Handling secure session management and role-based access between salon customers and administrators.",
        "Keeping booking availability consistent between the client UI and backend server."
      ],
      solutions: [
        "Integrated Better Auth with typed API clients via Axios for reliable session and role verification.",
        "Designed modular Next.js 14 App Router pages with instant toast feedback and responsive TailwindCSS layouts."
      ],
      futurePlans: [
        "Add automated appointment reminders and calendar sync.",
        "Introduce loyalty points and membership tier packages."
      ]
    },
    {
      id: "agri-bangla",
      name: "AgriBangla (কৃষিবাংলা) - Smart Farming Assistant",
      tagline: "Bangla-first MERN stack agricultural guidance app with Gemini AI crop diagnosis and market price tracking.",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      category: "AI & MERN Stack",
      techStack: ["MongoDB", "Express.js", "React", "Node.js", "Google Gemini AI", "TypeScript"],
      briefDescription: "A Bangla-first agricultural guidance web application for farmers in Bangladesh featuring Gemini-powered AI crop advice, leaf photo disease diagnosis, and TCB market price tracking.",
      liveLink: "https://github.com/Rayhan4741/Agri-Bangla",
      clientRepoLink: "https://github.com/Rayhan4741/Agri-Bangla",
      overview: "AgriBangla empowers farmers in Bangladesh with accessible, Bangla-first digital tools. It includes কৃষকবন্ধু AI grounded in an agricultural knowledge base with streaming Bangla replies, Gemini Vision leaf photo diagnosis, and up-to-date TCB market prices.",
      challenges: [
        "Grounding AI agricultural responses in verified local knowledge so farmers receive accurate, actionable guidance in Bangla.",
        "Processing leaf photos reliably to suggest possible crop diseases and field checks."
      ],
      solutions: [
        "Integrated Google Gemini via the Express backend with knowledge-base grounding and numbered citations.",
        "Built a vision-assisted diagnosis flow that returns up to three possible causes with practical field-check steps."
      ],
      futurePlans: [
        "Add offline-first caching for rural areas with intermittent connectivity.",
        "Integrate localized weather alerts and seasonal planting calendars."
      ]
    },
    {
      id: "fit-log",
      name: "FitLog - Workout Library & Training Planner",
      tagline: "Dark-themed gym companion for browsing exercises, building daily workout plans, and tracking weekly progress.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
      featured: false,
      category: "Frontend & Web App",
      techStack: ["Next.js 14", "React 18", "TypeScript", "TailwindCSS"],
      briefDescription: "A fast, dark-mode gym companion where users browse an exercise library, inspect step-by-step lift instructions, and lock up to 5 lifts into their daily training plan.",
      liveLink: "https://heroic-smakager-5d0de9.netlify.app/",
      clientRepoLink: "https://github.com/Rayhan4741/fit-log",
      overview: "FitLog provides lifters with a focused, distraction-free workout library. Users can browse a responsive 1/2/3-column grid fed from the FitLog API, view detailed exercise specs and instructions, and manage their daily plan and saved workouts.",
      challenges: [
        "Keeping workout selection and daily plan management snappy without cluttering the gym-floor UI.",
        "Handling API loading states and detail-page navigation cleanly across mobile and desktop screens."
      ],
      solutions: [
        "Built with Next.js 14 App Router and TypeScript for fast page transitions and predictable state management.",
        "Designed a high-contrast dark interface with TailwindCSS and clear 5-lift daily plan caps."
      ],
      futurePlans: [
        "Add personal record (PR) history charts and rest-timer notifications.",
        "Support custom workout routine sharing."
      ]
    },
    {
      id: "studiospace",
      name: "StudioSpace - Creative Studio Booking Platform",
      tagline: "All-in-one studio rental and creative workspace booking platform connecting creators with premium production spaces.",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      category: "Full Stack & Marketplace",
      techStack: ["Next.js", "React", "TypeScript", "TailwindCSS", "Node.js", "MongoDB", "Stripe API"],
      briefDescription: "A modern creative space reservation platform enabling photographers, videographers, and artists to discover, filter, and instantly book production studios with real-time slot scheduling and secure payment processing.",
      liveLink: "https://studiospace-client-zaj7.vercel.app/",
      clientRepoLink: "https://github.com/Rayhan4741/studiospace-client",
      overview: "StudioSpace was developed to remove the manual friction of booking professional photo, video, and audio studios. It features an interactive space discovery map, hourly slot reservation calendars, host listing management, high-resolution media galleries, and instant booking confirmations.",
      challenges: [
        "Managing complex hourly booking schedules to eliminate double-booking across variable host operating hours and weekend buffers.",
        "Ensuring fast client-side rendering and responsive image galleries with multiple high-resolution 4K studio interior photos.",
        "Structuring flexible role-based access control (RBAC) separating studio Hosts, Creators/Renters, and Platform Admins."
      ],
      solutions: [
        "Designed an atomic slot reservation engine with optimistic locking to guarantee that temporary holds expire automatically if payment is not completed within 10 minutes.",
        "Leveraged Next.js Image optimization with responsive blur-up placeholders and WebP delivery, decreasing initial view payload by 65%.",
        "Constructed JWT session middleware with granular permission scopes for studio listing verification and host payout settlements."
      ],
      futurePlans: [
        "Introduce a virtual 360-degree interactive studio tour using WebGL/Three.js.",
        "Add an integrated equipment add-on rental checkout (lighting kits, cinema cameras, audio rigs).",
        "Automate smart pricing recommendations for hosts based on peak booking demand and local seasonal trends."
      ]
    },
    {
      id: "bazar-obostha",
      name: "Bazar Obostha - Commodity Price Intelligence",
      tagline: "Real-time crowdsourced commodity price tracking and market intelligence platform for consumers in Bangladesh.",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
      featured: true,
      category: "Web App & Data Intelligence",
      techStack: ["Next.js", "React", "TailwindCSS", "Node.js", "Express.js", "MongoDB", "Chart.js"],
      briefDescription: "A community-driven market intelligence platform designed to track, compare, and visualize daily prices of essential kitchen commodities across different local bazars, promoting consumer price transparency.",
      liveLink: "https://bazar-obostha.vercel.app/",
      clientRepoLink: "https://github.com/Rayhan4741/bazar-obostha",
      overview: "Bazar Obostha empowers everyday consumers by breaking price information asymmetry. Users can check current prices for essentials like rice, oil, onions, and vegetables, view historical 30-day price trend graphs, report abnormal price spikes, and find nearby bazars offering fair pricing.",
      challenges: [
        "Preventing spam and manipulated price submissions from distorting authentic market averages.",
        "Rendering interactive historical price comparison charts smoothly on low-bandwidth mobile devices.",
        "Normalizing varying commodity units (kg, liter, dozen, hali) across regional markets into comparable standard baselines."
      ],
      solutions: [
        "Implemented a statistical outlier detection filter (Interquartile Range - IQR) combined with community upvoting to automatically flag suspect submissions.",
        "Utilized Chart.js with canvas hardware acceleration and debounced data windowing for silky-smooth 60fps graph interactions.",
        "Built a centralized unit conversion engine that normalizes traditional local measurement metrics into standard metric units before computing city-wide price indexes."
      ],
      futurePlans: [
        "Integrate SMS and WhatsApp alerts for significant price changes on tracked household staples.",
        "Develop AI predictive pricing models to forecast seasonal commodity inflation based on historical agricultural yield patterns.",
        "Add bilingual localized Bengali voice search for accessible queries by non-technical elder shoppers."
      ]
    }
  ]
};
