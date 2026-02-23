export interface Solution {
  title: string;
  description: string;
  iconName: string;
}

export const solutions: Solution[] = [
  {
    title: "Farm & Estate Mapping",
    description:
      "Create and maintain spatial registries of fields, blocks, and parcels. Link geographic boundaries with operational data for comprehensive field management.",
    iconName: "Map",
  },
  {
    title: "Field Monitoring & Scouting",
    description:
      "Record field observations, pest and disease incidents, and crop health assessments. Build a searchable history of field conditions over time.",
    iconName: "Map",
  },
  {
    title: "Crop Cycle & Task Management",
    description:
      "Plan and track seasonal activities from planting to harvest. Schedule tasks, assign labor, and monitor completion across your operation.",
    iconName: "Calendar",
  },
  {
    title: "Asset & Inventory Tracking",
    description:
      "Maintain records of equipment, machinery, and input inventories. Track asset locations, maintenance schedules, and usage history.",
    iconName: "Package",
  },
  {
    title: "Compliance & Reporting",
    description:
      "Generate standardized reports for certification programs, regulatory compliance, and internal audits. Export data in required formats.",
    iconName: "FileText",
  },
  {
    title: "Advisory Dashboards",
    description:
      "Visualize operational metrics, field performance, and trends through interactive dashboards. Make data-driven decisions with clear insights.",
    iconName: "BarChart3",
  },
];
