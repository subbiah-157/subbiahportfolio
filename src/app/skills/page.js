import { PortfolioView } from "../page";

export const metadata = {
  title: "Technical Skills & Tech Stack | Subbiah Muthu M",
  description:
    "Explore the technical skills and tech stack of Subbiah Muthu M: React, Next.js, Node.js, Express, MongoDB, Java, Azure Cloud, Docker, n8n, AI Agents, and CI/CD.",
  alternates: {
    canonical: "https://subbiahportfolio.vercel.app/skills",
  },
  openGraph: {
    title: "Skills & Tech Stack | Subbiah Muthu M",
    description:
      "Comprehensive technology stack, cloud platforms, and developer tools mastered by Subbiah Muthu M.",
    url: "https://subbiahportfolio.vercel.app/skills",
  },
};

export default function SkillsPage() {
  return <PortfolioView initialSection="skills" />;
}
