import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { industries } from "@/content/industries";
import { Check } from "lucide-react";

export const metadata = {
  title: "Industries",
  description:
    "SpatioAgri serves diverse agricultural sectors including plantation estates, commercial farms, outgrower networks, agro-processing, and irrigation management.",
};

export default function IndustriesPage() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Industries We Serve
          </h1>
          <p className="text-lg text-muted-foreground">
            Our solutions are designed for diverse agricultural operations
            across Sri Lanka and the region. Each industry has unique
            requirements, and we tailor our platform accordingly.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          {industries.map((industry, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-2xl">{industry.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{industry.description}</p>
                <div>
                  <h4 className="font-semibold mb-3">Key Use Cases:</h4>
                  <ul className="space-y-2">
                    {industry.useCases.map((useCase, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <Check className="h-5 w-5 text-agri-green mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
