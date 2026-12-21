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
          window.lenis.scrollTo(`#${initialSection}`, { duration: 1.1 });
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