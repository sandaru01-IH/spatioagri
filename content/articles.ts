export interface Article {
  title: string;
  excerpt: string;
  tags: string[];
  date: string;
  author: string;
}

export const articles: Article[] = [
  {
    title: "Integrating Remote Sensing Data into Farm Management",
    excerpt:
      "How satellite and drone imagery can enhance field monitoring and decision-making in commercial agriculture operations.",
    tags: ["Remote sensing", "Operations"],
    date: "2024-03-15",
    author: "Chaminda Silva",
  },
  {
    title: "Soil Health Monitoring: Best Practices for Estate Operations",
    excerpt:
      "Establishing systematic soil sampling and analysis workflows to support sustainable crop management decisions.",
    tags: ["Soil & water", "Operations"],
    date: "2024-02-28",
    author: "Dr. Sanduni Fernando",
  },
  {
    title: "Task Scheduling Optimization for Seasonal Agriculture",
    excerpt:
      "Strategies for planning and allocating labor resources across multiple fields and crop cycles during peak seasons.",
    tags: ["Operations", "Planning"],
    date: "2024-02-10",
    author: "Nimal Perera",
  },
  {
    title: "Compliance Documentation for Export Certification",
    excerpt:
      "Streamlining record-keeping processes to meet international certification requirements and reduce audit preparation time.",
    tags: ["Compliance", "Operations"],
    date: "2024-01-22",
    author: "Dr. Anjali Wickramasinghe",
  },
  {
    title: "Water Allocation Planning in Multi-Crop Systems",
    excerpt:
      "Using spatial data and crop water requirements to optimize irrigation scheduling across diverse field configurations.",
    tags: ["Soil & water", "Planning"],
    date: "2024-01-05",
    author: "Dr. Sanduni Fernando",
  },
  {
    title: "Field Data Collection: Mobile Forms and Offline Capabilities",
    excerpt:
      "Designing efficient data collection workflows that work reliably in remote field locations with limited connectivity.",
    tags: ["Operations", "Technology"],
    date: "2023-12-18",
    author: "Tharindu Bandara",
  },
];
