import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Appugouda B Patil | AWS Solutions Architect",
  description: "Lead AWS Cloud Solutions Architect with 18+ years of IT experience. Expert in cloud migration, serverless architectures, and AWS-native solutions.",
  keywords: ["AWS Solutions Architect", "Cloud Architect", "Serverless", "AWS", "Cloud Migration", "DevOps"],
  authors: [{ name: "Appugouda B Patil" }],
  openGraph: {
    title: "Appugouda B Patil | AWS Solutions Architect",
    description: "Lead AWS Cloud Solutions Architect with 18+ years of IT experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
