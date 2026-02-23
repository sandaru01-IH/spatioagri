export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Portal pages don't show the main navigation/footer
  return <>{children}</>;
}
