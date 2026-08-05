"use client";

import { useEffect } from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import AboutMe from "../components/AboutMe";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import DevelopmentProcess from "../components/DevelopmentProcess";
import Achievements from "../components/Achievements";
import Projects from "../components/Projects";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export function PortfolioView({ initialSection = "home" }) {
  useEffect(() => {
    if (initialSection && initialSection !== "home") {
      const timer = setTimeout(() => {
        if (window.lenis) {
          window.lenis.scrollTo(`#${initialSection}`);
        } else {
          const el = document.getElementById(initialSection);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          }
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [initialSection]);

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "experience",
      "skills",
      "process",
      "projects",
      "services",
      "achievements",
      "contact",
    ];

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    let activeHash = window.location.hash;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            const newHash = id === "home" ? "" : `#${id}`;
            const targetUrl = id === "home" ? window.location.pathname : `#${id}`;

            if (id && activeHash !== newHash) {
              activeHash = newHash;
              window.history.replaceState(null, "", targetUrl);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: "-25% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pt-24">
        <HeroSection />
        <AboutMe />
        <Experience />
        <Skills />
        <DevelopmentProcess />
        <Projects />
        <Services />
        <Achievements />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default function Home() {
  return <PortfolioView initialSection="home" />;
}