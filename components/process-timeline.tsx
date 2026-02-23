"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface Step {
  title: string;
  description: string;
}

interface ProcessTimelineProps {
  title: string;
  steps: Step[];
}

export function ProcessTimeline({ title, steps }: ProcessTimelineProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const lineVariants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: {
        duration: 0.8,
        ease: "easeInOut",
      },
    },
  };

  const dotVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-16 bg-muted/30 dark:bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {title}
        </motion.h2>
        <div className="max-w-4xl mx-auto" ref={ref}>
          <div className="relative">
            {/* Animated Timeline line */}
            <motion.div
              className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-agri-green via-agri-green-light to-agri-green-dark transform md:-translate-x-0.5 hidden md:block origin-top"
              variants={lineVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            />

            <motion.div
              className="space-y-8"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className="relative flex items-start md:items-center"
                  variants={itemVariants}
                >
                  {/* Animated Timeline dot */}
                  <motion.div
                    className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-agri-green to-agri-green-dark border-4 border-background dark:border-background z-10 shadow-lg shadow-agri-green/20"
                    variants={dotVariants}
                    whileHover={{ scale: 1.2, boxShadow: "0 0 20px rgba(34, 197, 94, 0.4)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-full h-full rounded-full bg-agri-green flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                  </motion.div>

                  {/* Content with animation */}
                  <motion.div
                    className={`ml-14 md:ml-0 md:w-1/2 ${
                      index % 2 === 0
                        ? "md:pr-8 md:text-right"
                        : "md:ml-auto md:pl-8"
                    }`}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <motion.h3
                      className="text-xl font-semibold mb-2 text-agri-green dark:text-agri-green-light"
                      whileHover={{ scale: 1.05 }}
                    >
                      {step.title}
                    </motion.h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
