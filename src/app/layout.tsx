import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Shalini B — Tech Entrepreneur, AI & Data Science Educator, Business Leader",
  description:
    "Personal digital identity of Shalini B — Founder & CEO of Tech Spark Academy, Co-Founder & COO of Zentavix Private Limited. Making technology accessible through practical education and real-world digital solutions.",
  keywords: [
    "Shalini B",
    "Tech Spark Academy",
    "Zentavix Private Limited",
    "Tech Entrepreneur",
    "AI Educator",
    "Data Science Educator",
    "Artificial Intelligence",
    "Machine Learning",
    "Python",
    "Arakkonam",
    "Tamil Nadu",
    "India",
  ],
  authors: [{ name: "Shalini B" }],
  openGraph: {
    title: "Shalini B — Building Technology. Empowering People. Creating Impact.",
    description:
      "Founder & CEO of Tech Spark Academy | Co-Founder & COO of Zentavix Private Limited. AI & Data Science Educator and Technology Innovator.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/shalini-portrait-original.jpg",
        width: 1200,
        height: 1200,
        alt: "Shalini B",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shalini B — Tech Entrepreneur & AI Educator",
    description:
      "Learn continuously. Build practically. Create meaningful impact.",
    images: ["/images/shalini-portrait-original.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#030407",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-void text-silver-bright antialiased selection:bg-electric/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
