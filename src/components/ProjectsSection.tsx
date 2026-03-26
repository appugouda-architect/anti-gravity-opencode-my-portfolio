"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { SectionHeading } from "./ui/SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";

const projects = [
  {
    title: "EduTech Identity Verification System",
    description: "AI-powered identity verification platform for educational institutions. Features include document OCR, liveness detection, and face matching with 99.5% accuracy. Handles 50K+ verifications daily with serverless architecture.",
    tags: ["AWS", "Serverless", "AI/ML", "DynamoDB", "React"],
    github: "https://github.com/appugouda-architect",
    live: "#",
  },
  {
    title: "Serverless Data Integration Workflow",
    description: "Enterprise data integration platform connecting 20+ external APIs. Event-driven architecture using EventBridge and SQS. Automated data transformation and reconciliation with 99.9% uptime.",
    tags: ["AWS", "EventBridge", "Lambda", "Step Functions", "Python"],
    github: "https://github.com/appugouda-architect",
    live: "#",
  },
  {
    title: "E-Commerce Platform",
    description: "High-performance e-commerce platform serving 2M+ monthly users. Microservices architecture with independent scaling. Achieved 99.99% availability with multi-region deployment.",
    tags: ["AWS", "Microservices", "PostgreSQL", "React", "Node.js"],
    github: "https://github.com/appugouda-architect",
    live: "#",
  },
  {
    title: "Gig-Work Platform",
    description: "Real-time gig-work matching platform connecting workers with employers. Features include geolocation-based matching, in-app messaging, and secure payment processing.",
    tags: ["AWS", "Real-time", "DynamoDB", "Next.js", "WebSocket"],
    github: "https://github.com/appugouda-architect",
    live: "#",
  },
];

const filterTags = ["All", "AWS", "Serverless", "Microservices", "Full-Stack"];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All") return true;
    return project.tags.some((tag) =>
      tag.toLowerCase().includes(activeFilter.toLowerCase())
    );
  });

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Featured Projects"
          subtitle="Showcasing solutions that demonstrate technical excellence and business impact"
        />

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filterTags.map((tag) => (
            <motion.button
              key={tag}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === tag
                  ? "bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/25"
                  : "bg-secondary text-foreground hover:bg-blue-500 hover:text-white"
              }`}
            >
              {tag}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <SpotlightCard className="h-full flex flex-col group">
                  <div className="p-6 flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-semibold group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-violet-500 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded-md text-xs font-medium bg-blue-500/10 text-blue-500 dark:bg-blue-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="px-6 pb-6 flex items-center gap-4">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-blue-500 transition-colors"
                    >
                      <FaGithub className="w-4 h-4" />
                      Code
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-blue-500 transition-colors"
                    >
                      <FaExternalLinkAlt className="w-3 h-3" />
                      Live Demo
                    </motion.a>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
