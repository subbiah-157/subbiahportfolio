import { PortfolioView } from "../page";

export const metadata = {
  title: "Featured Projects | Subbiah Muthu M",
  description:
    "Discover featured full-stack, AI, MERN, and cloud projects engineered by Subbiah Muthu M, including SaaS platforms, mobile apps, and enterprise solutions.",
  alternates: {
    canonical: "https://subbiahportfolio.vercel.app/projects",
  },
  openGraph: {
    title: "Featured Projects | Subbiah Muthu M",
    description:
      "A curated showcase of modern web and mobile applications, AI agents, and enterprise software solutions engineered by Subbiah Muthu M.",
    url: "https://subbiahportfolio.vercel.app/projects",
  },
};

export default function ProjectsPage() {
  return <PortfolioView initialSection="projects" />;
}
