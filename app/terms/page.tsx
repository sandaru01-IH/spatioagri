export const metadata = {
  title: "Terms of Service",
  description: "SpatioAgri terms of service and usage agreement.",
};

export default function TermsPage() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto prose prose-slate">
          <h1>Terms of Service</h1>
          <p className="text-muted-foreground">
            This terms of service document will be updated with your specific
            terms and conditions.
          </p>
          <p className="text-muted-foreground">
            Please consult with your legal team to add comprehensive terms of
            service content that covers:
          </p>
          <ul className="text-muted-foreground">
            <li>Service description and scope</li>
            <li>User obligations and responsibilities</li>
            <li>Payment terms and billing</li>
            <li>Intellectual property rights</li>
            <li>Limitation of liability</li>
            <li>Termination conditions</li>
            <li>Dispute resolution</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
