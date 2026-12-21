"use client";
import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaPaperPlane } from "react-icons/fa";
import "./Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 20;
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Track active section for bottom line indicator
  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "projects", "services", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.getAttribute("id"));
          }
        });
      },
      {
        root: null,
        rootMargin: "-30% 0px -40% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // ✅ Block background scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [menuOpen]);

  const navLinks = ["Home", "About", "Skills", "Projects", "Services"];

  // ✅ Scroll to section and update browser URL only when clicked
  const scrollToSection = (id) => {
    setActiveSection(id);
    const targetUrl = id === "home" ? "/" : `/#${id}`;
    window.history.pushState(null, "", targetUrl);

    if (window.lenis) {
      window.lenis.scrollTo(`#${id}`, { duration: 1.1 });
    } else {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // ✅ Contact scroll
  const handleContactClick = () => {
    scrollToSection("contact");
  };

  // ✅ Nav smooth scroll
  const handleNavClick = (id, e) => {
    e.preventDefault(); // stop default jump
    scrollToSection(id);
  };

  return (
    <header className={`header ${scrolled ? "scrolled" : "default"}`}>
      <div className="container">

        {/* LEFT - LOGO */}
        <div className="logo">
          <span className="logo-name">Subbiah SM</span>
        </div>

        {/* CENTER - NAV */}
        <div className="nav-wrapper">
          <nav className="nav">
            {navLinks.map((link) => {
              const linkId = link.toLowerCase();
              const isActive = activeSection === linkId;
              return (
                <a
                  key={link}
                  href={`#${linkId}`}
                  className={isActive ? "active" : ""}
                  onClick={(e) => handleNavClick(linkId, e)}
                >
                  {link}
                </a>
              );
            })}
          </nav>
        </div>

        {/* RIGHT - BUTTON */}
        <div className="actions">
          <button 
            className={`contact-btn ${activeSection === "contact" ? "active" : ""}`} 
            onClick={handleContactClick}
          >
            Contact
            <FaPaperPlane size={15} />
          </button>
        </div>

        {/* MOBILE TOGGLE ICON */}
        <div className="mobile" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* MOBILE MENU */}
        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          <nav className="mobile-nav">
            {navLinks.map((link) => {
              const linkId = link.toLowerCase();
              const isActive = activeSection === linkId;
              return (
                <a
                  key={link}
                  href={`#${linkId}`}
                  className={isActive ? "active" : ""}
                  onClick={(e) => {
                    handleNavClick(linkId, e);
                    setMenuOpen(false); // Close menu on click
                  }}
                >
                  {link}
                </a>
              );
            })}
            <button 
              className="mobile-contact-btn" 
              onClick={() => {
                handleContactClick();
                setMenuOpen(false); // Close menu on click
              }}
            >
              Contact
              <FaPaperPlane size={15} />
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}