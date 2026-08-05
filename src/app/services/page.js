import { PortfolioView } from "../page";

export const metadata = {
  title: "Services & Solutions | Subbiah Muthu M",
  description:
    "Professional software development services by Subbiah Muthu M: AI Agent Integration, Full Stack Web Applications, Azure Cloud Solutions, CI/CD Automation, and Scalable Backend APIs.",
  alternates: {
    canonical: "https://subbiahportfolio.vercel.app/services",
  },
  openGraph: {
    title: "Services & Solutions | Subbiah Muthu M",
    description:
      "Explore full stack development, AI automation, cloud backend infrastructure, and scalable app engineering services provided by Subbiah Muthu M.",
    url: "https://subbiahportfolio.vercel.app/services",
  },
};

export default function ServicesPage() {
  return <PortfolioView initialSection="services" />;
}
