/**
 * Single Source of Truth for Portfolio Content (DRY / Data-Driven)
 * To add new projects or certificates in the future, simply append an object
 * to the respective array below — the UI, 3D carousel, and modals adapt automatically.
 */

export const PROFILE_DATA = {
  name: "Esraa Tamer Nagah",
  shortName: "Esraa",
  tagline: "Engineering intelligent systems, immersive web experiences, and precision hardware.",
  roles: [
    "Flutter Mobile Developer",
    "Software & Web Developer",
    "Odoo Developer",
    "AI & Computer Vision Enthusiast",
    "Embedded & Hardware Builder"
  ],
  stats: [
    { label: "Projects Built", value: "5+", icon: "rocket" },
    { label: "Verified Certs", value: "6", icon: "award" },
    { label: "Training Hours", value: "210+", icon: "clock" }
  ],
  contact: {
    email: "esraa37tamer@gmail.com",
    github: "https://github.com/esraa37tamer",
    githubHandle: "github.com/esraa37tamer",
    linkedin: "https://www.linkedin.com/in/esraatamernagah/",
    linkedinHandle: "linkedin.com/in/esraatamernagah"
  }
};

export const SKILLS_DATA = [
  {
    category: "Mobile & Web Development",
    accent: "#38bdf8",
    items: ["Flutter & Dart", "Python", "Odoo", "PHP / Laravel", "HTML5 & CSS3", "JavaScript (ES6+)", "SQL & Databases"]
  },
  {
    category: "AI & Cybersecurity",
    accent: "#a855f7",
    items: ["Machine Learning", "Audio Classification", "HCIA-AI V4.0", "HCIA-Security V4.0", "AI for Business"]
  },
  {
    category: "Hardware & Embedded",
    accent: "#10b981",
    items: ["Digital & Analog Circuits", "Sensors & Actuators", "Signal Processing", "Control Systems", "Prototyping"]
  }
];

export const PROJECTS_DATA = [
  {
    id: "ai-sound-analysis",
    title: "AI Sound Analysis",
    category: "Artificial Intelligence",
    description: "Intelligent audio classification pipeline that analyzes and categorizes acoustic signals using machine learning models.",
    image: "projects/sound classifying",
    tags: ["Python", "AI / ML", "Audio DSP"],
    mediaType: "linkedin",
    url: "https://www.linkedin.com/posts/esraatamernagah_happy-to-share-that-ive-just-completed-activity-7367282767195185152-cB1U?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEKL1ZwB_0l3s_RfExJOEjOaZ6MGLpOU9P4",
    actionLabel: "View LinkedIn Post",
    accent: "#38bdf8"
  },
  {
    id: "siren-circuit",
    title: "Siren Circuit",
    category: "Electronics & Hardware",
    description: "Custom analog/digital electronic alarm circuit engineered for reliable acoustic frequency modulation and alert signaling.",
    image: "projects/siren circuit.png",
    tags: ["Circuit Design", "Oscillators", "Hardware"],
    mediaType: "drive-video",
    url: "https://drive.google.com/file/d/1EOuLRPRsfJs9bIqp4c95uf9PHgrcXBL9/view?usp=sharing",
    embedUrl: "https://drive.google.com/file/d/1EOuLRPRsfJs9bIqp4c95uf9PHgrcXBL9/preview",
    actionLabel: "Watch Demo",
    accent: "#f43f5e"
  },
  {
    id: "water-level-detection",
    title: "Water Level Detection",
    category: "Embedded & Sensors",
    description: "Automated fluid-level sensing system with real-time threshold indicators for overflow prevention and tank monitoring.",
    image: "projects/water detector",
    tags: ["Sensors", "Automation", "Electronics"],
    mediaType: "drive-video",
    url: "https://drive.google.com/file/d/1wRAoxaCB__rhPe6AexmqEuXTSmqMYfuR/view?usp=drivesdk",
    embedUrl: "https://drive.google.com/file/d/1wRAoxaCB__rhPe6AexmqEuXTSmqMYfuR/preview",
    actionLabel: "Watch Demo",
    accent: "#06b6d4"
  },
  {
    id: "traffic-light-control",
    title: "Traffic Light Control System",
    category: "Control Systems",
    description: "Timed multi-intersection traffic signal controller built with deterministic state-machine logic and LED indicators.",
    image: "projects/traffic light.jpg",
    tags: ["State Logic", "Timing Circuits", "Control"],
    mediaType: "drive-video",
    url: "https://drive.google.com/file/d/1EOTl2W9yqpFmveJhRZJtD0p9mazubxbU/view?usp=sharing",
    embedUrl: "https://drive.google.com/file/d/1EOTl2W9yqpFmveJhRZJtD0p9mazubxbU/preview",
    actionLabel: "Watch Demo",
    accent: "#f59e0b"
  },
  {
    id: "sun-tracker",
    title: "Sun Tracker without Arduino",
    category: "Pure Analog Robotics",
    description: "Autonomous solar-tracking mechanism using pure analog comparators and LDR sensors — zero microcontrollers required.",
    image: "projects/sun tracker.jpg",
    tags: ["Analog", "LDR Sensors", "Solar"],
    mediaType: "drive-video",
    url: "https://drive.google.com/file/d/1Ec0naXU6NTqB8vJ5NZ8CRz4jctgkigH7/view?usp=sharing",
    embedUrl: "https://drive.google.com/file/d/1Ec0naXU6NTqB8vJ5NZ8CRz4jctgkigH7/preview",
    actionLabel: "Watch Demo",
    accent: "#10b981"
  }
];

/**
 * All 6 verified certificates from /certificates/
 * Each has custom glowColors [primary, secondary, tertiary] matching the certificate's artwork
 * so the 3D Carousel aura dynamically shifts as you browse!
 */
export const CERTIFICATES_DATA = [
  {
    id: "nti-ai-business",
    title: "AI For Business",
    issuer: "ITIDA & NTI",
    date: "August 2025",
    details: "120 Hours • Score: 90.5%",
    image: "certificates/Screenshot 2025-09-11 175630.png",
    glowColors: ["#ef4444", "#0284c7", "#1e3a8a"]
  },
  {
    id: "huawei-hcia-ai",
    title: "HCIA-AI V4.0 Course",
    issuer: "Huawei ICT Academy",
    date: "August 2025",
    details: "Artificial Intelligence Certification",
    image: "certificates/HCIA-AI.png",
    glowColors: ["#dc2626", "#f59e0b", "#fb7185"]
  },
  {
    id: "huawei-hcia-security",
    title: "HCIA-Security V4.0 Course",
    issuer: "Huawei ICT Academy",
    date: "August 2025",
    details: "Cybersecurity & Network Defense",
    image: "certificates/photo.png",
    glowColors: ["#b91c1c", "#94a3b8", "#f43f5e"]
  },
  {
    id: "mindset-php-laravel",
    title: "PHP Laravel Track",
    issuer: "Mindset Training",
    date: "Sep 2024",
    details: "90 Hours • Full-Stack Backend",
    image: "certificates/Israa Tamer_page-0001.jpg",
    glowColors: ["#8b5cf6", "#6366f1", "#ec4899"]
  },
  {
    id: "alx-aice",
    title: "AI Career Essentials (AiCE)",
    issuer: "ALX Africa",
    date: "July 2024",
    details: "8-Week AI Augmented Program",
    image: "certificates/Certificate for ALX AiCE - Al career Essentials - 7th July 2024.jpg",
    glowColors: ["#10b981", "#06b6d4", "#3b82f6"]
  },
  {
    id: "hp-life-interviewing",
    title: "Resume Writing & Job Interviewing",
    issuer: "HP LIFE & HP Foundation",
    date: "May 2024",
    details: "Career & Professional Development",
    image: "certificates/HP write a job or interview_page-0001.jpg",
    glowColors: ["#0ea5e9", "#38bdf8", "#818cf8"]
  }
];
