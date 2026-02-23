export interface JobOpening {
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract";
  description: string;
}

export const jobOpenings: JobOpening[] = [
  {
    title: "Senior Agronomist",
    department: "Research & Advisory",
    location: "Colombo / Field",
    type: "Full-time",
    description:
      "Lead agronomic research projects, develop advisory content, and support client implementations. Requires advanced degree in agronomy and field experience.",
  },
  {
    title: "GIS Specialist",
    department: "Engineering",
    location: "Colombo",
    type: "Full-time",
    description:
      "Design and implement spatial data workflows, maintain GIS infrastructure, and support field survey operations. Experience with QGIS, ArcGIS, or similar required.",
  },
  {
    title: "Implementation Consultant",
    department: "Services",
    location: "Field-based (Sri Lanka)",
    type: "Full-time",
    description:
      "Deploy SpatioAgri systems at client sites, conduct training sessions, and provide ongoing support. Strong communication skills and agriculture domain knowledge essential.",
  },
  {
    title: "Full-Stack Developer",
    department: "Engineering",
    location: "Colombo / Remote",
    type: "Full-time",
    description:
      "Build and maintain SpatioAgri platform features. Experience with Next.js, TypeScript, and spatial data libraries preferred.",
  },
];
