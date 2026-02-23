import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { team } from "@/content/team";
import { Shield, Target, Users } from "lucide-react";

export const metadata = {
  title: "About",
  description:
    "Learn about SpatioAgri's mission, vision, and team. A SULECO (Pvt) Ltd initiative focused on modernizing agriculture operations.",
};

export default function AboutPage() {
  const values = [
    {
      title: "Reliability",
      description:
        "We build systems that agricultural operations can depend on. Uptime, data security, and consistent performance are non-negotiable.",
      icon: Shield,
    },
    {
      title: "Stewardship",
      description:
        "We're committed to sustainable agriculture practices. Our solutions help operations optimize resource use and maintain environmental compliance.",
      icon: Target,
    },
    {
      title: "Measurable Outcomes",
      description:
        "We focus on delivering tangible value: improved operational visibility, reduced documentation time, better decision-making, and compliance readiness.",
      icon: Target,
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">About SpatioAgri</h1>
            <p className="text-lg text-muted-foreground">
              Operational clarity for modern agriculture
            </p>
          </div>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">Who We Are</h2>
            <p className="text-muted-foreground">
              SpatioAgri is a specialized agriculture technology company focused
              on spatial data solutions and farm management systems. We combine
              geomatics engineering expertise with deep agricultural domain
              knowledge to deliver practical, reliable platforms for modern
              agriculture operations.
            </p>
            <p className="text-muted-foreground">
              SpatioAgri operates as a division of SULECO (Pvt) Ltd, a
              technology services company with a strong track record in
              enterprise software and spatial data infrastructure. Our parent
              company&apos;s experience in large-scale system deployments and
              multi-tenant architectures enables us to deliver enterprise-grade
              solutions to agricultural operations of all sizes.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">Our Mission</h2>
            <p className="text-muted-foreground">
              To provide agricultural operations with the spatial intelligence
              and operational systems they need to make informed decisions,
              optimize resource use, and maintain compliance. We believe that
              better data leads to better outcomes—for operations, workers, and
              the environment.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">Our Vision</h2>
            <p className="text-muted-foreground">
              We envision a future where every agricultural operation has
              real-time visibility into field conditions, crop performance, and
              operational metrics. Where spatial data and farm management
              systems work seamlessly together to support sustainable,
              profitable agriculture.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="mb-4">
                      <value.icon className="h-8 w-8 text-agri-green" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">Our Team</h2>
            <p className="text-muted-foreground">
              Our team brings together expertise in agronomy, geomatics
              engineering, software development, and field operations. We work
              closely with agricultural operations to understand their needs and
              deliver solutions that fit their workflows.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {team.map((member, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <p className="text-sm font-medium text-agri-green">
                      {member.role}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
