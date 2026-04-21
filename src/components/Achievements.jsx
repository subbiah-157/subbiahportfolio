"use client";
import React, { useEffect, useState, useRef } from "react";
import "./Achievements.css";
import { motion, useAnimation, useInView, AnimatePresence, useScroll, useTransform } from "framer-motion";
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

const CertCard = ({ cert, index, setSelectedImage, sliderRef }) => {
  const cardRef = useRef(null);
  const { scrollXProgress } = useScroll({
    container: sliderRef,
    target: cardRef,
    axis: "x",
    offset: ["start end", "end start"]
  });

  // Center is roughly 0.5 in the viewport. 
  // We want max scale at 0.5, and min at 0 and 1.
  const scale = useTransform(scrollXProgress, [0, 0.5, 1], [0.85, 1.1, 0.85]);
  const y = useTransform(scrollXProgress, [0, 0.5, 1], [20, -20, 20]);
  const opacity = useTransform(scrollXProgress, [0, 0.2, 0.5, 0.8, 1], [0.4, 0.8, 1, 0.8, 0.4]);
  const glowOpacity = useTransform(scrollXProgress, [0.3, 0.5, 0.7], [0, 1, 0]);

  return (
    <motion.div
      ref={cardRef}
      className="cert-card"
      style={{ scale, y, opacity }}
      whileHover={{ scale: 1.15, zIndex: 50 }}
      onClick={() => setSelectedImage(cert.image)}
    >
      <div className="cert-image-wrapper">
        <img src={cert.image} alt="Certificate" className="cert-image" />
        <div className="cert-overlay">
          <div className="cert-hover-icon">
            <FaExpand />
          </div>
        </div>
      </div>
      <motion.div className="card-glow" style={{ opacity: glowOpacity }} />
      <div className="card-border" />
    </motion.div>
  );
};

const Achievements = () => {
  const [particles, setParticles] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const sliderRef = useRef(null);

  useEffect(() => {
    const generated = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1.5 + Math.random() * 2,
      delay: Math.random() * 5,
      dur: 3 + Math.random() * 4,
    }));
    setParticles(generated);
  }, []);
  
  useEffect(() => {
    let animationFrameId;
    
    const animate = () => {
      if (!isPaused && sliderRef.current) {
        const slider = sliderRef.current;
        slider.scrollLeft += 2.2; // Increased speed for smoother continuous motion
        
        const { scrollLeft, scrollWidth, clientWidth } = slider;
        if (scrollLeft + clientWidth >= scrollWidth - 5) {
          slider.scrollLeft = 1; // Seamless loop reset
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const amount = direction === "left" ? -440 : 440;
      sliderRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <section className="achievements-section" id="achievements">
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
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.8 }}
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
                  index={index}
                  setSelectedImage={setSelectedImage}
                  sliderRef={sliderRef}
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
