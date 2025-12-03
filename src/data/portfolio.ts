export const personalInfo = {
  name: "Esandha Dilpahan Vithanage",
  title: "Senior Software Engineer",
  subtitle: "Java & Spring Boot backend engineer — FinTech & digital wallets · APIs · scalable systems",
  email: "esandhavithanage@gmail.com",
  phone: "+94 715 244 801",
  location: "Malabe, Sri Lanka",
  linkedin: "https://www.linkedin.com/in/esandhavithanage",
  github: "https://github.com/Esandhavithanage",
};

export const aboutText = `Self-motivated Senior Software Engineer experienced in designing scalable backend systems with Java and Spring Boot. Led development of digital wallet solutions and banking integrations, and I mentor teams to deliver quality software. Committed to continuous learning, performance, and clean engineering.`;

export const skills = {
  backend: [
    { name: "Java", level: 95 },
    { name: "Spring Boot", level: 92 },
    { name: "Oracle DB", level: 88 },
    { name: "MySQL", level: 85 },
    { name: "MongoDB", level: 80 },
    { name: "REST APIs", level: 93 },
  ],
  mobile: [
    { name: "Android", level: 75 },
    { name: "React Native", level: 70 },
  ],
  frontend: [
    { name: "JavaScript", level: 80 },
    { name: "HTML/CSS", level: 85 },
    { name: "Bootstrap", level: 78 },
  ],
  other: [
    { name: "CI/CD", level: 82 },
    { name: "Python", level: 70 },
    { name: "C/C++", level: 72 },
    { name: "PHP", level: 68 },
  ],
};

export const experiences = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Ideahub (PVT) LTD",
    period: "Oct 2023 — Present",
    description: "Led DFCC digital wallet development; designed and implemented API integrations with JustPay & LankaPay; improved CI/CD pipelines and mentored junior developers.",
    technologies: ["Java", "Spring Boot", "Oracle", "REST APIs", "CI/CD"],
  },
  {
    id: 2,
    title: "Software Engineer",
    company: "Ideahub (PVT) LTD",
    period: "Oct 2022 — Oct 2023",
    description: "Developed performance fixes for HNB digital banking platform; implemented transaction processing features and profile management systems.",
    technologies: ["Java", "Spring", "Oracle", "Microservices"],
  },
  {
    id: 3,
    title: "Associate Software Engineer",
    company: "Ideahub (PVT) LTD",
    period: "Apr 2022 — Oct 2022",
    description: "Backend development for banking applications; executed data migrations and core-banking integrations; built RESTful APIs.",
    technologies: ["Java", "Spring Boot", "MySQL", "REST APIs"],
  },
];

export const projects = [
  {
    id: 1,
    title: "DFCC ONE — Digital Wallet",
    description: "Comprehensive digital wallet solution with backend APIs, Oracle database integration, and payment gateway connections with JustPay & LankaPay.",
    technologies: ["Java", "Spring Boot", "Oracle", "REST APIs"],
    category: "Backend",
    github: "#",
    demo: "#",
  },
  {
    id: 2,
    title: "HNB Digital Layer & HNB SOLO",
    description: "Digital banking platform featuring transaction processing, profile management, performance optimization, and database migrations.",
    technologies: ["Java", "Spring", "Oracle", "Microservices"],
    category: "Backend",
    github: "#",
    demo: "#",
  },
  {
    id: 3,
    title: "S-ChainX — Product Transparency App",
    description: "Mobile application enabling users to scan product QR codes for supply chain transparency and product authenticity verification.",
    technologies: ["React Native", "JavaScript", "Node.js"],
    category: "Mobile",
    github: "#",
    demo: "#",
  },
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
