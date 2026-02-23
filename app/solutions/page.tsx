import { FeatureCards } from "@/components/feature-cards";
import { CTABand } from "@/components/cta-band";
import { solutions } from "@/content/solutions";

export const metadata = {
  title: "Solutions",
  description:
    "Explore SpatioAgri platform modules: farm mapping, field monitoring, task management, asset tracking, compliance reporting, and advisory dashboards.",
};

export default function SolutionsPage() {
  return (
    <>
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              SpatioAgri Platform
            </h1>
            <p className="text-lg text-muted-foreground">
              A comprehensive farm management platform with configurable
              modules designed for modern agriculture operations. Each module can
              be enabled based on your operational needs.
            </p>
          </div>

          <FeatureCards features={solutions} columns={3} />

          <div className="max-w-3xl mx-auto mt-12 p-8 bg-muted/30 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">
              Multi-Tenant Architecture
            </h2>
            <p className="text-muted-foreground mb-4">
              SpatioAgri is built on a multi-tenant platform architecture,
              allowing each organization to have its own isolated instance with
              custom configurations, user roles, and data access controls. This
              ensures data security while enabling efficient platform
              management.
            </p>
            <p className="text-muted-foreground">
              <strong>Available Modules:</strong> The platform includes modules
              for tenant and role management, fields/blocks/parcels registry,
              task and labor logs, crop calendar, inputs (fertilizer/pesticide)
              logs, harvest records, and map dashboards. Additional modules can
              be configured based on your specific requirements.
            </p>
          </div>
        </div>
      </div>

      <CTABand
        headline="Ready to see SpatioAgri in action?"
        ctaLabel="Request a Demo"
        ctaHref="/contact"
      />
    </>
  );
}
