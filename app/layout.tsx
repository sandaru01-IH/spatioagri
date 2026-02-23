import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "SpatioAgri | Operational Clarity for Modern Agriculture",
    template: "%s | SpatioAgri",
  },
  description:
    "SpatioAgri provides spatial data solutions, farm management systems, and operational insights for modern agriculture operations across Sri Lanka and beyond.",
  keywords: [
    "agriculture",
    "farm management",
    "spatial data",
    "GIS",
    "agronomy",
    "estate management",
    "Sri Lanka agriculture",
  ],
  authors: [{ name: "SpatioAgri" }],
  creator: "SpatioAgri",
  publisher: "SULECO (Pvt) Ltd",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://spatioagri.com",
    siteName: "SpatioAgri",
    title: "SpatioAgri | Operational Clarity for Modern Agriculture",
    description:
      "SpatioAgri provides spatial data solutions, farm management systems, and operational insights for modern agriculture operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SpatioAgri | Operational Clarity for Modern Agriculture",
    description:
      "SpatioAgri provides spatial data solutions, farm management systems, and operational insights for modern agriculture operations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
        >
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
