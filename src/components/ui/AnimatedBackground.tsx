"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function AnimatedBackground() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 dark-gradient" />
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              y: [-20, 20, -20],
              x: [10, -10, 10],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl"
          />
          <motion.div
            animate={{
              y: [20, -20, 20],
              x: [-10, 10, -10],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-violet-500/10 blur-3xl"
          />
          <motion.div
            animate={{
              y: [-15, 15, -15],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-1/3 right-1/4 w-32 h-32 border border-blue-500/20 rounded-xl"
          />
          <motion.div
            animate={{
              y: [15, -15, 15],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-1/3 left-1/4 w-24 h-24 border border-violet-500/20 rounded-full"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/2 right-1/4 w-4 h-4 rounded-full bg-blue-500"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute top-1/4 left-1/2 w-3 h-3 rounded-full bg-violet-500"
          />
        </div>
      </div>
    </>
  );
}
