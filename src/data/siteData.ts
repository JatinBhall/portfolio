export interface ExperienceItem {
  badge: string
  company: string
  role: string
  period: string
  description: string
  highlights: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  score: string
}

export const SITE_DATA = {
  firstName: "Jatin",
  fullName: "Jatin Bhall",
  heroSubtitle: "Full-Stack (MERN) & React / Next.js Developer",
  email: "jatinbhall36111@gmail.com",
  location: "Mohali, Chandigarh",
  avatar: "/images/3-modified.jpg",
  aboutPhoto: {
    src: "/images/about-portrait.jpeg",
    alt: "Jatin Bhall sitting by a mountain river",
    position: "object-[center_36%]",
  },
  resumeUrl: "/documents/Jatin_Bhall_Associate_Software_Engineer.pdf",
  resumeFileName: "Jatin-Bhall-Resume.pdf",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/jatin-bhall-50715520a/",
    email: "mailto:jatinbhall36111@gmail.com",
    // Add github / twitter URLs here whenever ready
    github: "https://github.com/JatinBhall",
    twitter: "",
  },
  homeSkills: [
    "Next.js",
    "React.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Redux",
    "Redis",
    "Tailwind CSS",
    "GraphQL",
    "REST APIs",
    "Supabase",
    "MySQL",
    "Docker",
    "Webhooks",
  ],
  aboutSkills: [
    "MERN Stack",
    "Next.js",
    "React.js",
    "Node.js",
    "Express.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Redux",
    "Context API",
    "Tailwind CSS",
    "HTML5 & CSS3",
    "jQuery",
    "MongoDB",
    "Supabase (PostgreSQL)",
    "MySQL",
    "Firebase",
    "GraphQL",
    "RESTful APIs",
    "Redis",
    "Docker",
    "Webhooks",
    "Git & GitHub",
    "Bitbucket",
    "Postman",
    "Jira",
    "DSA",
  ],
  aboutBio:
    "Full-Stack & Frontend Software Developer with 2.5+ years of hands-on experience at DigiMantra and Sookshum Labs building scalable web applications and high-performance microservices. Equally comfortable architecting pixel-perfect React, Next.js, TypeScript, and Redux interfaces or engineering Node.js, Express.js, MongoDB, PostgreSQL, REST, and GraphQL backend workflows, collaborating directly with US clients and cross-functional teams.",
  experiences: [
    {
      badge: "DM",
      company: "DigiMantra",
      role: "Frontend / Full Stack Developer",
      period: "Jan 2026 – Aug 2026",
      description:
        "Architected high-scale web modules and a responsive React, TypeScript & Redux Agent Web App for a major US ISP platform, alongside Node.js and Express.js service layers integrating MongoDB and relational databases across 20+ REST and GraphQL microservices.",
      highlights: [
        "Architected and developed high-scale web modules for a major US Internet Service Provider (ISP) platform managing multi-brand service distribution.",
        "Built a modular, responsive Agent Web Application using React, TypeScript, and Redux with streamlined client-side state handling.",
        "Designed and maintained Node.js and Express.js service layers and middleware, integrating MongoDB and relational databases across 20+ REST and GraphQL microservices.",
        "Engineered efficient backend query patterns and schema validations to minimize payload sizes, optimize server-side response times, and translate US stakeholder requirements into production releases.",
      ],
    },
    {
      badge: "SL",
      company: "Sookshum Labs, Mohali",
      role: "Frontend Developer",
      period: "Sep 2023 – Sep 2025",
      description:
        "Built scalable web applications and responsive landing interfaces using Next.js (App Router), React, TypeScript, Tailwind CSS, and Supabase (PostgreSQL), integrating RESTful APIs and LemonSqueezy payments while optimizing for Core Web Vitals.",
      highlights: [
        "Built scalable web applications and responsive landing interfaces using Next.js (App Router), React, TypeScript, Tailwind CSS, and Supabase (PostgreSQL).",
        "Integrated RESTful APIs and third-party payment gateways (LemonSqueezy), using Postman for thorough endpoint verification and testing.",
        "Partnered with UI/UX designers to implement pixel-perfect, cross-browser responsive interfaces tuned for Core Web Vitals and low latency.",
        "Maintained clean, reusable codebases through peer code reviews, pair programming, modular component structuring, and Git/GitHub sprint workflows.",
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution:
        "Maharaja Agrasen Institute of Management and Technology, Jagadhri, Haryana",
      period: "2021 – 2023",
      score: "71%",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution:
        "Maharishi Markandeshwar University, Mullana, Haryana",
      period: "2018 – 2021",
      score: "78%",
    },
  ] as EducationItem[],
  coreTechStack: [
    "Next.js",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "TypeScript",
    "Tailwind CSS",
    "GraphQL",
    "Supabase",
  ],
  footer: {
    copyrightYear: "2026",
    copyrightLabel: "Jatin Bhall",
  },
};
