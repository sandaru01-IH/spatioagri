import { Hero } from "@/components/hero";
import { FeatureCards } from "@/components/feature-cards";
import { StatsStrip } from "@/components/stats-strip";
import { ProcessTimeline } from "@/components/process-timeline";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { CTABand } from "@/components/cta-band";
import { WhySpatioAgri } from "@/components/why-spatioagri";
import { solutions } from "@/content/solutions";
import { testimonials } from "@/content/testimonials";
import { industries } from "@/content/industries";

export const metadata = {
  title: "Home",
  description:
    "SpatioAgri provides operational clarity for modern agriculture through spatial data solutions and farm management systems.",
};

export default function HomePage() {
  const stats = [
    { value: "8+", label: "Years in Agriculture Tech" },
    { value: "50+", label: "Active Implementations" },
    { value: "99.5%", label: "Platform Uptime" },
    { value: "<24hrs", label: "Support Response Time" },
  ];

  const processSteps = [
    {
      title: "Assess",
      description:
        "We review your current operations, data needs, and integration requirements to design the right solution.",
    },
    {
      title: "Design",
      description:
        "Configure SpatioAgri modules, field structures, and workflows to match your operational processes.",
    },
    {
      title: "Deploy",
      description:
        "On-site implementation with data migration, system setup, and initial configuration support.",
    },
    {
      title: "Train",
      description:
        "Comprehensive training for field supervisors, managers, and administrators across all user roles.",
    },
    {
      title: "Support",
      description:
        "Ongoing technical support, system updates, and continuous improvement to maximize platform value.",
    },
  ];

  return (
    <>
      <Hero
        headline="Operational clarity for modern agriculture."
        subtext="SpatioAgri combines spatial data intelligence with farm management systems to give you real-time visibility into field operations, crop cycles, and estate performance."
        primaryCta={{ label: "Request a Demo", href: "/contact" }}
        secondaryCta={{ label: "Explore Solutions", href: "/solutions" }}
      />

      <WhySpatioAgri />

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Solutions Snapshot
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive modules for managing every aspect of your
              agricultural operations.
            </p>
          </div>
          <FeatureCards features={solutions} columns={3} />
        </div>
      </section>

      <section className="py-16 bg-muted/30 dark:bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg text-muted-foreground">
              Our solutions are designed for diverse agricultural operations
              across Sri Lanka and the region.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {industries.slice(0, 6).map((industry, index) => (
              <div
                key={index}
                className="bg-card border rounded-lg p-6 space-y-3"
              >
                <h3 className="text-xl font-semibold">{industry.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline title="Our Approach" steps={processSteps} />

      <StatsStrip stats={stats} />

      <TestimonialSlider testimonials={testimonials} />

      <CTABand
        headline="Let's modernize your field operations."
        ctaLabel="Get Started"
        ctaHref="/contact"
      />
    </>
  );
}
