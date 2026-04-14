"use client";
import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaPaperPlane } from "react-icons/fa";
import "./Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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

  // ✅ Contact scroll
  const handleContactClick = () => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // ✅ Nav smooth scroll
  const handleNavClick = (id, e) => {
    e.preventDefault(); // stop default jump
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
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
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => handleNavClick(link.toLowerCase(), e)}
              >
                {link}
              </a>
            ))}
          </nav>
        </div>

        {/* RIGHT - BUTTON */}
        <div className="actions">
          <button className="contact-btn" onClick={handleContactClick}>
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
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => {
                  handleNavClick(link.toLowerCase(), e);
                  setMenuOpen(false); // Close menu on click
                }}
              >
                {link}
              </a>
            ))}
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