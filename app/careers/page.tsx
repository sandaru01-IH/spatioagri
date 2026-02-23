import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { jobOpenings } from "@/content/careers";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Mail } from "lucide-react";

export const metadata = {
  title: "Careers",
  description:
    "Join the SpatioAgri team. Open positions in agronomy, GIS, implementation, and software development.",
};

export default function CareersPage() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Careers</h1>
          <p className="text-lg text-muted-foreground">
            Join a team that&apos;s modernizing agriculture operations through
            spatial data intelligence and farm management systems.
          </p>
        </div>

        <section className="max-w-3xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-semibold">Our Culture</h2>
          <p className="text-muted-foreground">
            At SpatioAgri, we combine technical excellence with deep agricultural
            domain knowledge. We value practical problem-solving, field
            experience, and a commitment to delivering reliable solutions that
            agricultural operations can depend on.
          </p>
          <p className="text-muted-foreground">
            Our team works closely with clients to understand their operational
            challenges and design solutions that fit their workflows. We believe
            in continuous learning, collaboration, and making a meaningful impact
            on agriculture in Sri Lanka and beyond.
          </p>
        </section>

        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-8 text-center">
            Open Positions
          </h2>
          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl">{job.title}</CardTitle>
                      <CardDescription className="mt-1">
                        {job.department} · {job.location} · {job.type}
                      </CardDescription>
                    </div>
                    <Button asChild variant="outline">
                      <a href={`mailto:careers@spatioagri.com?subject=Application: ${job.title}`}>
                        <Mail className="mr-2 h-4 w-4" />
                        Apply
                      </a>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{job.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="max-w-3xl mx-auto mt-12 text-center p-8 bg-muted/30 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">
            Don&apos;t see a position that fits?
          </h3>
          <p className="text-muted-foreground mb-6">
            We&apos;re always interested in connecting with talented individuals who
            share our passion for agriculture technology. Send us your resume and
            a note about how you&apos;d like to contribute.
          </p>
          <Button asChild>
            <a href="mailto:careers@spatioagri.com?subject=General Inquiry">
              Get in Touch
            </a>
          </Button>
        </section>
      </div>
    </div>
  );
}
