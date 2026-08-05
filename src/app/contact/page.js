import { PortfolioView } from "../page";

export const metadata = {
  title: "Contact & Connect | Subbiah Muthu M",
  description:
    "Get in touch with Subbiah Muthu M for full stack development, AI engineering, freelance projects, technical consulting, and career opportunities.",
  alternates: {
    canonical: "https://subbiahportfolio.vercel.app/contact",
  },
  openGraph: {
    title: "Contact Subbiah Muthu M | AI-Powered SaaS Engineer",
    description:
      "Send a direct message or connect with Subbiah Muthu M for software engineering projects and technical collaborations.",
    url: "https://subbiahportfolio.vercel.app/contact",
  },
};

export default function ContactPage() {
  return <PortfolioView initialSection="contact" />;
}
