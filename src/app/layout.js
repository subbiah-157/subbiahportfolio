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
    default: "Subbiah Muthu M | AI-Powered Full Stack Developer",
    template: "%s | Subbiah Muthu M",
  },

  description:
    "Subbiah Muthu M is an AI-Powered Full Stack Developer specializing in Java, Spring Boot, React, Next.js, Node.js, MongoDB, Cloud Computing, Azure, Mobile App Development, Artificial Intelligence, and Enterprise Software Solutions.",

  keywords: [
    "Subbiah Muthu M",
    "Subbiah Muthu",
    "AI Engineer",
    "Artificial Intelligence Engineer",
    "AI Developer",
    "Generative AI Developer",
    "Machine Learning Engineer",
    "Prompt Engineer",
    "Full Stack Developer",
    "Java Full Stack Developer",
    "Software Engineer",
    "Software Developer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "Java Developer",
    "Spring Boot Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MongoDB Developer",
    "MySQL Developer",
    "Azure Developer",
    "Cloud Computing",
    "Artificial Intelligence",
    "Machine Learning",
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
    title: "Subbiah Muthu M | AI-Powered Full Stack Developer",
    description:
      "Portfolio showcasing AI, Java, Spring Boot, React, Next.js, Azure, Cloud Computing and Software Engineering projects.",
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
    title: "Subbiah Muthu M | AI-Powered Full Stack Developer",
    description:
      "AI Engineer, Full Stack Developer, Java Developer, Azure Developer and Software Engineer.",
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

export default function RootLayout({ children }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Subbiah Muthu M",
    url: "https://subbiahportfolio.vercel.app/",
    image: "https://subbiahportfolio.vercel.app/images/logo.png",
    jobTitle: "AI-Powered Full Stack Developer",
    description:
      "AI-Powered Full Stack Developer specializing in Java, Spring Boot, React, Next.js, Node.js, MongoDB, Azure and Cloud Computing.",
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
        {children}
      </body>
    </html>
  );
}