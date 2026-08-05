import { PortfolioView } from "../page";

export const metadata = {
  title: "Work Experience & History | Subbiah Muthu M",
  description:
    "Professional work experience, software engineering roles, hackathons, and industry milestones achieved by Subbiah Muthu M.",
  alternates: {
    canonical: "https://subbiahportfolio.vercel.app/experience",
  },
  openGraph: {
    title: "Work Experience | Subbiah Muthu M",
    description:
      "Career experience, technical achievements, and hackathon milestones of Subbiah Muthu M.",
    url: "https://subbiahportfolio.vercel.app/experience",
  },
};

export default function ExperiencePage() {
  return <PortfolioView initialSection="experience" />;
}
