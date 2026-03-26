export const personalInfo = {
  name: "Appugouda B Patil",
  initials: "AP",
  role: "AWS Solutions Architect",
  bio: "Lead AWS Cloud Solutions Architect with 18+ years of IT experience and 6+ years designing and delivering AWS-native solutions. Expert in cloud migration, serverless and event-driven architectures, multi-region DR, and FinOps-led optimization. Trusted advisor for well-architected framework-aligned solutions.",
  email: "appugouda.architect@gmail.com",
  phone: "+91-7019432993",
  location: "Bengaluru, India",
  socials: {
    linkedin: "https://linkedin.com/in/appugouda-b-patil",
    github: "https://github.com/appugouda-architect",
  },
};

export interface Skill {
  name: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skills: SkillCategory[] = [
  {
    title: "Architecture",
    skills: [
      { name: "Microservices", icon: "aws" },
      { name: "Serverless", icon: "aws" },
      { name: "Event-Driven", icon: "javascript" },
      { name: "Multi-Region DR", icon: "aws" },
      { name: "Zero Trust Security", icon: "aws" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "RESTful APIs", icon: "javascript" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "DynamoDB", icon: "aws" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "AWS", icon: "aws" },
      { name: "Docker", icon: "docker" },
      { name: "Terraform", icon: "terraform" },
      { name: "GitHub Actions", icon: "github" },
      { name: "CloudWatch", icon: "aws" },
      { name: "Jira", icon: "jira" },
      { name: "Nginx", icon: "nginx" },
    ],
  },
  {
    title: "Design",
    skills: [
      { name: "Responsive Design", icon: "figma" },
      { name: "Design Systems", icon: "figma" },
      { name: "Prototyping", icon: "figma" },
    ],
  },
];

export interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export const experiences: Experience[] = [
  {
    role: "AWS Solutions Architect / Consultant",
    company: "Freelance",
    period: "Dec 2023 – Present",
    bullets: [
      "Architecting cloud-native solutions for enterprise clients across multiple verticals",
      "Designing serverless and event-driven architectures using AWS Lambda, EventBridge, and SQS",
      "Implementing multi-region disaster recovery solutions with RTO < 15 minutes",
      "Leading FinOps initiatives achieving 35% cost optimization on AWS infrastructure",
      "Conducting Well-Architected Framework reviews and implementing best practices",
    ],
  },
  {
    role: "Technical Architect",
    company: "Goavega Software Solutions",
    period: "May 2017 – Nov 2023",
    bullets: [
      "Led technical architecture for enterprise e-commerce and identity verification platforms",
      "Designed microservices architecture serving 2M+ daily active users",
      "Implemented event-driven workflows processing 500K+ events daily",
      "Mentored team of 15+ engineers on cloud best practices and DevOps methodologies",
      "Reduced infrastructure costs by 40% through strategic use of serverless and reserved instances",
    ],
  },
  {
    role: "Technology Specialist",
    company: "Calpion Software Tech",
    period: "Mar 2013 – May 2017",
    bullets: [
      "Spearheaded migration of legacy systems to AWS cloud infrastructure",
      "Designed and implemented RESTful APIs serving mobile and web applications",
      "Led performance optimization initiatives reducing response times by 60%",
      "Implemented CI/CD pipelines using Jenkins and GitHub Actions",
      "Collaborated with product teams to define technical requirements and roadmaps",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "Mindtree Ltd",
    period: "Jun 2007 – Nov 2011",
    bullets: [
      "Developed enterprise Java applications for banking and finance clients",
      "Led development of modular software components reducing code duplication by 30%",
      "Implemented database optimization strategies improving query performance by 50%",
      "Participated in Agile sprints and mentored junior developers",
      "Contributed to ISO 27001 compliance documentation and implementation",
    ],
  },
];

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export const education: Education = {
  degree: "Master of Computer Applications (MCA)",
  institution: "BMS College of Engineering, Bengaluru",
  period: "2004 – 2007",
};

export interface Project {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live: string;
}

export const projects: Project[] = [
  {
    title: "EduTech Identity Verification System",
    description:
      "AI-powered identity verification platform for educational institutions. Features include document OCR, liveness detection, and face matching with 99.5% accuracy. Handles 50K+ verifications daily with serverless architecture.",
    tags: ["AWS", "Serverless", "AI/ML", "DynamoDB", "React"],
    github: "https://github.com/appugouda-architect",
    live: "#",
  },
  {
    title: "Serverless Data Integration Workflow",
    description:
      "Enterprise data integration platform connecting 20+ external APIs. Event-driven architecture using EventBridge and SQS. Automated data transformation and reconciliation with 99.9% uptime.",
    tags: ["AWS", "EventBridge", "Lambda", "Step Functions", "Python"],
    github: "https://github.com/appugouda-architect",
    live: "#",
  },
  {
    title: "E-Commerce Platform",
    description:
      "High-performance e-commerce platform serving 2M+ monthly users. Microservices architecture with independent scaling. Achieved 99.99% availability with multi-region deployment.",
    tags: ["AWS", "Microservices", "PostgreSQL", "React", "Node.js"],
    github: "https://github.com/appugouda-architect",
    live: "#",
  },
  {
    title: "Gig-Work Platform",
    description:
      "Real-time gig-work matching platform connecting workers with employers. Features include geolocation-based matching, in-app messaging, and secure payment processing.",
    tags: ["AWS", "Real-time", "DynamoDB", "Next.js", "WebSocket"],
    github: "https://github.com/appugouda-architect",
    live: "#",
  },
];
