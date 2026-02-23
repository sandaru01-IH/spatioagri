export interface Service {
  title: string;
  description: string;
  deliverables: string[];
  timeline: string;
}

export const services: Service[] = [
  {
    title: "Spatial Data Collection & Estate Surveys",
    description:
      "Professional field surveys using UAV, LiDAR, and GPS technologies to create accurate spatial datasets for your operation.",
    deliverables: [
      "High-resolution aerial imagery",
      "Digital elevation models",
      "Field boundary mapping",
      "Infrastructure asset inventory",
    ],
    timeline: "2-4 weeks depending on estate size",
  },
  {
    title: "Farm GIS & Database Setup",
    description:
      "Configure SpatioAgri platform with your field structure, crop information, and operational parameters. Establish data standards and workflows.",
    deliverables: [
      "Configured platform instance",
      "Field and block registry",
      "Crop calendar templates",
      "User roles and permissions",
    ],
    timeline: "3-6 weeks",
  },
  {
    title: "Implementation & Training",
    description:
      "On-site deployment support and comprehensive training for field supervisors, managers, and administrators. Ensure smooth adoption.",
    deliverables: [
      "On-site deployment assistance",
      "Training sessions for all user roles",
      "User documentation and guides",
      "Post-deployment support period",
    ],
    timeline: "2-3 weeks on-site + follow-up",
  },
  {
    title: "System Integration",
    description:
      "Connect SpatioAgri with your existing ERP, sensor systems, mobile forms, and other operational tools. Enable data flow across platforms.",
    deliverables: [
      "API integrations",
      "Data synchronization workflows",
      "Integration documentation",
      "Testing and validation",
    ],
    timeline: "4-8 weeks depending on complexity",
  },
  {
    title: "Support & Maintenance",
    description:
      "Ongoing technical support, system updates, and maintenance services. Ensure platform reliability and continuous improvement.",
    deliverables: [
      "Help desk support",
      "Regular system updates",
      "Performance monitoring",
      "Feature enhancement requests",
    ],
    timeline: "Ongoing (monthly/annual contracts)",
  },
];
