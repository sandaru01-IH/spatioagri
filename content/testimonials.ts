export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "SpatioAgri transformed how we track field operations across our tea estates. The spatial mapping and task management modules give us real-time visibility we never had before.",
    author: "Rohan Perera",
    role: "Operations Manager",
    organization: "Highland Tea Estates",
  },
  {
    quote:
      "Implementation was smooth, and the training team ensured our field supervisors could use the system effectively. The compliance reporting features save us significant time during audits.",
    author: "Priya Fernando",
    role: "Estate Director",
    organization: "Ceylon Plantations Group",
  },
  {
    quote:
      "The platform's ability to integrate with our existing ERP and sensor systems made adoption seamless. We now have a unified view of operations from field to office.",
    author: "Dinesh Kumar",
    role: "IT Director",
    organization: "Agro Processing Co.",
  },
];
