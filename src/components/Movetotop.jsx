"use client";
import React, { useState, useEffect } from "react";
import { FaChevronUp } from "react-icons/fa";
import "./Movetotop.css";

const Movetotop = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // 1. Intersection Observer for visibility based on Contact section
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Show only when contact section is at least 50% visible
                setIsVisible(entry.isIntersecting);
            },
            { 
              threshold: 0.5,
              // We use negative rootMargin to hide it when the user scrolls past the top of the contact section
              // but we want it to hide if they scroll back UP above the contact section.
            }
        );

        const contactSection = document.getElementById("contact");
        if (contactSection) {
            observer.observe(contactSection);
        }

        // 2. Scroll event listener for progress indicator
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
                    const currentScroll = window.scrollY;
                    const scrollPercentage = totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0;
                    setProgress((prev) => (Math.abs(prev - scrollPercentage) > 0.5 ? scrollPercentage : prev));
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            if (contactSection) observer.unobserve(contactSection);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        if (window.lenis) {
            window.lenis.scrollTo(0);
        } else {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    };

    return (
        <div 
          className={`scroll-to-top ${isVisible ? "visible" : ""}`} 
          onClick={scrollToTop}
          title="Back to Top"
        >
            <svg className="progress-ring" width="50" height="50">
                <circle
                    className="progress-ring__circle"
                    strokeWidth="3"
                    fill="transparent"
                    r="22"
                    cx="25"
                    cy="25"
                    strokeDasharray={`${2 * Math.PI * 22}`}
                    strokeDashoffset={`${2 * Math.PI * 22 - (progress / 100) * 2 * Math.PI * 22}`}
                />
            </svg>
            <div className="scroll-icon-wrapper">
                <FaChevronUp className="scroll-icon" />
            </div>
            <span className="tooltip">Back to Top</span>
        </div>
    );
};

export default Movetotop;
