// src/data/portfolio.js
// Central data source for Jay Bodra's portfolio

export const personalInfo = {
  name: "Jay Bodra",
  title: "MERN Stack Developer",
  tagline: "Building scalable, secure web applications with clean UI/UX architecture.",
  email: "jaybodra001@gmail.com",
  phone: "+91-9313346030",
  location: "Surat, Gujarat, India",
  linkedin: "https://linkedin.com/in/jay-bodra-05a442217",
  github: "https://github.com/jaybodra001",
  resume: "/with-u-jay-resume.pdf",
  summary:
    "Results-driven MERN Stack Developer with 3+ years of experience in designing and developing scalable web applications. Proficient in MongoDB, Express.js, React.js, and Node.js with strong expertise in REST API development, authentication systems, and performance optimization.",
  stats: [
    { value: "3+", label: "Years Experience" },
    { value: "5+", label: "Projects Shipped" },
    { value: "2", label: "Companies" },
    { value: "8.12", label: "MCA CGPA" },
  ],
};

export const aboutBio = [
  "Hello, I'm <strong>Jay Bodra</strong>. I build elegant, scalable MERN stack applications that don't just look good — they solve real business problems effectively.",
  "I specialise in full-stack development, building robust backends with Node.js and MongoDB while crafting responsive user interfaces with React.js and Next.js.",
  "With strong expertise in REST API development and JWT authentication, I focus on delivering high-quality, performant solutions in fast-paced environments. I also have hands-on experience with mobile development using Ionic + Capacitor.",
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Smt Chandaben Mohanbhai Patel College, Charusat University",
    year: "2023 – 2025",
    cgpa: "8.12 / 10",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Vivekanand College, VNSGU University",
    year: "2020 – 2023",
    cgpa: "7.54 / 10",
  },
];

export const experience = [
  {
    role: "Full Stack Developer",
    company: "ITCode Infotech",
    period: "July 2024 – Present",
    type: "Full-time",
    points: [
      "Develop and maintain scalable MERN stack applications for client-based and product-based systems.",
      "Built and optimized REST APIs with secure JWT authentication & authorization.",
      "Developed key modules for a Residency Management System: resident data, maintenance tracking, gate pass & notifications.",
      "Improved application performance and UI responsiveness for smooth user experience.",
    ],
  },
  {
    role: "Junior Web Developer",
    company: "RightOne",
    period: "Jan 2023 – July 2024",
    type: "Full-time",
    points: [
      "Built responsive web applications using React.js, JavaScript, and PHP.",
      "Developed CRUD-based systems and integrated REST APIs for small business solutions.",
      "Designed user interfaces and handled API integrations for seamless functionality.",
      "Gained deep knowledge of the full-stack development lifecycle.",
    ],
  },
];

export const skills = [
  {
    category: "Frontend",
    icon: "Monitor",
    items: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "jQuery", "HTML", "CSS"],
  },
  {
    category: "Backend",
    icon: "Server",
    items: ["Node.js", "Express.js", "PHP", "Core Java", "REST API", "JWT Auth"],
  },
  {
    category: "Database",
    icon: "Database",
    items: ["MongoDB", "MySQL", "Mongoose"],
  },
  {
    category: "Cloud & DevOps",
    icon: "Cloud",
    items: ["AWS (EC2, S3)", "Docker", "CI/CD", "Linux", "Nginx", "PM2"],
  },
  {
    category: "Tools",
    icon: "Wrench",
    items: ["Git & GitHub", "Postman", "VS Code", "npm", "Chrome DevTools"],
  },
  {
    category: "Mobile",
    icon: "Smartphone",
    items: ["Ionic", "Capacitor", "React Native"],
  },
];

export const projects = [
  {
    title: "Analah Fund Management System",
    description:
      "Stock & investment portfolio management system with inquiry handling, blocked shares management, share transfer automation, and meeting scheduling & tracking.",
    tags: ["Next.js", "Node.js", "Express.js", "MongoDB"],
    live: "https://frontend.analahasset.com/login",
    status: "live",
    type: "Web App",
    role: "Full Stack Developer",
  },
  {
    title: "TradeUnlisted Platform",
    description:
      "A platform for trading unlisted shares with intuitive UI, smooth navigation, and real-time data handling via REST APIs. Focused on performance and secure frontend practices.",
    tags: ["React.js", "REST API", "MERN Stack"],
    live: "https://tradeunlisted.com/",
    status: "live",
    type: "Web App",
    role: "Frontend Developer",
  },
  {
    title: "INOut Residency Management",
    description:
      "Complete residency management platform for residents & admins. Includes gate pass system, staff entry tracking, maintenance modules and real-time API sync across web and mobile.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Ionic", "Capacitor"],
    live: "https://www.inoutnow.com",
    status: "live",
    type: "Web + Mobile App",
    role: "Full Stack Developer",
  },
  {
    title: "Bus Ticket Booking System",
    description:
      "Full-featured ticket reservation platform with user registration, seat selection, secure payment via Azure Pay API, and an admin dashboard for managing buses, routes and bookings.",
    tags: ["PHP", "JavaScript", "jQuery", "Bootstrap", "Azure Pay API", "Gmail API"],
    live: null,
    status: "source",
    type: "Web App",
    role: "Full Stack Developer",
  },
  {
    title: "Employee Management System",
    description:
      "React + PHP system for managing employees via RESTful API endpoints backed by MySQL. Features CRUD operations with a clean UI and Axios-powered API integration.",
    tags: ["React.js", "PHP", "MySQL", "Tailwind CSS", "Axios"],
    live: null,
    status: "source",
    type: "Web App",
    role: "Full Stack Developer",
  },
];

export const certifications = [
  { name: "Java Programming", issuer: "Great Learning" },
  { name: "Introduction to JavaScript", issuer: "Great Learning" },
  { name: "Postman API Fundamentals Student Expert", issuer: "Postman", link: "https://bit.ly/Postman" },
  { name: "React.js for Beginners", issuer: "Simplilearn SkillUp" },
];

export const languages = ["English", "Hindi", "Gujarati"];
