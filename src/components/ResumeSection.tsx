"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";

export function ResumeSection() {
  return (
    <section id="resume" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="My Resume"
          subtitle="Download my resume to learn more about my experience and qualifications"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <div className="relative rounded-2xl p-8 md:p-12 text-center max-w-lg border border-black/5 dark:border-white/5 bg-secondary/50">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-violet-500/5" />
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 flex items-center justify-center"
            >
              <Download className="w-10 h-10 text-white" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-2">Appugouda B Patil</h3>
            <p className="text-muted-foreground mb-6">
              AWS Solutions Architect with 18+ years of experience
            </p>
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500" />
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Resume
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
