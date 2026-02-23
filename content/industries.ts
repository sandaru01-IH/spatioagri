export interface Industry {
  title: string;
  description: string;
  useCases: string[];
}

export const industries: Industry[] = [
  {
    title: "Plantation Estates",
    description:
      "Comprehensive management solutions for tea, rubber, coconut, and spice plantations. Track field operations, labor allocation, harvest cycles, and compliance across large estate networks.",
    useCases: [
      "Multi-block field mapping and inventory",
      "Seasonal task scheduling and labor tracking",
      "Harvest yield recording and quality traceability",
      "Compliance documentation for certification programs",
    ],
  },
  {
    title: "Commercial Farms & Greenhouses",
    description:
      "Operational systems for high-value crop production, greenhouse management, and controlled environment agriculture. Monitor crop cycles, input applications, and environmental conditions.",
    useCases: [
      "Crop calendar and growth stage tracking",
      "Fertilizer and pesticide application logs",
      "Greenhouse climate and irrigation monitoring",
      "Yield forecasting and harvest planning",
    ],
  },
  {
    title: "Outgrower Networks",
    description:
      "Connect with smallholder farmers and manage outgrower programs. Track contract compliance, provide advisory support, and ensure quality standards across distributed networks.",
    useCases: [
      "Farmer registration and contract management",
      "Field visit scheduling and advisory delivery",
      "Input distribution tracking",
      "Quality assessment and payment reconciliation",
    ],
  },
  {
    title: "Agro-Processing & Supply Chains",
    description:
      "Traceability and quality management from field to processing facility. Link farm records with processing batches, maintain quality standards, and support certification requirements.",
    useCases: [
      "Farm-to-factory traceability",
      "Batch tracking and quality documentation",
      "Supplier compliance monitoring",
      "Export certification support",
    ],
  },
  {
    title: "Irrigation & Water Management",
    description:
      "Spatial planning and monitoring for irrigation systems, water allocation, and resource management. Optimize water use across fields and track irrigation schedules.",
    useCases: [
      "Irrigation zone mapping and scheduling",
      "Water usage monitoring and reporting",
      "Pump and infrastructure asset tracking",
      "Water allocation planning",
    ],
  },
];
