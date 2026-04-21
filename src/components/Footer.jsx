"use client";
import React, { useState, useEffect } from "react";
import "./Footer.css";
import { 
  FaFacebookF, 
  FaInstagram, 
  FaGithub, 
  FaLinkedinIn,
  FaTrophy,
  FaEnvelope,
  FaWhatsapp
} from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

const Footer = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const footerElement = document.querySelector(".footer-section");
    if (footerElement) observer.observe(footerElement);

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    { icon: <FaFacebookF />, url: "https://www.facebook.com/mersal.subbiah?mibextid=ZbWKwL", name: "Facebook" },
    { icon: <FaInstagram />, url: "https://www.instagram.com/mr_vaathi_7?igsh=Z3B4OXljamk3a2Qx", name: "Instagram" },
    { icon: <SiLeetcode />, url: "https://leetcode.com/u/SubbiahMuthu/", name: "LeetCode" },
    { icon: <FaTrophy />, url: "https://www.skillrack.com/faces/resume.xhtml?id=374268&key=8f2a5f4f28365423f4a995aaf86d403c1d496682", name: "Skillrack" },
    { icon: <FaGithub />, url: "https://github.com/subbiah-157", name: "GitHub" },
    { icon: <FaLinkedinIn />, url: "https://www.linkedin.com/in/subbiah-muthu-m/", name: "LinkedIn" },
    { icon: <FaWhatsapp />, url: "https://wa.me/919500483108", name: "WhatsApp" },
    { icon: <FaEnvelope />, url: "mailto:subbiahmuthu397@gmail.com", name: "Email" }
  ];

  return (
    <footer className={`footer-section ${visible ? "footer-visible" : ""}`}>
      <div className="footer-container">
        {/* Left Section: Copyright */}
        <div className="footer-col footer-left">
          <p className="copyright-text">
            © 2024 Subbiah Muthu Murugan <span className="sep">|</span> Building the Future with AI Technology
          </p>
        </div>

        {/* Right Section: Social Media Icons */}
        <div className="footer-col footer-right">
          <div className="social-icons">
            {socialLinks.map((social, index) => (
              <a 
                key={index} 
                href={social.url} 
                className="social-icon-link" 
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
                style={{ "--index": index }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
