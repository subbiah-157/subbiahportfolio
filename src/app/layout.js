import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://subbiahportfolio.vercel.app"),

  title: {
    default:
      "Subbiah Muthu M | AI-Powered SaaS Engineer | Full Stack Developer | React • Next.js • MERN • Java",
    template: "%s | Subbiah Muthu M",
  },

  description:
    "Subbiah Muthu M — AI-Powered SaaS Engineer & Full Stack Developer specializing in React, Next.js, MERN, Java, Azure Cloud, CI/CD Pipelines, AI Agents, n8n, and building scalable enterprise applications.",

  keywords: [
    "Subbiah Muthu M",
    "Subbiah Muthu",
    "AI-Powered SaaS Engineer",
    "SaaS Engineer",
    "Full Stack Developer",
    "AI Agents",
    "n8n",
    "CI/CD Pipeline",
    "Azure Cloud",
    "React",
    "Next.js",
    "MERN Stack",
    "Java",
    "Spring Boot",
    "Node.js",
    "MongoDB",
    "Building Scalable Enterprise Applications",
    "AI Developer",
    "Generative AI Developer",
    "Software Engineer",
    "Cloud Computing",
  ],

  authors: [
    {
      name: "Subbiah Muthu M",
      url: "https://subbiahportfolio.vercel.app/",
    },
  ],

  creator: "Subbiah Muthu M",
  publisher: "Subbiah Muthu M",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "https://subbiahportfolio.vercel.app/",
  },

  openGraph: {
    title:
      "Subbiah Muthu M | AI-Powered SaaS Engineer | Full Stack Developer",
    description:
      "AI-Powered SaaS Engineer & Full Stack Developer specializing in React, Next.js, MERN, Java, Azure Cloud, CI/CD Pipelines, AI Agents, n8n, and building scalable enterprise applications.",
    url: "https://subbiahportfolio.vercel.app/",
    siteName: "Subbiah Portfolio",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Subbiah Muthu M Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Subbiah Muthu M | AI-Powered SaaS Engineer | Full Stack Developer",
    description:
      "AI-Powered SaaS Engineer & Full Stack Developer | React • Next.js • MERN • Java | Azure Cloud • CI/CD • AI Agents • n8n | Building Scalable Enterprise Applications",
    images: ["/images/logo.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  verification: {
    google: "gS4Ln8LU9v_ZE4vvz9Ny8RedxjQye-ETwIH1AcAHWzw",
  },

  category: "Technology",
};

import SmoothScroll from "@/components/SmoothScroll";

export default function RootLayout({ children }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Subbiah Muthu M",
    url: "https://subbiahportfolio.vercel.app/",
    image: "https://subbiahportfolio.vercel.app/images/logo.png",
    jobTitle: "AI-Powered SaaS Engineer | Full Stack Developer",
    description:
      "AI-Powered SaaS Engineer & Full Stack Developer specializing in React, Next.js, MERN, Java, Azure Cloud, CI/CD Pipelines, AI Agents, n8n, and building scalable enterprise applications.",
    sameAs: [
      "https://github.com/subbiah-157",
      "https://www.linkedin.com/in/subbiah-muthu-m",
      "https://leetcode.com/u/SubbiahMuthu/"
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}