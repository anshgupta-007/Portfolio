import lusip from "../assets/lusip.jpg";
import studyNotion from "../assets/study-notion.jpg";
import gymWebsite from "../assets/gym-website.jpg";

export const profile = {
  email: "anshguptahoney@gmail.com",
  github: "https://github.com/anshgupta-007",
  linkedin: "https://www.linkedin.com/in/anshgupta007/",
  leetcode: "https://leetcode.com/u/_CodeNova_",
};

export const experiences = [
  {
    company: "Handshake AI",
    role: "AI Training Contributor (Freelance)",
    detail: "Remote",
    period: "Jul 2026 – Present",
    description:
      "Design software engineering tasks to evaluate large language models. Run each task across multiple models and review the generated code for correctness.",
    initials: "H",
    brand: "handshake",
    current: true,
  },
  {
    company: "Samsung Research Institute",
    role: "Software Development Engineer Intern",
    detail: "Noida, Uttar Pradesh",
    period: "Jan – Jun 2026",
    description:
      "Built a Java service layer for Android that saved the engineering team 20+ hours a week. Created an XML interface to run and inspect device API tests.",
    initials: "S",
    brand: "samsung",
  },
  {
    company: "ShoutRank",
    role: "Full Stack Developer Intern",
    detail: "Remote",
    period: "Jun – Aug 2025",
    description:
      "Built 20+ REST APIs in Node.js and Express for job listings and company questionnaires. Added JWT authentication, real-time notifications, and in-app chat using WebSockets.",
    initials: "SR",
    brand: "shoutrank",
  },
];

export const featuredProject = {
  name: "CodeTest - Coding Platform",
  role: "Code Tester",
  description:
    "A coding contest platform with browser-based solutions, Java, Python, C++, and JavaScript judging, sample and hidden test cases, and live leaderboards.",
  tags: ["React", "TypeScript", "Spring Boot", "Docker"],
  source: `${profile.github}/Code-Contest-Platform-CodeTest`,
  demo: "https://codetest-anshgupta.vercel.app/",
};

export const projects = [
  {
    name: "LNMIIT Internship Portal",
    description:
      "A portal for students to apply, faculty to post projects, and administrators to manage applications for LNMIIT’s summer internship program.",
    tags: ["React", "Express", "MySQL"],
    image: lusip,
    source: `${profile.github}/LUSIP-Internship-Portal`,
    demo: "https://lusip.lnmiit.ac.in/",
  },
  {
    name: "StudyNotion",
    description:
      "An online learning platform where instructors create courses and students browse and learn from them.",
    tags: ["React", "Node.js", "MongoDB"],
    image: studyNotion,
    source: `${profile.github}/StudyFinal`,
    demo: "https://study-final.vercel.app/",
  },
  {
    name: "Gym Website",
    description:
      "A fitness website for browsing exercises and finding workouts by body part.",
    tags: ["React", "Material UI"],
    image: gymWebsite,
    source: `${profile.github}/GYM`,
    demo: "https://gym-mwebsite.vercel.app/",
  },
];

export const skillGroups = [
  {
    name: "Languages",
    skills: ["Java", "C++", "C", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    name: "Frameworks & platforms",
    skills: ["React", "Node.js", "Express", "Spring Boot", "Spring MVC", "Android SDK"],
  },
  {
    name: "Databases",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    name: "APIs & architecture",
    skills: ["REST APIs", "WebSockets", "Microservices", "JWT", "OAuth 2.0", "RBAC"],
  },
  {
    name: "Developer tools",
    skills: ["Git", "Docker", "Linux", "Postman", "Gradle", "Android Studio"],
  },
  {
    name: "AI & language models",
    skills: ["LLM evaluation", "Prompt engineering", "Code review"],
  },
];
