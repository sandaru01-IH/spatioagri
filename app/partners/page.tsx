import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CTABand } from "@/components/cta-band";
import { Check } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Partners",
  description:
    "Partner with SpatioAgri. Technology partnerships, implementation partnerships, and reseller programs available.",
};

export default function PartnersPage() {
  const partnershipTypes = [
    {
      title: "Technology Partners",
      description:
        "Integrate your hardware, sensors, or software platforms with SpatioAgri. We work with drone providers, sensor manufacturers, and agricultural technology companies to create seamless solutions.",
      benefits: [
        "API access and integration support",
        "Co-marketing opportunities",
        "Technical documentation and resources",
        "Joint solution development",
      ],
    },
    {
      title: "Implementation Partners",
      description:
        "Certified partners who provide SpatioAgri implementation, training, and support services. Ideal for consulting firms and agricultural service providers.",
      benefits: [
        "Certification and training programs",
        "Partner portal and resources",
        "Lead sharing and referral programs",
        "Ongoing technical support",
      ],
    },
    {
      title: "Resellers",
      description:
        "Resell SpatioAgri platform subscriptions and services to your client base. Suitable for agricultural equipment dealers, consulting firms, and technology resellers.",
      benefits: [
        "Competitive reseller pricing",
        "Sales and marketing materials",
        "Dedicated partner support",
        "Revenue sharing opportunities",
      ],
    },
  ];

  return (
    <>
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Partner with SpatioAgri
            </h1>
            <p className="text-lg text-muted-foreground">
              We work with technology companies, implementation partners, and
              resellers to extend the reach and capabilities of SpatioAgri
              solutions.
            </p>
          </div>

          <div className="max-w-5xl mx-auto space-y-8">
            {partnershipTypes.map((type, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-2xl">{type.title}</CardTitle>
                  <CardDescription className="text-base mt-2">
                    {type.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold mb-3">Partnership Benefits:</h4>
                  <ul className="space-y-2">
                    {type.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <Check className="h-5 w-5 text-agri-green mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="max-w-3xl mx-auto mt-12 text-center">
            <p className="text-muted-foreground mb-6">
              Interested in becoming a partner? Get in touch to discuss
              partnership opportunities.
            </p>
            <Button asChild size="lg">
              <Link href="/contact?type=partner">Become a Partner</Link>
            </Button>
          </div>
        </div>
      </div>

      <CTABand
        headline="Let's build something together."
        ctaLabel="Contact Us"
        ctaHref="/contact?type=partner"
      />
    </>
  );
}
