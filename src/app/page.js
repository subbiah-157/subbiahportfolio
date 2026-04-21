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

export default function Home() {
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