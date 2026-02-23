import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/content/services";
import { Check } from "lucide-react";

export const metadata = {
  title: "Services",
  description:
    "Comprehensive services for spatial data collection, farm GIS setup, implementation, training, system integration, and ongoing support.",
};

export default function ServicesPage() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-lg text-muted-foreground">
            From initial spatial data collection to ongoing platform support, we
            provide end-to-end services to ensure successful implementation and
            adoption.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-8">
          {services.map((service, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <CardDescription className="text-base mt-2">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">What You Get:</h4>
                  <ul className="space-y-2">
                    {service.deliverables.map((deliverable, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <Check className="h-5 w-5 text-agri-green mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">
                          {deliverable}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold">Typical Timeline:</span>{" "}
                    {service.timeline}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
