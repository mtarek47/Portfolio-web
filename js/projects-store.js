/**
 * CENTRALIZED PROJECTS DATA STORE
 * Supports client-side persistence (localStorage) for GitHub Pages compatibility
 * Allows adding, editing, deleting, and exporting projects via Admin Panel
 */

const DEFAULT_PROJECTS = [
  {
    id: 'neorek-pos',
    title: 'NEOREK POS Solutions',
    subtitle: 'Cloud & Retail Point of Sale with Offline Sync & Dual Thermal/Barcode Hardware Engine',
    category: 'web enterprise backend',
    categoryLabel: 'Full-Stack / Cloud POS / Hardware',
    role: 'Lead Systems Architect & Full-Stack Developer',
    timeline: '2026',
    heroImage: 'assets/neorek-pos.png',
    github: 'https://github.com/mtarek47/virtual-thermal-printer',
    liveDemo: 'https://pos.neorek.com',
    techStack: ['TypeScript', 'React / Next.js', 'Node.js', 'Offline-First DB', 'ESC/POS Socket (9100)', 'TSPL / ZPL (9101)', 'PostgreSQL', 'WebSockets', 'Hardware Barcode & Scale'],
    architecture: 'Distributed Offline-First Reactive Architecture with TCP Socket & Web-Serial Hardware Integration Layer',
    problem: 'Retail and grocery checkout environments in Bangladesh and emerging markets face frequent internet instability, complex multi-unit pricing (piece vs. fractional weight like grams/kg), slow desktop legacy software, and expensive proprietary receipt/barcode printing hardware.',
    solution: 'Engineered NEOREK POS: an ultra-fast, keyboard-driven web Point-of-Sale platform featuring sub-second barcode/SKU scanning, live weight-scale metric computation, automatic profit-margin protection, offline-first database sync resilience, and an integrated virtual dual-printer suite supporting ESC/POS thermal receipts and TSPL/ZPL barcode labels over TCP and HTTP.',
    keyFeatures: [
      'Fast Billing Counter: Sub-second barcode/SKU lookup, quick unit presets (250g, 500g, 1kg, 2kg, 5kg, 1pc, 4pcs), and hotkey shortcuts (Hold [F4], Resume [F8], Pay & Print [F2], Clear [Esc])',
      'Offline-First Database Synchronization: Seamless continuity during connectivity outages with instant local caching and conflict-free background reconciliation once back online',
      'Dual Hardware Printer Engine: Emulates ESC/POS & Epson ePOS receipt streams on port 9100 and TSPL/ZPL II barcode sticker streams on port 9101, plus macOS CUPS driver integration',
      'Dynamic Profit Margin & Buying Threshold Guard: Real-time calculation of buying cost threshold, potential profit margin (সম্ভাব্য লাভ), and customer loyalty discounts before settlement',
      'Comprehensive Retail Telemetry: Integrated inventory, purchase orders (PO), multi-shift cash reconciliation, supplier ledger, staff RBAC access, and P&L analytics'
    ],
    infrastructure: 'Dockerized microservice deployment with automated CI/CD pipelines, WebSocket telemetry for live printer status, and multi-tenant cloud database partitioning.',
    featured: true
  },
  {
    id: 'weather-prayer',
    title: 'Weather & Prayer Times System',
    subtitle: 'Native Android Application with Jetpack Compose & Real-time Sensor APIs',
    category: 'mobile',
    categoryLabel: 'Android / Kotlin',
    role: 'Lead Android & Architecture Developer',
    timeline: '2026',
    heroImage: 'assets/Weather and prayer.png',
    github: 'https://github.com/mtarek47/Weather_and_prayer',
    liveDemo: '',
    techStack: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'OpenWeather API', 'USGS GeoJSON', 'Coroutines', 'Room DB'],
    architecture: 'Clean Architecture with MVVM, Coroutines, StateFlow, and Repository Pattern',
    problem: 'Users in diverse geographical areas need reliable, real-time meteorological conditions, severe earthquake alerts, interactive Doppler radar imagery, and exact astronomical prayer calculation times without battery drain or redundant background polling.',
    solution: 'Designed an asynchronous reactive Android architecture utilizing Jetpack Compose for the declarative UI layer and Kotlin Coroutines for non-blocking concurrent API queries to OpenWeather, USGS Earthquake services, and astronomical calculation engines.',
    keyFeatures: [
      'Declarative modern UI built 100% in Jetpack Compose with custom astronomical Qibla compass visuals',
      'Real-time earthquake monitoring with USGS GeoJSON telemetry feeds and depth magnitude plotting',
      'Accurate mathematical prayer time algorithms with GPS coordinate geocoding',
      'Windy interactive radar map embedding with hardware-accelerated rendering',
      'Offline caching layer utilizing Room database with cache invalidation policies'
    ],
    infrastructure: 'Containerized CI/CD build matrix using GitHub Actions to verify linting, unit test coverage, and release APK generation.',
    featured: true
  },
  {
    id: 'blood-connect',
    title: 'Blood Connect Emergency Dispatch',
    subtitle: 'Lifesaving Android & AI Emergency Donor Matching Platform',
    category: 'mobile',
    categoryLabel: 'Android / Kotlin / AI',
    role: 'Lead Mobile & AI Developer',
    timeline: '2026',
    heroImage: 'assets/blood_connect.jpg',
    github: 'https://github.com/mtarek47/Blood_connect_app',
    liveDemo: '',
    techStack: ['Kotlin', 'Jetpack Compose', 'Gemini AI', 'Firebase FCM', 'Google Maps API', 'Coroutines'],
    architecture: 'MVVM Architecture with Gemini AI Medical Assistance & Real-Time Proximity Dispatch',
    problem: 'During critical medical emergencies, finding compatible blood donors quickly is life-or-death. Traditional static donor lists are slow and lack live geographical matching, instant delivery alerts, and intelligent triage support.',
    solution: 'Engineered a native Android application in Kotlin and Jetpack Compose integrated with Google Gemini AI for smart health assistance and Firebase Cloud Messaging for sub-second emergency donor broadcast based on live geolocation.',
    keyFeatures: [
      'Gemini AI-powered smart health and emergency medical guidance assistant',
      'Sub-second high-priority FCM push notification broadcast for urgent blood requests',
      'Real-time proximity and blood-group compatibility donor locator on Google Maps',
      'Donor verification lifecycle with secure authentication and privacy protection'
    ],
    infrastructure: 'Firebase Cloud backend with automated CI test runs on pull requests.',
    featured: true
  },
  {
    id: 'cryptimg',
    title: 'Cryptimg: Steganographic Nostr Engine',
    subtitle: 'Compression-Resistant Image Steganography with 2D-DCT & Reed-Solomon FEC',
    category: 'backend enterprise',
    categoryLabel: 'Python / Cryptography / CLI',
    role: 'Creator & Systems Engineer',
    timeline: '2026',
    heroImage: 'assets/cryptimg.png',
    github: 'https://github.com/mtarek47/Cryptimg',
    liveDemo: '',
    techStack: ['Python', '2D-DCT QIM', 'Reed-Solomon FEC', 'Nostr Protocol', 'FastAPI', 'Cryptography'],
    architecture: 'Modular Cryptographic Steganography Engine (Core Algorithm, CLI, REST API, Web UI)',
    problem: 'Censorship and lossy social media pipelines (JPEG compression, WebP re-encoding, aggressive resizing) destroy ordinary LSB-based steganographic payloads and metadata, making censorship-resistant data transport impossible.',
    solution: 'Engineered a production-grade steganographic engine embedding cryptographically signed Nostr events into image transform domains using 2D-DCT Quantization Index Modulation (QIM) paired with Reed-Solomon Forward Error Correction (FEC) for extreme error resilience.',
    keyFeatures: [
      'Robust 2D-DCT QIM frequency-domain payload embedding resistant to lossy compression',
      'Reed-Solomon Forward Error Correction (FEC) surviving aggressive social media transcoding and resizing',
      'Nostr protocol integration for cryptographically signed decentralized event publishing',
      'Complete toolkit: High-performance CLI, FastAPI backend, and interactive Web UI'
    ],
    infrastructure: 'Modular Python architecture with automated test suite for compression resistance thresholds.',
    featured: true
  },
  {
    id: 'ai-riverguard',
    title: 'AI RiverGuard: Satellite & ML Erosion System',
    subtitle: 'Satellite Remote Sensing & Deep Learning for River Erosion & Sand Mining Monitoring',
    category: 'backend enterprise web',
    categoryLabel: 'AI / GIS / Computer Vision',
    role: 'GIS & ML Systems Architect',
    timeline: '2026',
    heroImage: 'assets/ai-riverguard.png',
    github: 'https://github.com/mtarek47/Ai-RiverGurd',
    liveDemo: '',
    techStack: ['Python', 'FastAPI', 'PyTorch U-Net', 'Sentinel-1/2 SAR', 'PostgreSQL + PostGIS', 'React-Leaflet'],
    architecture: 'Satellite Remote Sensing ML Pipeline + GeoSpatial Engine + Interactive GIS Dashboard',
    problem: 'Severe riverbank erosion (Jamuna, Padma, Meghna), illegal sand mining, and river encroachment in Bangladesh displace thousands of families annually, but monitoring has historically relied on slow, manual field surveys.',
    solution: 'Engineered an enterprise GIS and Machine Learning platform combining Sentinel-1 SAR and Sentinel-2 multispectral satellite imagery, PyTorch U-Net water body segmentation, NDWI indices, and PostGIS spatial queries to detect bank shifts and encroachment in real-time.',
    keyFeatures: [
      'PyTorch U-Net deep learning water segmentation & NDWI spectral analysis pipeline',
      'Temporal erosion rate analytics with UTM Zone 45N EPSG:32645 exact metric area projections',
      'Asynchronous satellite image processing queue powered by Celery & Redis',
      'Interactive React-Leaflet GIS dashboard with multi-layer Esri & CartoDB overlays'
    ],
    infrastructure: 'FastAPI microservices with PostGIS spatial indexing and Dockerized Celery background workers.',
    featured: true
  },
  {
    id: 'reels-escape',
    title: 'Reels Escape: Focus & Digital Wellbeing',
    subtitle: 'Privacy-First Android Utility Blocking Short-Form Video Traps in Real-Time',
    category: 'mobile',
    categoryLabel: 'Android / Kotlin',
    role: 'Android Systems Developer',
    timeline: '2026',
    heroImage: 'assets/reels-escape.jpg',
    github: 'https://github.com/mtarek47/Reels_Escape',
    liveDemo: '',
    techStack: ['Kotlin', 'Android Accessibility Service', 'Jetpack Compose', 'Room DB', 'Coroutines'],
    architecture: 'Low-Latency Android Accessibility Telemetry Engine with Zero-Network Privacy Shield',
    problem: 'Short-form addictive video feeds (YouTube Shorts, Instagram Reels, Facebook Reels) cause severe productivity loss and unconscious doom-scrolling habits.',
    solution: 'Engineered an on-device Android utility that runs a low-latency Accessibility Service to detect short-form video UI signatures in real-time, instantly closing the feed and redirecting the user back to focus mode without capturing personal screen content.',
    keyFeatures: [
      'Real-time automated detection and instant neutralization of Reels & Shorts feeds',
      '100% On-Device Privacy Architecture with zero internet permissions required',
      'Customizable deterrence modes, mindfulness delay timers, and focus streak statistics',
      'Minimal battery footprint with optimized Android background event listening'
    ],
    infrastructure: 'Native Android SDK build pipeline with strict privacy audit verification.',
    featured: true
  },
  {
    id: 'ticket-booking-nismp',
    title: 'NISMP: Multi-Modal Transport Booking Platform',
    subtitle: 'National Integrated Smart Mobility Platform for Bus, Train, Launch & Flight',
    category: 'web enterprise backend',
    categoryLabel: 'Enterprise / React 19 / TypeScript',
    role: 'Lead Architect & Full-Stack Developer',
    timeline: '2026',
    heroImage: 'assets/project-enterprise-2.jpg',
    github: 'https://github.com/mtarek47/Ticket-booking',
    liveDemo: '',
    techStack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express.js', 'Prisma ORM', 'PostgreSQL', 'Docker'],
    architecture: 'Decoupled Client-Server Enterprise Architecture: React 19 SPA + Express TypeScript + Prisma ORM',
    problem: 'Commuters and travelers in Bangladesh face fragmented booking experiences across different transportation sectors (Bus, Train, Launch, Flight), lacking a single unified platform with real-time seat locking and instant digital tickets.',
    solution: 'Engineered an enterprise-grade multi-modal transit ticketing platform featuring over 60+ transport management REST endpoints, optimistic seat locking algorithms, digital wallet integrations, and responsive cross-device UI.',
    keyFeatures: [
      'Multi-modal transit booking engine covering nationwide Bus, Rail, River Launch, and Domestic Flights',
      'High-concurrency seat locking mechanism preventing double-booking race conditions',
      'Express.js + TypeScript backend with 60+ REST endpoints and Prisma PostgreSQL ORM',
      'Modern glassmorphic UI built in React 19, Vite, and Tailwind CSS with instant search filters'
    ],
    infrastructure: 'Docker Compose local development orchestration with automated Prisma database migrations.',
    featured: true
  },
  {
    id: 'elearning-platform',
    title: 'Enterprise E-Learning Platform',
    subtitle: 'Java Spring Boot Microservices Architecture with Relational Course Engine',
    category: 'backend enterprise',
    categoryLabel: 'Enterprise / Java',
    role: 'Backend & Database Engineer',
    timeline: '2025',
    heroImage: 'assets/project-enterprise-1.jpg',
    github: 'https://github.com/mtarek47/E-Learning-Platform',
    liveDemo: '',
    techStack: ['Java', 'Spring Boot', 'MySQL', 'Hibernate / JPA', 'Spring Security', 'Docker'],
    architecture: 'Layered Enterprise Architecture (Controller, Service, Repository, DTO) with RBAC',
    problem: 'Educational institutions require scalable course distribution, role-separated management (Student, Instructor, Admin), interactive quiz grading, and progress tracking with high transaction isolation.',
    solution: 'Developed a robust Java Spring Boot backend using Spring Data JPA, Hibernate, and MySQL. Implemented Spring Security with Stateless JWT token authentication and fine-grained method-level security annotations.',
    keyFeatures: [
      'Comprehensive RESTful API endpoints for curriculum management, enrollments, and grading',
      'Stateless JWT authentication with refresh tokens and role-based permissions',
      'Relational schema design with normalized tables, foreign key constraints, and indexing',
      'Transaction-safe course enrollment and automated quiz evaluation pipeline'
    ],
    infrastructure: 'Multi-stage Docker build producing a slim OpenJDK runtime image; automated JUnit 5 tests.',
    featured: true
  },
  {
    id: 'ecommerce-web',
    title: 'SHOP.CO Fashion E-Commerce Platform',
    subtitle: 'Feature-Rich Modern Online Shopping Platform for Fashion Retailers',
    category: 'web',
    categoryLabel: 'Web / Full-Stack',
    role: 'Full-Stack Web Developer',
    timeline: '2026',
    heroImage: 'assets/ecommerce.jpg',
    github: 'https://github.com/mtarek47/SHOP.CO',
    liveDemo: '',
    techStack: ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    architecture: 'Full-Stack Web Architecture with Document-Oriented NoSQL Data Modeling & State Persistence',
    problem: 'Fashion retailers need a fast, visually appealing storefront supporting dynamic product filtering (size, color, price, category), instant cart calculations, and responsive checkout across mobile and desktop.',
    solution: 'Constructed an end-to-end e-commerce platform with rich client-side interactivity, fast catalog search, product detail showcases, and synchronized shopping cart state management.',
    keyFeatures: [
      'Dynamic multi-attribute catalog filtering (price range, style, size, color)',
      'Persistent shopping cart and instant price calculation with promo discount codes',
      'Interactive product review and customer rating system',
      'Fully responsive modern UI optimized for mobile touch shoppers'
    ],
    infrastructure: 'Node.js microservice architecture containerized with Docker and environment-driven configs.',
    featured: false
  }
];

const STORAGE_KEY = 'tarek_portfolio_projects_data_v9';

const ProjectsStore = {
  getProjects() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read projects from localStorage:', e);
    }
    return DEFAULT_PROJECTS;
  },

  getProjectById(id) {
    const projects = this.getProjects();
    return projects.find(p => p.id === id) || null;
  },

  saveProject(project) {
    const projects = this.getProjects();
    const index = projects.findIndex(p => p.id === project.id);
    if (index >= 0) {
      projects[index] = { ...projects[index], ...project };
    } else {
      projects.unshift(project);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    return project;
  },

  deleteProject(id) {
    let projects = this.getProjects();
    projects = projects.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    return projects;
  },

  setProjects(projects) {
    if (Array.isArray(projects)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
      return projects;
    }
    return this.getProjects();
  },

  moveProject(id, direction) {
    const projects = [...this.getProjects()];
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) return projects;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return projects;

    const temp = projects[index];
    projects[index] = projects[targetIndex];
    projects[targetIndex] = temp;

    this.setProjects(projects);
    return projects;
  },

  reorder(fromIndex, toIndex) {
    const projects = [...this.getProjects()];
    if (fromIndex < 0 || fromIndex >= projects.length || toIndex < 0 || toIndex >= projects.length) return projects;
    const [moved] = projects.splice(fromIndex, 1);
    projects.splice(toIndex, 0, moved);
    this.setProjects(projects);
    return projects;
  },

  resetDefaults() {
    localStorage.removeItem(STORAGE_KEY);
    return DEFAULT_PROJECTS;
  },

  exportJSON() {
    return JSON.stringify(this.getProjects(), null, 2);
  },

  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (Array.isArray(parsed)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        return true;
      }
    } catch (e) {
      console.error('Invalid JSON import:', e);
    }
    return false;
  }
};

window.ProjectsStore = ProjectsStore;
