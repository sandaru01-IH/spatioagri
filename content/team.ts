export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export const team: TeamMember[] = [
  {
    name: "Dr. Anjali Wickramasinghe",
    role: "Head of Agronomy",
    bio: "15 years of experience in plantation management and agricultural research. Specializes in crop modeling and field data analysis.",
  },
  {
    name: "Chaminda Silva",
    role: "Lead Geomatics Engineer",
    bio: "Expert in GIS, remote sensing, and spatial data infrastructure. Previously worked on national agriculture mapping projects.",
  },
  {
    name: "Nimal Perera",
    role: "Implementation Director",
    bio: "Oversees deployment and training programs. Ensures smooth adoption of SpatioAgri systems across diverse agricultural operations.",
  },
  {
    name: "Dr. Sanduni Fernando",
    role: "Research Scientist",
    bio: "Focuses on soil health monitoring, precision agriculture applications, and developing decision support tools for farmers.",
  },
  {
    name: "Kasun Jayasuriya",
    role: "Platform Architect",
    bio: "Designs and maintains the SpatioAgri platform infrastructure, ensuring reliability and scalability for multi-tenant operations.",
  },
  {
    name: "Tharindu Bandara",
    role: "Field Operations Specialist",
    bio: "Works directly with estate managers and field supervisors to optimize workflows and maximize platform value.",
  },
];
