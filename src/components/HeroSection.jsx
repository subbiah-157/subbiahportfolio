"use client";
import React, { useState, useEffect, useRef } from "react";
import { FaLinkedin, FaGithub, FaTrophy, FaJava, FaReact, FaNodeJs, FaArrowRight, FaLayerGroup, FaInstagram, FaFacebookF, FaWhatsapp, FaEnvelope, FaChevronDown, FaDownload } from "react-icons/fa";
import { SiLeetcode, SiMongodb, SiExpress, SiNextdotjs } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { motion } from "framer-motion";
import "./HeroSection.css";

const HeroBackgroundCanvas = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId;
        let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
        let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = canvas.offsetWidth || window.innerWidth;
            height = canvas.height = canvas.offsetHeight || window.innerHeight;
        };

        const resizeObserver = new ResizeObserver(() => handleResize());
        if (canvas.parentElement) {
            resizeObserver.observe(canvas.parentElement);
        } else {
            window.addEventListener("resize", handleResize);
        }

        // Generate 110 small neon green glowing circular dots (4px - 5.5px size)
        const NUM_DOTS = 110;
        const dots = Array.from({ length: NUM_DOTS }, () => {
            const anchorX = Math.random() * width;
            const anchorY = Math.random() * height;
            const duration = 6 + Math.random() * 9; // 6s - 15s duration
            return {
                anchorX,
                anchorY,
                x: anchorX,
                y: anchorY,
                radius: 2 + Math.random() * 0.75, // Radius 2.0px - 2.75px (Diameter 4px - 5.5px)
                floatRangeX: 10 + Math.random() * 15, // 10px - 25px displacement
                floatRangeY: 10 + Math.random() * 15,
                speedX: (2 * Math.PI) / (duration * 60),
                speedY: (2 * Math.PI) / ((duration + Math.random() * 2) * 60),
                phaseX: Math.random() * Math.PI * 2,
                phaseY: Math.random() * Math.PI * 2,
                pulseSpeed: 0.015 + Math.random() * 0.02,
                pulsePhase: Math.random() * Math.PI * 2,
                color: ["#6366f1", "#818cf8", "#c084fc", "#a855f7", "#8b5cf6"][Math.floor(Math.random() * 5)]
            };
        });

        let tick = 0;

        const render = () => {
            tick++;
            ctx.clearRect(0, 0, width, height);

            // Update dot positions & draw connections
            for (let i = 0; i < dots.length; i++) {
                const dot = dots[i];
                dot.x = dot.anchorX + Math.sin(tick * dot.speedX + dot.phaseX) * dot.floatRangeX;
                dot.y = dot.anchorY + Math.cos(tick * dot.speedY + dot.phaseY) * dot.floatRangeY;

                // Opacity blinking strictly between 0.30 and 1.00
                const opacitySin = Math.sin(tick * dot.pulseSpeed + dot.pulsePhase);
                dot.opacity = 0.3 + (opacitySin + 1) * 0.35;

                // Draw subtle connecting lines between nearby dots (max dist 115px, opacity 10-15%)
                for (let j = i + 1; j < dots.length; j++) {
                    const other = dots[j];
                    const dx = dot.x - other.x;
                    const dy = dot.y - other.y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq < 13225) { // 115^2
                        const dist = Math.sqrt(distSq);
                        const lineOpacity = (1 - dist / 115) * 0.14; // max ~0.14 (14%)
                        ctx.beginPath();
                        ctx.moveTo(dot.x, dot.y);
                        ctx.lineTo(other.x, other.y);
                        ctx.strokeStyle = `rgba(129, 140, 248, ${lineOpacity})`;
                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }

            // Render all small glowing neon green circular dots
            for (let i = 0; i < dots.length; i++) {
                const dot = dots[i];
                ctx.save();
                ctx.beginPath();
                ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);

                // Fade out dots as they approach top boundary to keep navbar transparent & clean
                let renderOpacity = dot.opacity;
                if (dot.y < 35) {
                    renderOpacity *= Math.max(0, dot.y / 35);
                }

                // Neon glow effect
                ctx.fillStyle = dot.color;
                ctx.globalAlpha = renderOpacity;
                ctx.shadowColor = dot.color;
                ctx.shadowBlur = 10;
                ctx.fill();
                ctx.restore();
            }

            animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animationFrameId);
            resizeObserver.disconnect();
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return <canvas ref={canvasRef} className="hero-particle-canvas" />;
};

const roles = [
    "Software Engineer",
    "AI-Powered Full Stack Developer",
    "Freelancer"
];

const TypewriterRole = () => {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const fullText = roles[currentRoleIndex];

        const handleTyping = () => {
            if (!isDeleting) {
                setCurrentText(fullText.substring(0, currentText.length + 1));
                if (currentText === fullText) {
                    setTimeout(() => setIsDeleting(true), 2000);
                    return;
                }
            } else {
                setCurrentText(fullText.substring(0, currentText.length - 1));
                if (currentText === "") {
                    setIsDeleting(false);
                    setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
                    return;
                }
            }
        };

        const speed = isDeleting ? 40 : 80;
        const timer = setTimeout(handleTyping, speed);

        return () => clearTimeout(timer);
    }, [currentText, isDeleting, currentRoleIndex]);

    return (
        <span className="typing-text-wrapper">
            <span className="role-gradient-white">{currentText}</span>
            <span className="typing-cursor">|</span>
        </span>
    );
};

export default function HeroSection() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollPos = window.scrollY;
                    const heroHeight = document.getElementById("home")?.offsetHeight || 800;
                    const progress = Math.min(scrollPos / heroHeight, 1);
                    setScrollProgress((prev) => (Math.abs(prev - progress) > 0.01 ? progress : prev));
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleScrollToProjects = (e) => {
        e.preventDefault();
        if (window.lenis) {
            window.lenis.scrollTo("#projects");
        } else {
            const section = document.getElementById("projects");
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <section id="home" className="hero">
            <HeroBackgroundCanvas />
            <div className="container">
                <div className="hero-grid">

                    {/* LEFT SIDE: CONTENT */}
                    <motion.div
                        className="hero-left"
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="hero-header">
                            <span className="hero-intro">Hello, I'm</span>
                            <h1 className="hero-name">Subbiah <br /> Muthu Murugan</h1>
                            <h2 className="hero-role">
                                <TypewriterRole />
                            </h2>
                        </div>

                        <p className="hero-description">
                            I build scalable, AI-driven web and mobile applications using modern technologies with seamless, intelligent user experiences.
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
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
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