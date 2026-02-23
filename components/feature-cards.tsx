"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Map, Calendar, Package, FileText, BarChart3, Users, LucideIcon } from "lucide-react";

interface Feature {
  title: string;
  description: string;
  icon?: LucideIcon;
  iconName?: string;
}

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
  Map,
  Calendar,
  Package,
  FileText,
  BarChart3,
  Users,
};

interface FeatureCardsProps {
  features: Feature[];
  columns?: 2 | 3 | 4;
}

export function FeatureCards({ features, columns = 3 }: FeatureCardsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
  };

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
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className={`grid grid-cols-1 ${gridCols[columns]} gap-6`}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon || (feature.iconName && iconMap[feature.iconName]);
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-agri-green/20 hover:border-agri-green/40">
                  <CardHeader>
                    {IconComponent && (
                      <motion.div
                        className="mb-4"
                        whileHover={{ scale: 1.2, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <IconComponent className="h-8 w-8 text-agri-green" />
                      </motion.div>
                    )}
                  <CardTitle className="text-agri-green dark:text-agri-green-light">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
