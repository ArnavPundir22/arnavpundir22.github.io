export const profile = {
  name: 'Arnav Pundir',
  tagline: 'Full-Stack Software Engineer & Applied AI Systems Builder | Lead @ D-Coders Squad',
  location: 'Roorkee, India',
  email: 'arnavp128@gmail.com',
  phone: '+91 70606 75133',
  github: 'https://github.com/ArnavPundir22',
  linkedin: 'https://www.linkedin.com/in/arnav-pundir128ap',
  dcoders: 'https://dcoderssquad.com',
  cvUrl: '/Documents/Arnav_Pundir_Resume.pdf',
  photo: '/images/man1.webp',
  photoAlt: 'Arnav Pundir — AI Engineer & Full Stack Engineer',
  bio: [
    "I am a Full-Stack Software Engineer and Applied AI Systems Builder specializing in real-time web platforms, offline-first architectures, and applied computer vision pipelines. Working across React 19, Next.js 15/16, TypeScript, Node.js, and Python (FastAPI/Flask), I build software backed by empirical testing—spanning biometric verification (BioSecure AI for COER University's 829-student pilot), hospital EHR/ETL infrastructure (COER-HMS migrating 930,631 clinical records), offline-first collaborative sync (ZeroLag with RxDB/Supabase), and ephemeral WebRTC streaming (AuraMeet / NexusStream-RTC). At COER University, I serve as Competitive Coding Lead for D-Coders Squad and achieved Global Rank #70 in Nexus Spring of Code '26 with 17 merged pull requests across 10 external repositories."
  ],
  stats: [
    { value: 18, suffix: '+', label: 'Systems Engineered' },
    { value: 17, suffix: '', label: 'Merged OSS PRs' },
    { value: 2, suffix: '+', label: 'Years Production Code' },
    { value: 5, suffix: '', label: 'Verified Credentials' },
  ],
}

// Ordered list shared across Navbar (desktop & mobile) and About resume selectors
export const resumeProfiles = [
  {
    href: '/Documents/Arnav_Pundir_Resume.pdf',
    icon: 'sparkles',
    title: 'All-Rounder Resume',
    subtitle: 'Full-Stack, Real-Time & Applied AI',
    mobileLabel: 'All-Rounder (Recommended)',
    accent: 'text-emerald-400',
    bgTint: 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20',
  },
  {
    href: '/Documents/Arnav_Pundir_Comprehensive_Resume.pdf',
    icon: 'file',
    title: 'Comprehensive Resume',
    subtitle: 'Full SDE & Institutional Profile',
    mobileLabel: 'Comprehensive Profile',
    accent: 'text-purple-400',
    bgTint: 'bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20',
  },
  {
    href: '/Documents/Arnav_Pundir_FullStack_Resume.pdf',
    icon: 'code',
    title: 'Full-Stack Resume',
    subtitle: 'React, Next.js, Node & APIs',
    mobileLabel: 'Full-Stack Specialization',
    accent: 'text-cyan-400',
    bgTint: 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20',
  },
  {
    href: '/Documents/Arnav_Pundir_AI_Resume.pdf',
    icon: 'brain',
    title: 'AI & Computer Vision',
    subtitle: 'ArcFace, YOLO, Gemini Vision & PyTorch',
    mobileLabel: 'AI & Vision Specialization',
    accent: 'text-blue-400',
    bgTint: 'bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20',
  },
]

export const roles = [
  'AI Engineer & Systems Architect',
  'Full Stack Engineer (React, Next.js, Node)',
  'AI & Full-Stack Systems Engineer',
  'Distributed Systems & WebRTC Architect',
  'Computer Vision & Forensic ML Specialist',
  'Competitive Coding Lead @ D-Coders Squad',
  'Open-Source Security Contributor (NSoC Global Rank #70)',
]

export const experience = [
  {
    title: 'Competitive Coding Lead',
    company: 'D-Coders Squad (COER University)',
    location: 'Roorkee, India',
    period: 'Jan 2025 – Present',
    description: [
      'Direct competitive coding workshops (dynamic programming, graph algorithms, complexity analysis) and student mentorship for D-Coders Squad, the official technical club of COER University.',
      'Organized campus coding competitions (Feb & Sep 2026) and code reviews for COER CSE cohorts, and co-led executive pilot briefings for BioSecure AI before university leadership.',
      'Guide university teams across inter-collegiate hackathons, algorithmic contests, and collaborative software systems projects.'
    ]
  },
  {
    title: 'Freelance Full-Stack Developer',
    company: 'SparkTech Web Solutions • Client & Institutional Systems',
    location: 'Roorkee, India',
    period: 'Jan 2024 – Present',
    description: [
      'Built full-stack COER-HMS EHR portal for COER Ayurveda Hospital (React 19, Express 5, JWT, Bcrypt) across 13 clinical and billing tables, and engineered a streamed Python ETL pipeline migrating 930,631 records (2018–2026) across 21 datasets.',
      'Delivered client web portals and admin dashboards for Sharthi Biotech (under formal SLA/UAT delivery agreement) and Khale Wellness (Next.js 16, React 19, Framer Motion) alongside interactive WebGL showcases (Hotel Pacific, Hotel Sachin).',
      'Optimized React and Vite production builds with route-level code splitting and JSON-LD Technical SEO, verified at 97 Desktop / 96 Mobile Performance and 100 Accessibility / Best Practices / SEO in headless Google Lighthouse.'
    ]
  }
]

export const openSource = [
  {
    role: 'Core Contributor',
    organization: "Nexus Spring of Code (NSoC '26) & GSSoC",
    period: 'Apr 2026 – Sep 2026',
    rank: 'Global Rank #70',
    description: [
      'Attained Global Rank #70 among international contributors in Nexus Spring of Code (NSoC \'26) with 17 merged Pull Requests across 10 external open-source repositories.',
      'Hardened session security by migrating localStorage tokens to rotating HttpOnly cookie pairs (access + refresh with silent refresh) and encrypting PII records at rest with Fernet symmetric cryptography.',
      'Eliminated cross-origin attack vectors through strict CORS enforcement, added Safe Browsing timeout retries and baseline backend tests, and shipped server-side pagination and skeleton loading.'
    ]
  }
]

export const skillCategories = {
  Languages: {
    tag: 'Core Syntax & Logic',
    skills: [
      { name: 'C++', highlight: 'Competitive Programming / STL / DSA', level: 85 },
      { name: 'Python', highlight: 'AI / CV Pipelines, ETL & FastAPI/Flask', level: 92 },
      { name: 'TypeScript', highlight: 'Type-Safe Full-Stack Architecture', level: 88 },
      { name: 'JavaScript (ES6+)', highlight: 'Modern Async, Canvas & Web APIs', level: 90 },
      { name: 'SQL', highlight: 'Relational Schemas, RLS & Query Tuning', level: 82 },
    ]
  },
  'Frontend & 3D': {
    tag: 'Interface Engineering',
    skills: [
      { name: 'React 19 & Next.js 15/16', highlight: 'App Router, Server Actions, SSR & Code Splitting', level: 92 },
      { name: 'Tailwind CSS', highlight: 'Responsive Design Systems & Accessibility', level: 92 },
      { name: 'Three.js / WebGL', highlight: '3D InstancedMesh, Lighting & Shaders', level: 78 },
      { name: 'Framer Motion & GSAP', highlight: 'Physics Gestures & Scroll Choreography', level: 88 },
    ]
  },
  'AI & Computer Vision': {
    tag: 'Intelligent Systems',
    skills: [
      { name: 'InsightFace (ArcFace)', highlight: '512D Embeddings, CPU BLAS & Pose-Gated Drift', level: 90 },
      { name: 'YOLOv8 & OpenCV', highlight: 'Real-Time Detection, Video & Matrix Processing', level: 88 },
      { name: 'Gemini 2.5 & Vision AI', highlight: 'OCR, Multimodal Task & Clinical Parsing', level: 88 },
      { name: 'PyTorch & TensorFlow/Keras', highlight: 'Neural Nets, LSTM Temporal & Spoof Detection', level: 82 },
      { name: 'MediaPipe', highlight: '21-Point Hand, Face & Pose Landmarks', level: 85 },
    ]
  },
  'Backend & Real-Time': {
    tag: 'System Architecture',
    skills: [
      { name: 'Node.js & Express 5', highlight: 'REST APIs, JWT Auth, Helmet & Rate Limiting', level: 88 },
      { name: 'FastAPI & Flask', highlight: 'ML Model Serving, RBAC & Streaming ETL', level: 88 },
      { name: 'WebRTC & Socket.IO', highlight: 'P2P Media Streaming, Captions & Data Channels', level: 84 },
      { name: 'Redis', highlight: 'Pub/Sub Adapter & Ephemeral TTL State', level: 82 },
      { name: 'RxDB (IndexedDB / Dexie)', highlight: 'Offline-First Sync & Leader Election', level: 86 },
    ]
  },
  'Databases & Security': {
    tag: 'Persistence & Auth',
    skills: [
      { name: 'Supabase (pgvector)', highlight: 'PostgreSQL Vector Search & RLS Policies', level: 88 },
      { name: 'PostgreSQL & MongoDB', highlight: 'Relational Modeling, Aggregations & Migrations', level: 84 },
      { name: 'Clerk JWT & NextAuth.js', highlight: 'Session Security, HttpOnly Cookies & RBAC', level: 84 },
      { name: 'Fernet & CORS Hardening', highlight: 'PII Encryption at Rest & Origin Security', level: 82 },
    ]
  },
  'Tools & Infrastructure': {
    tag: 'Workflow & Standards',
    skills: [
      { name: 'Git & GitHub Actions', highlight: 'Open-Source PR Workflows & CI/CD', level: 90 },
      { name: 'Docker & Linux/Bash', highlight: 'Containerized Services & Shell Automation', level: 85 },
      { name: 'Vite & Lighthouse', highlight: 'Chunk Splitting, Technical SEO & 97/100 Audits', level: 92 },
      { name: 'Pytest & Jest/Supertest', highlight: 'Unit Suites (308 Tests) & Stress Testing', level: 84 },
    ]
  }
}

export const skills = {
  Languages: [
    { name: 'C++', level: 85 },
    { name: 'JavaScript', level: 90 },
    { name: 'TypeScript', level: 88 },
    { name: 'Python', level: 92 },
    { name: 'SQL', level: 82 },
    { name: 'HTML/CSS', level: 90 },
  ],
  Frontend: [
    { name: 'React 19', level: 92 },
    { name: 'Next.js 15/16', level: 88 },
    { name: 'Tailwind CSS', level: 92 },
    { name: 'Three.js', level: 78 },
    { name: 'Framer Motion', level: 88 },
    { name: 'RxDB', level: 86 },
  ],
  Backend: [
    { name: 'Node.js / Express', level: 88 },
    { name: 'FastAPI / Flask', level: 88 },
    { name: 'WebRTC / Socket.IO', level: 84 },
    { name: 'Redis', level: 82 },
    { name: 'REST APIs / JWT', level: 88 },
  ],
  Databases: [
    { name: 'PostgreSQL / pgvector', level: 86 },
    { name: 'MongoDB', level: 82 },
    { name: 'MySQL / SQLite', level: 82 },
  ],
  Tools: [
    { name: 'Git & GitHub', level: 90 },
    { name: 'Docker', level: 82 },
    { name: 'Pytest / Jest', level: 84 },
  ],
}

export const projects = [
  {
    id: 3,
    title: 'BioSecure AI — Biometric Attendance & Template Aging Platform',
    description:
      'Automated biometric attendance platform deployed for an official COER University pilot across 829 enrolled students (10 academic programs, 1,000+ attendance logs, plus a dual-gate 30 FPS hostel curfew system). Uses 512D InsightFace ArcFace embeddings with NumPy BLAS (<1.0 ms CPU match) and Supabase pgvector, achieving >98.4% empirical accuracy on 249 test portraits (cos >= 0.40) and cutting 10–15 min roll calls to <900 ms inference. Incorporates a 3D Pose-Gated EWMA Drift Engine (|Yaw| <= 25 deg, |Pitch| <= 20 deg, α = 0.30), Flask RBAC, SMTP drift alerts, 308 unit tests, and a 3,000-op concurrency benchmark.',
    tags: ['Python', 'Flask', 'InsightFace (ArcFace)', 'Supabase (pgvector)', 'PostgreSQL', 'OpenCV'],
    category: 'AI / CV',
    github: 'https://github.com/ArnavPundir22/Face-Attendance-System-Web-Version',
    live: null,
    featured: true,
    badge: 'Official COER University Pilot Run',
    pilotHighlight: 'Deployed in official COER University pilot (829 students, 10 programs, 1,000+ logs) & extended to dual-gate Girls Hostel curfew tracking.',
    image: '/images/insight-attend.webp',
    imageAlt: 'Face Recognition Attendance Web System — BioSecure AI biometric platform interface',
  },
  {
    id: 18,
    title: 'ZeroLag: Offline-First Collaborative Task Architecture',
    description: 'Local-first collaborative PWA built with React 19, TypeScript, and RxDB (IndexedDB via Dexie + multi-tab leader election) for instantaneous local state writes. Synchronizes asynchronously with Supabase PostgreSQL over Realtime channels using operation logs, secured by Clerk JWT and PostgreSQL Row Level Security (RLS), and integrates rate-limited Gemini 2.5 / Vision AI functions for timetable image/spec parsing (91 Performance, 100 A11y/SEO in Lighthouse).',
    tags: ['React 19', 'TypeScript', 'RxDB', 'Supabase (pg)', 'Clerk Auth', 'Gemini Vision'],
    category: 'Full-Stack',
    github: 'https://github.com/ArnavPundir22/ZeroLag',
    live: 'https://zero-lag-utms.vercel.app',
    featured: true,
    image: '/images/ZeroLag.webp',
    imageAlt: 'ZeroLag collaborative project management platform with offline-first architecture',
  },
  {
    id: 17,
    title: 'Occasions — Event Orchestration & Registration Platform',
    description:
      'Full-stack event orchestration and ticketing portal built on Next.js 15, TypeScript, and MongoDB. Features role-based access control (RBAC) via NextAuth.js, debounced search filtering, attendee capacity constraints, and organizer CSV analytics exports.',
    tags: ['Next.js 15', 'TypeScript', 'NextAuth.js', 'MongoDB', 'Tailwind CSS'],
    category: 'Full-Stack',
    github: 'https://github.com/ArnavPundir22/Occassions',
    live: 'https://occassions.vercel.app',
    featured: true,
    image: '/images/occassions.webp',
    imageAlt: 'Occasions event management dashboard, tracking registrants, event capacity limits, and CSV export functionality.',
  },
  {
    id: 1,
    title: 'AuraMeet (NexusStream-RTC) — Ephemeral P2P Video Suite',
    description:
      'Peer-to-peer WebRTC video conferencing and collaboration platform powered by Node.js, Express, Socket.IO, and Redis pub/sub adapters. Enforces ephemeral room lifecycles via Redis TTL keys (3600s) and hash cleanup that purge chat/session state on disconnect, backed by Helmet security headers, express-rate-limit (100 req / 15 min), live speech captions, Air Draw canvas collaboration, and Jest/Supertest CI.',
    tags: ['Node.js', 'Express', 'WebRTC', 'Socket.IO', 'Redis'],
    category: 'Full-Stack',
    github: 'https://github.com/ArnavPundir22/BaatCheet',
    live: 'https://nexusstream-rtc.onrender.com',
    featured: true,
    image: '/images/AuraMeet.webp',
    imageAlt: 'AuraMeet / NexusStream-RTC Real-Time Video Chat App interface showing ephemeral video streams and chat.',
  },
  {
    id: 2,
    title: 'TraceAI — Multi-Camera Forensic Surveillance Intelligence',
    description:
      'Multi-camera surveillance prototype exploring real-time person tracking and trajectory reconstruction across camera feeds. Combines YOLOv8 detection with InsightFace facial embeddings to associate and visualize subject appearances over time.',
    tags: ['Python', 'FastAPI', 'YOLOv8', 'InsightFace', 'OpenCV'],
    category: 'AI / CV',
    github: 'https://github.com/ArnavPundir22/TraceAI-Intelligent-Missing-Person-Suspect-Tracking-System',
    live: null,
    featured: true,
    image: '/images/TraceAI.webp',
    imageAlt: 'TraceAI forensic surveillance intelligence platform multi-camera tracking interface',
  },
  {
    id: 4,
    title: 'SevaSetu — Service Booking & Scheduling Portal',
    description:
      'Full-stack service discovery and scheduling prototype built with React.js, Tailwind CSS, and a Python/Flask REST API, structured for category search, calendar slot booking, and responsive provider views.',
    tags: ['React.js', 'Flask', 'Tailwind CSS', 'REST API', 'Python'],
    category: 'Full-Stack',
    github: 'https://github.com/ArnavPundir22/SevaSetu',
    live: null,
    featured: true,
    image: '/images/sevasetu.webp',
    imageAlt: 'SevaSetu — Service Booking Platform dashboard with calendar and map',
  },
  {
    id: 5,
    title: 'Traffic Analysis System — Aerial Computer Vision Engine',
    description:
      'A real-time aerial computer vision engine leveraging YOLOv8 and OpenCV for automated vehicle detection, multi-class flow classification, and lane density analytics. Generates structured vehicle frequency reports for urban traffic planning.',
    tags: ['Python', 'YOLOv8', 'OpenCV', 'TensorFlow'],
    category: 'AI / CV',
    github: 'https://github.com/ArnavPundir22/Traffic_analysis-system',
    live: null,
    featured: true,
    image: '/images/traffic-analysis.webp',
    imageAlt: 'Traffic Analysis System — aerial highway view with AI vehicle detection bounding boxes',
  },
  {
    id: 6,
    title: 'DocBot — AI Documentation Assistant',
    description:
      'Summarizes web documentation and answers natural language questions using the Gemini API. Built with PyQt5 GUI, handling live content extraction and NLP-based Q&A.',
    tags: ['Python', 'PyQt5', 'Gemini API', 'NLP'],
    category: 'AI / NLP',
    github: 'https://github.com/ArnavPundir22/DocBot',
    live: null,
    featured: true,
    image: '/images/docbot.webp',
    imageAlt: 'DocBot — AI Documentation Assistant with chat interface and code panels',
  },
  {
    id: 7,
    title: 'Anti-Spoofing System',
    description:
      'Real-time liveness detection using OpenCV and TensorFlow/YOLOv8 to prevent spoofing attacks in facial authentication systems. Detects printed photos and screen replays.',
    tags: ['Python', 'TensorFlow', 'YOLOv8', 'OpenCV'],
    category: 'AI / CV',
    github: 'https://github.com/ArnavPundir22/Anti-Spoofing-',
    live: null,
    featured: false,
    image: '/images/anti-spoofing.webp',
    imageAlt: 'Anti-Spoofing System — real face verified vs printed photo rejected',
  },
  {
    id: 8,
    title: 'Air-Mouse — Gesture Control',
    description:
      'Controls the mouse with hand gestures — no physical device needed. Uses MediaPipe hand landmark detection and Python for real-time cursor control, click, and scroll actions.',
    tags: ['Python', 'MediaPipe', 'OpenCV', 'PyAutoGUI'],
    category: 'AI / CV',
    github: 'https://github.com/ArnavPundir22/Air-Mouse',
    live: null,
    featured: false,
    image: '/images/air-mouse.webp',
    imageAlt: 'Air-Mouse — hand gesture control with MediaPipe landmark tracking',
  },
  {
    id: 9,
    title: 'Maya — Desktop Voice Assistant',
    description:
      'Python-based AI voice assistant with system and media control. Built with PyQt5 GUI, speech recognition, and text-to-speech for hands-free PC interaction.',
    tags: ['Python', 'PyQt5', 'Speech Recognition', 'TTS'],
    category: 'AI / NLP',
    github: 'https://github.com/ArnavPundir22/Maya-Personal-Desktop-Voice-Assistant',
    live: null,
    featured: false,
    image: '/images/devin-assistant.webp',
    imageAlt: 'Maya — Desktop Voice Assistant with audio waveform and GUI',
  },
  {
    id: 10,
    title: 'ASL Translator',
    description:
      'Real-time American Sign Language translator extracting MediaPipe face, pose, and hand landmarks classified with a TensorFlow/Keras LSTM temporal network, paired with automated webcam dataset collection and a Streamlit interface.',
    tags: ['Python', 'MediaPipe', 'TensorFlow/Keras', 'LSTM'],
    category: 'AI / CV',
    github: 'https://github.com/ArnavPundir22/ASL-translator',
    live: null,
    featured: false,
    image: '/images/asl-translator.webp',
    imageAlt: 'ASL Translator — hand sign recognition using MediaPipe landmarks and LSTM network',
  },
  {
    id: 11,
    title: 'Voice2Code — Codio',
    description:
      'AI-powered tool that converts spoken programming instructions into executable code in real time. Bridges voice interface with code generation using NLP pipelines.',
    tags: ['Python', 'NLP', 'Speech Recognition', 'Code Gen'],
    category: 'AI / NLP',
    github: 'https://github.com/ArnavPundir22/Voice2Code-Codio',
    live: null,
    featured: false,
    image: '/images/voice2code.webp',
    imageAlt: 'Voice2Code — microphone audio waveform transforming into code',
  },
  {
    id: 12,
    title: 'Emotion Music App',
    description:
      'Plays songs based on the user\'s detected emotion using DeepFace and PyQt5. Webcam-based mood detection with intelligent audio selection for personalized music playback.',
    tags: ['Python', 'DeepFace', 'PyQt5', 'OpenCV'],
    category: 'AI / CV',
    github: 'https://github.com/ArnavPundir22/EmotionMusicApp',
    live: null,
    featured: false,
    image: '/images/emotion-music.webp',
    imageAlt: 'Emotion Music App — face emotion detection connected to music visualization',
  },
  {
    id: 13,
    title: 'SHEro - Smart Women Safety App',
    description:
      'Web app for real-time location sharing and SOS triggering. Built with Flask backend, integrates maps and instant alert systems for emergency response.',
    tags: ['Flask', 'JavaScript', 'Maps API', 'Python'],
    category: 'Full-Stack',
    github: 'https://github.com/ArnavPundir22/SHEro-Smart-Women-Safety-App',
    live: null,
    featured: false,
    image: '/images/women-safety.webp',
    imageAlt: 'Smart Women Safety App — map with SOS alert and safety perimeter',
  },
  {
    id: 14,
    title: 'Surgical Tool Detection',
    description:
      'YOLO-based detection of surgical instruments in laparoscopy videos. Supports real-time inference on medical video streams for operating room assistance.',
    tags: ['Python', 'YOLOv8', 'OpenCV', 'Medical AI'],
    category: 'AI / CV',
    github: 'https://github.com/ArnavPundir22/Surgical-Tool-Detection-in-laparoscopy-video',
    live: null,
    featured: false,
    image: '/images/surgical-tool.webp',
    imageAlt: 'Surgical Tool Detection — laparoscopy view with YOLO bounding boxes',
  },
  {
    id: 15,
    title: 'Air-Kalam',
    description: 'Hand gesture-controlled whiteboard pen. Use hand gestures to write and draw without a mouse or drawing pad, simply by moving fingers in front of the camera.',
    tags: ['Web App', 'Vercel'],
    category: 'Full-Stack',
    github: 'https://github.com/ArnavPundir22/Air-Kalam-',
    live: 'https://air-kalam-7w7q.vercel.app/',
    featured: false,
    image: '/images/air-kalam.webp',
    imageAlt: 'Air-Kalam — hand gesture drawing with colorful glowing trails on virtual whiteboard',
  },
  {
    id: 16,
    title: 'GitHub City',
    description: 'Visualize any GitHub user\'s repository portfolio as a living, breathing 3D city — where every building is a repo and every window is a commit. Features realistic skyscraper geometry and commit-driven window lighting.',
    tags: ['React.js', 'Three.js', 'Vite', 'GitHub API'],
    category: 'Full-Stack',
    github: 'https://github.com/ArnavPundir22/GitHub-City',
    live: 'https://arnavpundir22.github.io/GitHub-City/',
    featured: true,
    image: '/images/github-city.webp',
    imageAlt: 'GitHub City — 3D skyscraper city visualization of GitHub repositories',
  },
]

export const projectCategories = ['All', 'AI / CV', 'Full-Stack', 'AI / NLP']

export const education = [
  {
    degree: 'Bachelor of Technology — Computer Science & Engineering',
    institution: 'COER University',
    location: 'Roorkee, India',
    period: '2024 – 2028',
    current: true,
    description: 'Focused on AI, computer vision, full-stack development, and software engineering. Building production-grade projects alongside academics.',
  },
  {
    degree: 'Senior Secondary — PCM (Class XII)',
    institution: 'Atal Utkrisht Gov. Inter College',
    location: 'Roorkee, India',
    period: '2022 – 2024',
    current: false,
    description: 'Physics, Chemistry, Mathematics stream with strong foundation in analytical thinking.',
  },
  {
    degree: 'Secondary School (Class X)',
    institution: 'Montfort Sen. Sec. School',
    location: 'Roorkee, India',
    period: '2020 – 2022',
    current: false,
    description: 'Completed foundational studies with a strong interest in science and technology.',
  },
]

export const certifications = [
  {
    title: 'GirlScript Summer of Code 2026 — Accepted (Contributor / Mentee)',
    issuer: 'GirlScript Summer of Code (GSSoC)',
    badge: 'github',
    description: 'Accepted in GSSoC 2026 Open Source Track as Contributor / Mentee (Apr–Sep 2026 cycle), collaborating with maintainers across production repositories.',
    color: '#ec4899',
    verificationUrl: 'https://gssoc.girlscript.org/profile/9d938472-12fc-4980-bbdb-ee3f137552f0',
  },
  {
    title: 'Nexus Spring of Code 2026 — Global Rank #70',
    issuer: 'Nexus Spring of Code (NSoC)',
    badge: 'github',
    description: "Completed NSoC '26 open-source program (Apr–Sep 2026 cycle), authoring 17 merged Pull Requests across 10 external repositories to achieve Global Rank #70.",
    color: '#8b5cf6',
    verificationUrl: 'https://drive.google.com/drive/folders/1Y9uOCb0bdL6XBZF77tvt6ZTIpuessB5h',
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'Google',
    badge: 'google',
    description: 'Foundational concepts of large language models, generative AI applications, and responsible AI practices.',
    color: '#4285F4',
    verificationUrl: 'https://drive.google.com/file/d/1OUU8nCSkueaeqoJyA0rbvZGWvDGdsPbs/view?usp=drive_link',
  },
  {
    title: 'Prompt Engineering with GitHub Copilot',
    issuer: 'GitHub',
    badge: 'github',
    description: 'AI-assisted development workflows, effective prompt engineering, and productivity with Copilot in real codebases.',
    color: '#6e40c9',
    verificationUrl: 'https://drive.google.com/file/d/1wjDyDttna5Z6ThdY7aGrTEk_trS5SV69/view?usp=drive_link',
  },
  {
    title: 'Azure AI Vision',
    issuer: 'Microsoft Learn',
    badge: 'microsoft',
    description: 'Object detection, OCR, face recognition, and deployment of AI vision solutions on Azure cloud.',
    color: '#00a4ef',
    verificationUrl: 'https://learn.microsoft.com/en-us/users/arnavpundir-7070/achievements?tab=tab-learning-paths',
  },
]

export const faqData = [
  {
    id: 1,
    category: 'Engineering Philosophy',
    question: "What are Arnav Pundir's core areas of technical expertise and engineering philosophy?",
    answer: "Arnav Pundir is a Full-Stack Software Engineer and Applied AI Systems Builder working across React 19, Next.js 15/16, TypeScript, Node.js, and Python (FastAPI/Flask). He focuses on evidence-backed engineering—combining local-first IndexedDB architectures, ephemeral WebRTC media rooms, hospital ETL/EHR systems (COER-HMS), and real-time computer vision (BioSecure AI)—while verifying builds through automated tests and Google Lighthouse audits (96–97 Performance, 100 Accessibility/SEO)."
  },
  {
    id: 2,
    category: 'Biometrics & Computer Vision',
    question: 'What is BioSecure AI and how does its face recognition architecture function?',
    answer: 'BioSecure AI is an automated biometric attendance platform deployed in an official COER University pilot across 829 enrolled students (10 academic programs, 1,000+ attendance logs, and a dual-gate 30 FPS hostel curfew system). It extracts 512-dimensional InsightFace ArcFace embeddings matched via sub-millisecond CPU BLAS dot-product operations (<1.0 ms) and Supabase pgvector, achieving >98.4% empirical recognition across 249 test portraits (cos >= 0.40) and cutting 10–15 min roll calls to <900 ms inference. A 3D Pose-Gated EWMA Drift Engine (|Yaw| <= 25 deg, |Pitch| <= 20 deg, alpha = 0.30) handles template aging alongside Flask RBAC, SMTP drift alerts, 308 unit tests, and a 3,000-op concurrency stress benchmark.'
  },
  {
    id: 3,
    category: 'Local-First Architecture',
    question: 'How does ZeroLag achieve zero server-roundtrip reactivity for local-first applications?',
    answer: 'ZeroLag (zero-lag-utms.vercel.app) persists mutations locally in client-side IndexedDB via RxDB (Dexie storage) and multi-tab leader election within a React 19 and TypeScript architecture, rendering state updates locally without waiting on network roundtrips. Background sync communicates with Supabase PostgreSQL via operation logs and Realtime channels, protected by Clerk JWT verification and PostgreSQL Row Level Security (RLS), alongside rate-limited Vercel serverless Gemini 2.5 / Vision AI functions for timetable image/spec parsing.'
  },
  {
    id: 4,
    category: 'Community Leadership',
    question: 'What leadership and community engineering roles has Arnav Pundir held?',
    answer: 'Arnav serves as the Competitive Coding Lead at D-Coders Squad, the official technical club of COER University (Jan 2025 – Present). In this role, he directs competitive coding contests (Feb & Sep 2026) and DSA/system-design workshops (dynamic programming, graph algorithms, complexity analysis) for COER CSE students, conducts code reviews, and co-led executive pilot briefings for the BioSecure AI platform before senior university leadership.'
  },
  {
    id: 5,
    category: 'Academics & Honors',
    question: 'What academic background, competitive programming ratings, and honors does Arnav Pundir hold?',
    answer: "Arnav is pursuing a Bachelor of Technology in Computer Science & Engineering (2024–2028) at COER University, Roorkee. In open-source software, he achieved Global Rank #70 in Nexus Spring of Code 2026 (NSoC '26) with 17 merged Pull Requests across 10 external repositories and was selected for GirlScript Summer of Code 2026 (GSSoC '26). He ranks in the top 15.6% globally on LeetCode with 350+ solved problems and holds verified credentials from Microsoft Learn Azure AI Vision, Google Cloud, and GitHub."
  },
  {
    id: 6,
    category: 'Machine Learning & Systems',
    question: 'What machine learning, deep learning, and computer vision systems has Arnav built?',
    answer: 'Across AI, computer vision, and full-stack clinical data systems, Arnav has built BioSecure AI (512D ArcFace biometric attendance + 3D Pose-Gated EWMA drift), GlucoTrack AI (Gemini 1.5/2.0 Flash Vision 7-segment glucometer OCR with ADAG eA1c and Time-In-Range analytics), COER-HMS (streamed Python ETL migrating 930,631 hospital records across 21 datasets), TraceAI (YOLOv8 + InsightFace multi-camera tracking), Anti-Spoofing (liveness detection), Traffic Analysis (YOLOv8 flow estimation), Air-Mouse & Air-Kalam (MediaPipe gesture interfaces), ASL Translator (MediaPipe landmark + TensorFlow/Keras LSTM sequence classification), and Surgical Tool Detection.'
  },
  {
    id: 7,
    category: 'Production Architecture Stack',
    question: "What full-stack and cloud technologies form Arnav's production architecture stack?",
    answer: "Arnav's production stack encompasses React 19, Next.js 15/16, TypeScript, Tailwind CSS, Three.js/WebGL, and Framer Motion on the frontend; Node.js, Express 5, FastAPI, Flask, Socket.IO, WebRTC, and Redis (TTL 3600s pub/sub) on the backend; PostgreSQL, Supabase pgvector, MongoDB, SQLite, and RxDB (IndexedDB) for persistence; and Clerk JWT, PostgreSQL RLS, rotating HttpOnly cookies, Fernet encryption, strict CORS, Helmet, and Docker for security and deployment."
  },
  {
    id: 8,
    category: 'Career & Contact',
    question: 'How can engineering recruiters, collaborators, and clients get in touch with Arnav?',
    answer: 'Arnav is available for Software Engineering, Full-Stack Developer, and Applied AI Engineer internships across India (NCR, remote, or relocation). Based in Roorkee, Uttarakhand, India (IST, UTC+5:30), recruiters can reach him via email at arnavp128@gmail.com, phone at +91 70606 75133, LinkedIn at linkedin.com/in/arnav-pundir128ap, GitHub at github.com/ArnavPundir22, or download his All-Rounder, Comprehensive, Full-Stack, and AI resumes directly from this portfolio.'
  },
]
