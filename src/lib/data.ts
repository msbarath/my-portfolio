export const siteConfig = {
  name: "Barath Kumar M S",
  title: "Barath Kumar M S | Frontend Developer",
  description:
    "Frontend Developer and Computer Science Student at Sri Eshwar College of Engineering. Passionate about modern web development, scalable architectures, and creating impactful digital experiences.",
  url: "https://barathkumar.dev",
  email: "barathms0007@gmail.com",
  phone: "+91 9655150590",
  location: "Coimbatore, Tamil Nadu, India",
  github: "https://github.com/msbarath",
  linkedin: "https://linkedin.com/in/barath-kumar-m-s-748b82329",
  resume:
    "https://drive.google.com/file/d/110r6S5N6Qb9-M2I3SAEua7wP1QQI7no0/view",
  githubUsername: "msbarath",
};

export const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const skills = {
  Frontend: [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 80 },
  ],
  Programming: [
    { name: "C", level: 85 },
    { name: "C++", level: 80 },
    { name: "Python", level: 75 },
  ],
  Databases: [
    { name: "MongoDB", level: 70 },
    { name: "Turso", level: 65 },
  ],
  Tools: [
    { name: "GitHub", level: 85 },
    { name: "VS Code", level: 95 },
    { name: "Figma", level: 70 },
    { name: "CapCut", level: 80 },
    { name: "InShot", level: 75 },
    { name: "Canva", level: 85 },
  ],
};

export const currentlyLearning = [
  "Full Stack Development",
  "AWS",
  "Cloud Computing",
];

export const projects = [
  {
    id: 1,
    title: "FitIntel",
    description:
      "A local-first, offline-capable Progressive Web App for intelligent fitness tracking, planning, and progress monitoring. Built with a focus on performance and seamless offline experience.",
    longDescription:
      "FitIntel is a local-first, offline-capable PWA for intelligent fitness tracking, planning, and progress monitoring. Built with Next.js and TypeScript, it delivers a native-app experience in the browser.",
    features: [
      "Workout tracking",
      "Nutrition management",
      "Habit tracking",
      "Analytics dashboard",
      "Achievement system",
      "Offline support",
    ],
    tech: ["Next.js", "TypeScript", "PWA"],
    github: "https://github.com/msbarath?tab=repositories",
    demo: null,
    gradient: "from-cyan-500 via-blue-500 to-purple-600",
    accentColor: "#00E5FF",
    featured: true,
  },
  {
    id: 2,
    title: "FilmLedger",
    description:
      "A MERN stack movie watchlist application with real-time updates, email notifications, and secure user authentication. Integrates TMDB and OMDb APIs for comprehensive movie data.",
    longDescription:
      "FilmLedger is a MERN stack movie watchlist application with real-time updates, email notifications, and secure user authentication. Features TMDB integration with OMDb fallback for comprehensive movie data.",
    features: [
      "Movie search",
      "Watchlists",
      "Journal system",
      "Authentication",
      "Email notifications",
      "TMDB integration",
      "OMDb fallback",
    ],
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/msbarath?tab=repositories",
    demo: null,
    gradient: "from-purple-500 via-pink-500 to-red-500",
    accentColor: "#8B5CF6",
    featured: true,
  },
];

export const achievements = [
  {
    label: "SkillRack Problems",
    value: 1130,
    suffix: "+",
    description: "Problems Solved",
    icon: "code",
    color: "#00E5FF",
  },
  {
    label: "LeetCode Problems",
    value: 100,
    suffix: "+",
    description: "Problems Solved",
    icon: "terminal",
    color: "#3B82F6",
  },
  {
    label: "GitHub Repos",
    value: 10,
    suffix: "+",
    description: "Repositories",
    icon: "github",
    color: "#8B5CF6",
  },
  {
    label: "CGPA",
    value: 7.76,
    suffix: "",
    description: "Academic Score",
    icon: "star",
    color: "#F59E0B",
    decimal: true,
  },
];

export const certifications = [
  {
    title: "Git & GitHub",
    issuer: "LetsUpgrade",
    icon: "git",
    color: "#F05032",
  },
  {
    title: "The Complete Java Programmer: From Scratch to Advanced",
    issuer: "Udemy",
    icon: "java",
    color: "#007396",
  },
  {
    title: "Mastering Data Structures and Algorithms using C and C++",
    issuer: "Udemy",
    icon: "code",
    color: "#A435F0",
  },
  {
    title: "C Programming Training",
    issuer: "IIT Bombay Spoken Tutorial",
    icon: "terminal",
    color: "#00E5FF",
  },
];

export const currentFocus = {
  building: ["Full Stack Projects"],
  learning: ["Full Stack Development"],
  exploring: ["Cloud Computing", "LLM"],
  lookingFor: [
    "Full Stack Internship",
    "Cloud Computing Internship",
  ],
};

export const techBadges = [
  { name: "Next.js", color: "#ffffff" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "React", color: "#61DAFB" },
  { name: "Node.js", color: "#339933" },
  { name: "MongoDB", color: "#47A248" },
  { name: "AWS", color: "#FF9900" },
];
