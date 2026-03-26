"use client";

import { motion } from "framer-motion";
import { SiDocker, SiTerraform, SiPostgresql, SiMongodb, SiRedis, SiNodedotjs, SiReact, SiNextdotjs, SiTypescript, SiPython, SiNginx, SiGithubactions, SiJavascript, SiTailwindcss, SiJirasoftware, SiFigma } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { SectionHeading } from "./ui/SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";

const skillCategories = [
  {
    title: "Architecture",
    skills: [
      { name: "Microservices", icon: FaAws },
      { name: "Serverless", icon: FaAws },
      { name: "Event-Driven", icon: SiJavascript },
      { name: "Multi-Region DR", icon: FaAws },
      { name: "Zero Trust Security", icon: FaAws },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaAws },
      { name: "RESTful APIs", icon: SiJavascript },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "DynamoDB", icon: FaAws },
      { name: "Redis", icon: SiRedis },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "AWS", icon: FaAws },
      { name: "Docker", icon: SiDocker },
      { name: "Terraform", icon: SiTerraform },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "CloudWatch", icon: FaAws },
      { name: "Jira", icon: SiJirasoftware },
      { name: "Nginx", icon: SiNginx },
    ],
  },
  {
    title: "Design",
    skills: [
      { name: "Responsive Design", icon: SiFigma },
      { name: "Design Systems", icon: SiFigma },
      { name: "Prototyping", icon: SiFigma },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="A comprehensive toolkit built over 18+ years of delivering enterprise solutions"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div key={category.title} variants={itemVariants}>
              <SpotlightCard className="p-6 h-full">
                <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium
                                 bg-secondary text-foreground hover:bg-blue-500 hover:text-white transition-colors"
                    >
                      <skill.icon className="w-4 h-4" />
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
