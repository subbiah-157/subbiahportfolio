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
    "AI Application Developer",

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
    "JavaScript Developer",
    "MongoDB Developer",
    "MySQL Developer",
    "REST API Developer",

    "Mobile App Developer",
    "Android Developer",

    "Cloud Developer",
    "Azure Developer",
    "Azure Architect",
    "Cloud Solutions Architect",
    "Microsoft Azure",

    "DevOps Engineer",
    "SaaS Developer",
    "MERN Stack Developer",

    "Portfolio Website",
    "Developer Portfolio",
    "Software Engineer Portfolio",
    "Full Stack Developer Portfolio",
    "Java Developer Portfolio",

    "Developer in Chennai",
    "Software Developer in Chennai",
    "Full Stack Developer in Chennai",
    "AI Developer in Chennai",
    "Java Developer in Chennai",

    "Developer in Coimbatore",
    "Software Developer in Coimbatore",
    "Full Stack Developer in Coimbatore",
    "AI Developer in Coimbatore",

    "Developer in Madurai",
    "Software Developer in Madurai",
    "Full Stack Developer in Madurai",

    "Developer in Trichy",
    "Software Developer in Trichy",
    "Full Stack Developer in Trichy",

    "Developer in Thoothukudi",
    "Software Developer in Thoothukudi",

    "Developer in Kovilpatti",
    "Software Developer in Kovilpatti",

    "Developer in Tamil Nadu",
    "Software Engineer in Tamil Nadu",
    "AI Engineer in Tamil Nadu",

    "Hire Full Stack Developer",
    "Hire Java Developer",
    "Hire AI Developer",
    "Hire React Developer",
    "Hire Web Developer",
    "Hire Software Engineer",

    "Java",
    "Spring Boot",
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "MySQL",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "Cloud Computing",
    "Artificial Intelligence",
    "Machine Learning",
  ],

  authors: [
    {
      name: "Subbiah Muthu M",
      url: "https://subbiahportfolio.vercel.app",
    },
  ],

  creator: "Subbiah Muthu M",
  publisher: "Subbiah Muthu M",

  robots: {
    index: true,
    follow: true,
    nocache: false,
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
    canonical: "https://subbiahportfolio.vercel.app",
  },

  openGraph: {
    title: "Subbiah Muthu M | AI-Powered Full Stack Developer",
    description:
      "Portfolio showcasing AI, Java, Spring Boot, React, Next.js, Azure, Cloud Computing, Mobile App Development, and Enterprise Software Engineering projects.",

    url: "https://subbiahportfolio.vercel.app",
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
      "AI Engineer, Full Stack Developer, Java Developer, Azure Developer, Web Developer and Software Engineer.",
    images: ["/images/logo.png"],
  },

  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },

  verification: {
    google: "gS4Ln8LU9v_ZE4vvz9Ny8RedxjQye-ETwIH1AcAHWzw",
  },

  category: "Technology",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}