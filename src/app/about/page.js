import { PortfolioView } from "../page";

export const metadata = {
  title: "About Me | Subbiah Muthu M - AI-Powered SaaS Engineer",
  description:
    "Learn about Subbiah Muthu M, an AI-Powered SaaS Engineer and Full Stack Developer specializing in React, Next.js, MERN, Java, Azure Cloud, and building scalable enterprise applications.",
  alternates: {
    canonical: "https://subbiahportfolio.vercel.app/about",
  },
  openGraph: {
    title: "About Subbiah Muthu M | AI-Powered SaaS Engineer",
    description:
      "Explore Subbiah Muthu M's background, technical expertise, passion for software engineering, and AI application development.",
    url: "https://subbiahportfolio.vercel.app/about",
  },
};

export default function AboutPage() {
  return <PortfolioView initialSection="about" />;
}
