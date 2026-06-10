import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Sumit Verma | Full-Stack & Cloud DevOps Engineer",
  description: "Portfolio of Sumit Verma, a Full-Stack & Cloud DevOps Engineer from ABV-IIITM Gwalior. Building end-to-end scalable applications, microservices, and CI/CD pipelines.",
  keywords: ["Sumit Verma", "SDE Japan", "Software Engineer Japan", "IIITM Gwalior", "Cloud Engineer", "DevOps Engineer", "Next.js", "FastAPI", "Docker", "AWS", "GCP"],
  authors: [{ name: "Sumit Verma" }],
  openGraph: {
    title: "Sumit Verma | Full-Stack & Cloud DevOps Engineer",
    description: "Portfolio of Sumit Verma, building end-to-end scalable applications, microservices, and CI/CD pipelines.",
    type: "website",
    url: "https://skv-io.vercel.app", // placeholder or fallback URL
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
