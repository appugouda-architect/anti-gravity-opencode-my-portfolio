"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";

const experiences = [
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

const education = {
  degree: "Master of Computer Applications (MCA)",
  institution: "BMS College of Engineering, Bengaluru",
  period: "2004 – 2007",
};

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Experience & Education"
          subtitle="A journey of continuous learning and delivering impact"
        />

        <div className="relative">
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            whileInView={{ opacity: 1, height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-violet-500 to-transparent transform md:-translate-x-1/2"
          />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.period}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1">
                  {index % 2 === 0 && (
                    <SpotlightCard className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Briefcase className="w-5 h-5 text-blue-500" />
                        <span className="text-sm bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent font-medium">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold mb-1">{exp.role}</h3>
                      <p className="text-muted-foreground mb-4">{exp.company}</p>
                      <ul className="space-y-2">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 mt-2 flex-shrink-0" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  )}
                </div>

                <div className="absolute left-0 md:left-1/2 top-8 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transform md:-translate-x-1/2 ring-4 ring-background" />

                <div className="flex-1">
                  {index % 2 !== 0 && (
                    <SpotlightCard className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Briefcase className="w-5 h-5 text-blue-500" />
                        <span className="text-sm bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent font-medium">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold mb-1">{exp.role}</h3>
                      <p className="text-muted-foreground mb-4">{exp.company}</p>
                      <ul className="space-y-2">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 mt-2 flex-shrink-0" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-5 h-5 text-blue-500" />
                <span className="text-lg font-semibold bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">Education</span>
              </div>
              <div className="pl-8">
                <h3 className="text-lg font-semibold mb-1">{education.degree}</h3>
                <p className="text-muted-foreground mb-2">{education.institution}</p>
                <span className="text-sm bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">{education.period}</span>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
