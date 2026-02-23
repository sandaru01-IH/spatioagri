export const metadata = {
  title: "Privacy Policy",
  description: "SpatioAgri privacy policy and data protection information.",
};

export default function PrivacyPage() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto prose prose-slate">
          <h1>Privacy Policy</h1>
          <p className="text-muted-foreground">
            This privacy policy will be updated with your specific privacy
            practices and data handling procedures.
          </p>
          <p className="text-muted-foreground">
            Please consult with your legal team to add comprehensive privacy
            policy content that covers:
          </p>
          <ul className="text-muted-foreground">
            <li>Data collection practices</li>
            <li>How data is used and stored</li>
            <li>User rights and data access</li>
            <li>Third-party services and integrations</li>
            <li>Cookies and tracking</li>
            <li>Contact information for privacy inquiries</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
