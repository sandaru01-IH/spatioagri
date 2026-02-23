import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with SpatioAgri. Request a demo, ask questions, or learn more about our agriculture management solutions.",
};

export default function ContactPage() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground">
              Have questions about SpatioAgri? Want to request a demo? Interested
              in partnership opportunities? We&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="font-semibold mb-2">Email</h3>
              <a
                href="mailto:contact@spatioagri.com"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                contact@spatioagri.com
              </a>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <a
                href="tel:+94112345678"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                +94 11 234 5678
              </a>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-muted-foreground">Colombo, Sri Lanka</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Business Hours</h3>
              <p className="text-muted-foreground">
                Monday - Friday: 9:00 AM - 5:00 PM
              </p>
            </div>
          </div>

          <Suspense fallback={<div>Loading form...</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
