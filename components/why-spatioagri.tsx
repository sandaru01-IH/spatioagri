"use client";

import { motion } from "framer-motion";
import { Users, Shield } from "lucide-react";

const whyPillars = [
  {
    title: "Domain Expertise",
    description:
      "Our team combines deep agricultural knowledge with geomatics engineering. We understand field operations, crop cycles, and the challenges of managing distributed agricultural assets.",
    icon: Users,
  },
  {
    title: "Implementation Support",
    description:
      "We don't just deliver software—we ensure successful adoption. On-site training, workflow optimization, and ongoing support help you realize value quickly.",
    icon: Shield,
  },
  {
    title: "Operational Reliability",
    description:
      "Built for enterprise use with multi-tenant architecture, data security, and uptime guarantees. Your operations depend on reliable systems, and we deliver.",
    icon: Shield,
  },
];

export function WhySpatioAgri() {
  return (
    <section className="py-16 bg-muted/30 dark:bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-3xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why SpatioAgri
          </h2>
          <p className="text-lg text-muted-foreground">
            We bring together agricultural domain expertise, proven
            implementation methodologies, and enterprise-grade platform
            reliability.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {whyPillars.map((pillar, index) => (
            <motion.div
              key={index}
              className="text-center space-y-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <motion.div
                className="flex justify-center"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <pillar.icon className="h-12 w-12 text-agri-green" />
              </motion.div>
              <h3 className="text-xl font-semibold text-agri-green dark:text-agri-green-light">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
