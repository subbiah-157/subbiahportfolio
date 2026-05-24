"use client";
import React, { useState, useEffect } from "react";
import { FaLinkedin, FaGithub, FaTrophy, FaJava, FaReact, FaNodeJs, FaArrowRight, FaLayerGroup, FaInstagram, FaFacebookF, FaWhatsapp, FaEnvelope, FaChevronDown, FaDownload } from "react-icons/fa";
import { SiLeetcode, SiMongodb, SiExpress, SiNextdotjs } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { motion } from "framer-motion";
import "./HeroSection.css";

export default function HeroSection() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY;
            const heroHeight = document.getElementById("home")?.offsetHeight || 800;
            const progress = Math.min(scrollPos / heroHeight, 1);
            setScrollProgress(progress);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleScrollToProjects = (e) => {
    e.preventDefault();
    const section = document.getElementById("projects");
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
};

    return (
        <section id="home" className="hero">
            <div className="container">
                <div className="hero-grid">

                    {/* LEFT SIDE: CONTENT */}
                    <motion.div
                        className="hero-left"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="hero-header">
                            <span className="hero-intro">Hello, I'm</span>
                            <h1 className="hero-name">Subbiah <br /> Muthu Murugan</h1>
                            <h2 className="hero-role">
                                <span className="role-gradient">Software Engineer</span>
                            </h2>
                        </div>

                        <p className="hero-description">
                            I build scalable, high-performance AI-Driven web & mobile applications with modern technologies,
                            focusing on clean UI and seamless user experience.
                        </p>

                        <div className="hero-actions">
                            <a href="" onClick={handleScrollToProjects} className="btn-primary">
                                View Work
                                <FaArrowRight />
                            </a>
                            <a href="/resume" className="btn-secondary" target="_blank">
                                Download CV
                                <FaDownload />
                            </a>
                        </div>

                        <div className="hero-social">
                            <span className="social-label">Find me on:</span>
                            <div className="social-icons">
                                <a href="https://www.linkedin.com/in/subbiah-muthu-m/" className="social-link" title="LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                                <a href="https://github.com/subbiah-157" className="social-link" title="GitHub" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                                <a href="https://leetcode.com/u/SubbiahMuthu/" className="social-link" title="LeetCode" target="_blank" rel="noopener noreferrer"><SiLeetcode /></a>
                                <a href="https://www.skillrack.com/faces/resume.xhtml?id=374268&key=8f2a5f4f28365423f4a995aaf86d403c1d496682" className="social-link" title="SkillRack" target="_blank" rel="noopener noreferrer"><FaTrophy /></a>
                            </div>
                        </div>
                    
                    </motion.div>

                    {/* RIGHT SIDE: PROFILE SECTION */}
                    <motion.div
                        className="hero-right"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="profile-container">

                            {/* IMAGE WRAPPER */}
                            <div className="image-wrapper floating-main">
                                <div className="image-glow"></div>
                                <div className="image-border"></div>
                                <img
                                    src="/images/subbiah.png"
                                    alt="Subbiah SM"
                                    className="profile-photo"
                                />
                            </div>

                            {/* FLOATING TECH ICONS */}
                            <div className="tech-icon floating-icon-1" title="Java"><FaJava color="#f8981d" /></div>
                            <div className="tech-icon floating-icon-2" title="MongoDB"><SiMongodb color="#47a248" /></div>
                            <div className="tech-icon floating-icon-3" title="React"><FaReact color="#61dafb" /></div>
                            <div className="tech-icon floating-icon-4" title="Node.js"><FaNodeJs color="#339933" /></div>
                            <div className="tech-icon floating-icon-5" title="Azure"><VscAzure color="#0078d4" /></div>
                            <div className="tech-icon floating-icon-6" title="Express"><SiExpress color="#fff" /></div>
                            <div className="tech-icon floating-icon-7" title="Next.js"><SiNextdotjs color="#fff" /></div>

                        </div>
                        
                    </motion.div>

                </div>
            </div>

            {/* RIGHT SIDE VERTICAL SOCIALS */}
            <div className="hero-side-socials">
                <div className="side-social-line-top"></div>
                <div className="side-social-links">
                    <a href="mailto:subbiahmuthu397@gmail.com" className="side-social-link" title="Gmail"><FaEnvelope /></a>
                    <a href="https://www.instagram.com/mr_vaathi_7?igsh=Z3B4OXljamk3a2Qx" className="side-social-link" title="Instagram" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                    <a href="https://www.facebook.com/mersal.subbiah?mibextid=ZbWKwL" className="side-social-link" title="Facebook" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
                    <a href="https://wa.me/919500483108" className="side-social-link" title="WhatsApp" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
                </div>
                <div
                    className="side-social-line"
                    style={{
                        height: `${120 + (scrollProgress * 200)}px`,
                        opacity: 1 - (scrollProgress * 0.5)
                    }}
                >
                    <div className="side-arrow-tip">
                        <FaChevronDown />
                    </div>
                </div>
            </div>
        </section>
    );
}