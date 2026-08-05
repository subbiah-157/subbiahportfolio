"use client";
import React, { useEffect, useState, useRef } from "react";
import "./Achievements.css";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaExpand, FaTimes } from "react-icons/fa";

const CERTIFICATES = [
  { id: 1, image: "/images/Data Structure And Algorithms Using Java.png" },
  { id: 2, image: "/images/js.png" },
  { id: 3, image: "/images/frontend.png" },
  { id: 4, image: "/images/sql.png" },
  { id: 5, image: "/images/java.png" },
  { id: 6, image: "/images/conf1.png" },
  { id: 7, image: "/images/conf2.png" },
  { id: 8, image: "/images/psb.png" },
];

const CertCard = ({ cert, setSelectedImage }) => {
  return (
    <motion.div
      className="cert-card"
      whileHover={{ scale: 1.08, y: -8, zIndex: 50 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={() => setSelectedImage(cert.image)}
    >
      <div className="cert-image-wrapper">
        <img src={cert.image} alt="Certificate" className="cert-image" loading="lazy" />
        <div className="cert-overlay">
          <div className="cert-hover-icon">
            <FaExpand />
          </div>
        </div>
      </div>
      <div className="card-glow" />
      <div className="card-border" />
    </motion.div>
  );
};

const Achievements = () => {
  const [particles, setParticles] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isScrollingWindow, setIsScrollingWindow] = useState(false);

  const sliderRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const generated = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1.5 + Math.random() * 2,
      delay: Math.random() * 5,
      dur: 3 + Math.random() * 4,
    }));
    setParticles(generated);
  }, []);

  // Check section visibility in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Pause horizontal scroll during active page vertical scrolling for max FPS
  useEffect(() => {
    let scrollTimeout;
    const handleWindowScroll = () => {
      setIsScrollingWindow(true);
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrollingWindow(false);
      }, 150);
    };

    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleWindowScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  useEffect(() => {
    let animationFrameId;

    const animate = () => {
      if (!isPaused && isInView && !isScrollingWindow && sliderRef.current) {
        const slider = sliderRef.current;
        slider.scrollLeft += 1.5;

        const { scrollLeft, scrollWidth, clientWidth } = slider;
        if (scrollLeft + clientWidth >= scrollWidth - 5) {
          slider.scrollLeft = 1;
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, isInView, isScrollingWindow]);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const amount = direction === "left" ? -440 : 440;
      sliderRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <section className="achievements-section" id="achievements" ref={sectionRef}>
      <div className="achievements-particles" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className="ach-particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        className="achievements-content"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="achievements-header">
          <span className="ach-subtitle">RECOGNITIONS</span>
          <h2 className="ach-heading">
            Milestones & <span className="ach-highlight">Achievements</span>
          </h2>
          <p className="ach-subheading">
            Certified expertise and professional certifications
          </p>
        </div>

        <div
          className="achievements-slider-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button className="slider-nav-btn prev" onClick={() => scroll("left")} aria-label="Previous">
            <FaChevronLeft />
          </button>

          <div className="achievements-slider-container">
            {/* Glass Blur Edges */}
            <div className="slider-edge-blur left-blur" />
            <div className="slider-edge-blur right-blur" />

            <div
              className="achievements-slider"
              ref={sliderRef}
            >
              {[...CERTIFICATES, ...CERTIFICATES, ...CERTIFICATES].map((cert, index) => (
                <CertCard
                  key={`${cert.id}-${index}`}
                  cert={cert}
                  setSelectedImage={setSelectedImage}
                />
              ))}
            </div>
          </div>

          <button className="slider-nav-btn next" onClick={() => scroll("right")} aria-label="Next">
            <FaChevronRight />
          </button>
        </div>
      </motion.div>

      {/* Modal / Popup */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="cert-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="cert-modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedImage(null)}>
                <FaTimes />
              </button>
              <img src={selectedImage} alt="Expanded Certificate" className="modal-image" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;
