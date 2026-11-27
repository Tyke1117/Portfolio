// Centralized portfolio information for Pari Chudasama
// Tone: Professional structure. Creative chaos. Real work. No fiction.

export const personalInfo = {
  name: 'Pari Chudasama',
  brandName: 'PARI / CHUDASAMA',
  role: 'Developer / AI & ML Enthusiast / Creative Technologist',
  tagline: 'Building things. Breaking things. Occasionally understanding why.',
  bio: "I'm a B.Tech Information Technology student at CHARUSAT University. I explore the sweet spot where backend systems, machine learning, and creative web experiences collide. Somewhere between clean code and creative chaos.",
  aboutLong: "I'm Pari Chudasama, an Information Technology student at CHARUSAT University. I like building software, exploring artificial intelligence, and crafting web and mobile interfaces that feel deliberate.\n\nMy experience spans six months of production React Native mobile development, building full-stack web applications, and researching deep learning for real-time industrial hazard detection.\n\nI believe the fastest way to understand any technology is to build with it, break it, and fix it until it works properly.",
  location: 'Gujarat, India',
  education: 'B.Tech in Information Technology',
  university: 'CHARUSAT (Charotar University of Science and Technology)',
  internship: '6 months React Native experience (Venom Technologies & Runiverse)',
  interests: ['Frontend Engineering', 'Backend Systems', 'Applied AI / ML', 'Workflow Automation', 'Creative Coding'],
  email: 'chudasamapari1109@gmail.com',
  github: 'https://github.com/Tyke1117',
  linkedin: 'https://www.linkedin.com/in/pari-chudasama-b1a938287/',
  availableForOpportunities: true,
};

// Technical Arsenal organized by authentic verified categories
export const techArsenal = [
  {
    category: 'FRONTEND',
    description: 'Interfaces, state & design systems',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'React Native', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    category: 'BACKEND',
    description: 'Server architecture, APIs & persistence',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Firebase'],
  },
  {
    category: 'AI / ML',
    description: 'Models, vision & local inference',
    skills: ['Python', 'Machine Learning', 'Deep Learning', 'Ollama', 'LLM Applications', 'Scikit-Learn'],
  },
  {
    category: 'TOOLS & WORKFLOW',
    description: 'Tooling, versioning & motion',
    skills: ['Git', 'GitHub', 'VS Code', 'Expo', 'Vite', 'GSAP'],
  },
];

// Compact & verified projects
export const projectsData = [
  {
    id: 'encore',
    num: '01',
    category: 'Mobile Event Platform',
    type: 'mobile',
    title: 'Encore – Event Discovery',
    tagline: 'College Community Event Discovery',
    description:
      'A mobile event platform designed for college communities to discover events, explore clubs, register for activities, and access personalized QR-based passes with organizer-side attendance management.',
    technologies: ['React Native', 'Expo', 'Firebase Cloud', 'QR Integration'],
    image: '/images/projects/encore_real.jpg',
    github: 'https://github.com/Tyke1117/Encore',
    status: 'MISSION ACTIVE · 2025',
    featured: true,
  },
  {
    id: 'varuna',
    num: '02',
    category: 'Decision Intelligence',
    type: 'ml',
    title: 'VARUNA – Maritime Intelligence',
    tagline: 'Port Congestion Forecasting & 72h Logistics Planning',
    description:
      'A port-operations decision-support platform combining congestion forecasting and 72-hour planning to help logistics teams anticipate bottlenecks with crane optimization and Gemini Copilot.',
    technologies: ['Machine Learning', 'OR-Tools', 'Google Gemini', 'Python'],
    image: '/images/projects/varuna_real.jpg',
    github: 'https://github.com/Tyke1117/varuna',
    status: 'MISSION ACTIVE · 2025',
    featured: true,
  },
  {
    id: 'dazzle-aura',
    num: '03',
    category: 'Web Platform',
    type: 'web',
    title: 'Dazzle Aura',
    tagline: 'Salon Appointment & Service Management Platform',
    description:
      'A beauty parlour booking platform engineered with a responsive interface, appointment-scheduling logic, and booking-focused user experience.',
    technologies: ['React Native', 'Firebase', 'Mobile Web'],
    image: '/images/projects/dazzle_real.jpg',
    github: 'https://github.com/Tyke1117/Dazzle-Aura',
    status: 'MISSION ACTIVE · 2025',
    featured: true,
  },
  {
    id: 'gtr-r35',
    num: '04',
    category: 'Interactive Automotive Web Experience',
    type: 'web',
    title: 'GT-R R35 Experience',
    tagline: 'Cinematic GSAP Digital Storytelling',
    description:
      'An interactive digital tribute to the Nissan GT-R R35. Focuses on cinematic visual storytelling, choreographed GSAP scroll sequences, smooth Lenis inertia, and physics-driven micro-interactions.',
    technologies: ['Vite', 'JavaScript (ES6+)', 'GSAP', 'Lenis', 'HTML5/CSS3'],
    image: '/images/projects/gtr_real.jpg',
    github: 'https://github.com/Tyke1117',
    status: 'MISSION ACTIVE · 2025',
    featured: true,
  },
];

// 6 Interactive Cards for "A few things about me" with rich editorial magazine details
export const flashcardsData = [
  {
    id: 'card-1',
    num: '01',
    role: 'THE BUILDER',
    front: 'Usually building something.',
    subtitle: 'Turning ideas into functional websites, applications, and experiments.',
    detailHeading: 'From a blank repository to deployed, functional software.',
    description:
      'I learn best when theory is tested against real-world execution. For me, development isn\'t just about syntax—it is about understanding real user problems, crafting resilient architectures, and delivering polished digital products that simply work.',
    personalContext:
      'Information Technology student at CHARUSAT with active production experience in full-stack MERN engineering and cross-platform mobile systems.',
    relatedAreas: ['Full-Stack Web Systems', 'React Native Mobile Apps', 'REST API Architecture', 'Database Schema Modeling'],
    relatedProjects: ['DigiNotes', 'Dazzle Aura', 'GT-R R35 Experience'],
    icon: 'Hammer',
  },
  {
    id: 'card-2',
    num: '02',
    role: 'THE EXPLORER',
    front: 'Curious about what happens behind the UI.',
    subtitle: 'Exploring backend development, APIs, databases, and system architecture.',
    detailHeading: 'Investigating the plumbing beneath the interface.',
    description:
      'While clean interfaces create the first impression, true software reliability lives in the backend plumbing. I am constantly exploring how databases handle query load, how distributed microservices communicate, and how state synchronization remains predictable under high concurrency.',
    personalContext:
      'Hands-on experience developing backend APIs with Node.js and Express.js, document databases via MongoDB, and real-time cloud channels with Firebase.',
    relatedAreas: ['Node.js & Express Architecture', 'MongoDB Aggregation Pipelines', 'Firebase Realtime Services', 'State & Cache Synchronization'],
    relatedProjects: ['DigiNotes Backend', 'Dazzle Aura Services', 'REST API Integrations'],
    icon: 'Compass',
  },
  {
    id: 'card-3',
    num: '03',
    role: 'THE AI ENTHUSIAST',
    front: 'AI is more than a chatbot.',
    subtitle: 'Interested in machine learning, computer vision, LLM applications, and intelligent automation.',
    detailHeading: 'Practical machine intelligence beyond simple prompt wrappers.',
    description:
      'I am fascinated by how artificial intelligence can be woven into everyday computing workflows. Rather than treating AI as a superficial gimmick, I experiment with local language models, vector embeddings, and computer vision pipelines that perform tangible tasks while keeping data private.',
    personalContext:
      'Built PersonaForge (a private behavioral twin using Ollama and Llama 3) and PlacementQuest (gamified interview evaluation via Google Gemini API).',
    relatedAreas: ['Local LLMs & Ollama', 'Gemini API Integrations', 'Scikit-Learn Predictive Regressions', 'Computer Vision Pipelines'],
    relatedProjects: ['PersonaForge', 'PlacementQuest', 'House Price Prediction'],
    icon: 'Sparkles',
  },
  {
    id: 'card-4',
    num: '04',
    role: 'THE CREATIVE SIDE',
    front: 'Functionality matters. So does the feeling.',
    subtitle: 'Creative frontend development, animation, interactive interfaces, and visual storytelling.',
    detailHeading: 'Crafting digital spaces with rhythm, motion, and precision.',
    description:
      'Software should feel responsive, deliberate, and alive. I spend time tuning micro-interactions, smooth scroll physics, typography hierarchy, and easing curves. Good engineering solves the problem; great creative development makes the solution memorable.',
    personalContext:
      'Created the interactive GT-R R35 automotive digital tribute with choreographed GSAP scroll timelines, Lenis smooth inertia, and Swiss editorial styling.',
    relatedAreas: ['GSAP Motion Physics', 'Lenis Smooth Scrolling', 'Swiss Editorial Typography', 'Interactive Canvas & Micro-Interactions'],
    relatedProjects: ['GT-R R35 Experience', 'Interactive Portfolio System'],
    icon: 'Palette',
  },
  {
    id: 'card-5',
    num: '05',
    role: 'THE RESEARCHER',
    front: 'Always asking what happens beneath the surface.',
    subtitle: 'Exploring deep learning and spatial-kinematic vision through research in industrial safety detection.',
    detailHeading: 'Peer-reviewed research into edge computer vision and safety.',
    description:
      'Curiosity often pushes me beyond standard consumer apps into academic investigation. My research explores how real-time computer vision can safeguard industrial factory floors by detecting hazards—such as falls, smoking in hazardous areas, and perimeter breaches—without requiring expensive wearable hardware.',
    personalContext:
      'Co-authored research accepted for presentation at MCT4SD 2026, pairing YOLOv8 object detection with spatial-kinematic trajectory tracking.',
    relatedAreas: ['YOLOv8 Edge Inference', 'Spatial-Kinematic Trajectory Vectors', 'Industrial Workplace Safety', 'OpenCV Video Processing'],
    relatedProjects: ['MCT4SD 2026 Research Paper', 'Industrial Hazard Detection'],
    icon: 'BookOpen',
  },
  {
    id: 'card-6',
    num: '06',
    role: 'THE WORK IN PROGRESS',
    front: 'Learning, experimenting, and becoming better at building things.',
    subtitle: 'Practical experimentation is one of the best ways to understand technology.',
    detailHeading: 'Continuously refining the engineering craft with every commit.',
    description:
      'I don\'t claim to know everything—software engineering is an ever-expanding discipline. What defines my journey is an appetite to dive into unfamiliar documentation, diagnose broken builds, and steadily raise my technical standards with every project.',
    personalContext:
      'B.Tech IT student at CHARUSAT University with 6 months of production React Native internship experience, eager for new collaborative opportunities.',
    relatedAreas: ['Continuous Technical Learning', '6 Months React Native Internship', 'Production Code Reviews', 'Open for Engineering Opportunities'],
    relatedProjects: ['Venom Technologies Internship', 'Runiverse Mobile App'],
    icon: 'Cpu',
  },
];

// Compact Research Data
export const researchData = {
  sectionTitle: 'Research & Publications',
  paperTitle:
    'Real-Time Unwanted Activity and Hazard Detection in Industrial Environments Using Deep Learning and Spatial-Kinematic Vision',
  conference: 'MCT4SD 2026',
  conferenceFullName: 'International Conference on Modern Computing Technologies for Sustainable Development',
  status: 'Accepted for presentation at MCT4SD 2026',
  area: 'Computer Vision & Deep Learning',
  description:
    'Proposes a real-time computer vision framework pairing YOLOv8 object detection with spatial-kinematic trajectory analysis to flag workplace hazards—such as falls, smoking in prohibited zones, and perimeter breaches—without requiring wearable sensors.',
  verifiedTech: ['Python', 'YOLOv8', 'OpenCV', 'Spatial Kinematics', 'Computer Vision'],
  image: '/images/projects/industrial.png',
};

// "Currently Exploring" - Areas of active learning (Zero fake metrics)
export const currentlyExploringData = [
  {
    num: '01',
    area: 'Backend Engineering',
    summary: 'APIs, databases, server-side development, and application architecture.',
    focus: 'REST APIs · Node.js · Express · MongoDB',
  },
  {
    num: '02',
    area: 'Artificial Intelligence',
    summary: 'LLMs, AI-powered applications, and intelligent systems.',
    focus: 'Gemini API · Ollama · Llama 3 · Local Inference',
  },
  {
    num: '03',
    area: 'Machine Learning',
    summary: 'Model development, prediction, and computer vision.',
    focus: 'Scikit-Learn · YOLOv8 · Predictive Pipelines',
  },
  {
    num: '04',
    area: 'Automation',
    summary: 'Workflow automation and agent-based applications.',
    focus: 'Autonomous Scripts · Microservices · CI/CD',
  },
  {
    num: '05',
    area: 'Creative Development',
    summary: 'GSAP, interactive interfaces, animation, and modern frontend experiences.',
    focus: 'GSAP · Lenis · Micro-Interactions · Motion Physics',
  },
  {
    num: '06',
    area: 'Cloud & Deployment',
    summary: 'CI/CD, deployment workflows, and development infrastructure.',
    focus: 'Vercel · Cloud Databases · Build Optimization',
  },
];

export const discoveryQuotes = [
  'Building things. Breaking things. Occasionally understanding why.',
  'Somewhere between clean code and creative chaos.',
  'Curiosity has a habit of becoming another project.',
  'Not everything starts with a plan. Some things start with a "what if?"',
  'An idea has to take shape through real code.',
  'Functionality matters. So does the feeling.',
];

// Structured AI context dossier for external AI queries
export const structuredAiContext = `# PARI CHUDASAMA — PORTFOLIO DOSSIER

## Identity & Background
- Name: Pari Chudasama
- Title: Developer / AI & ML Enthusiast / Creative Technologist
- Education: B.Tech in Information Technology at CHARUSAT University (Charotar University of Science and Technology), Gujarat, India
- Experience: 6 months of production React Native internship experience (Venom Technologies & Runiverse)
- Philosophy: "Building things. Breaking things. Occasionally understanding why."

## Technical Stack (Verified)
- Frontend: HTML5, CSS3, JavaScript (ES6+), React, React Native, Bootstrap, Tailwind CSS
- Backend: Node.js, Express.js, REST APIs, MongoDB, Firebase
- AI / ML: Python, Machine Learning, Deep Learning, Ollama, LLM applications, Scikit-Learn
- Tools & Workflow: Git, GitHub, VS Code, Expo, Vite, GSAP

## Research & Publications
- Paper: "Real-Time Unwanted Activity and Hazard Detection in Industrial Environments Using Deep Learning and Spatial-Kinematic Vision"
- Conference: Accepted for presentation at MCT4SD 2026 (International Conference on Modern Computing Technologies for Sustainable Development)
- Focus: Combining YOLOv8 with spatial-kinematic vector tracking for industrial workplace hazard detection.

## Selected Projects
1. DigiNotes — Full-stack notes and academic resource management platform (MERN Stack, React, Node.js, Express, MongoDB, Firebase).
2. Dazzle Aura — Mobile salon appointment scheduling platform (React Native, Expo, Express, MongoDB, Firebase Auth).
3. GT-R R35 Experience — Interactive automotive showcase with choreographed GSAP motion and smooth Lenis scrolling (Vite, JavaScript, GSAP, Lenis).
4. PersonaForge — Experimental local behavioral twin using local LLMs (Python, Ollama, Llama 3).
5. PlacementQuest — Gamified placement preparation with real-time AI feedback (Gemini API, React, Node.js, MongoDB).
6. House Price Prediction — Supervised regression machine learning model for property valuation (Python, Scikit-Learn, Pandas, NumPy).
7. Car Price Prediction — Predictive vehicle depreciation and valuation model (Python, Scikit-Learn, Random Forest, Flask).

## Contact Information
- Email: chudasamapari1109@gmail.com
- GitHub: https://github.com/Tyke1117
- LinkedIn: https://www.linkedin.com/in/pari-chudasama-b1a938287/
`;
