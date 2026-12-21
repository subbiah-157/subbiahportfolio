"use client";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import "./Achievements.css";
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
    <div
      className="cert-card"
      onClick={() => setSelectedImage(cert.image)}
    >
      <div className="cert-image-wrapper">
        <Image
          src={cert.image}
          alt="Certificate"
          fill
          sizes="340px"
          className="cert-image"
        />
        <div className="cert-overlay">
          <div className="cert-hover-icon">
            <FaExpand />
          </div>
        </div>
      </div>
      <div className="card-glow" />
      <div className="card-border" />
    </div>
  );
};

const ACH_PARTICLES = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  x: (i * 41 + 11) % 100,
  y: (i * 61 + 19) % 100,
  size: 1.5 + (i % 3) * 0.6,
  delay: (i * 0.5) % 5,
  dur: 3 + (i % 4),
}));

const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const sliderRef = useRef(null);
  const sectionRef = useRef(null);
  const isScrollingWindowRef = useRef(false);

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

  // Pause horizontal scroll during active page vertical scrolling without React re-renders
  useEffect(() => {
    let scrollTimeout;
    const handleWindowScroll = () => {
      isScrollingWindowRef.current = true;
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrollingWindowRef.current = false;
      }, 150);
    };

    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleWindowScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  useEffect(() => {
    if (isPaused || !isInView) return;

    let animationFrameId;

    const animate = () => {
      if (!isScrollingWindowRef.current && sliderRef.current) {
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
  }, [isPaused, isInView]);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const amount = direction === "left" ? -440 : 440;
      sliderRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <section className="achievements-section" id="achievements" ref={sectionRef}>
      <div className="achievements-particles" aria-hidden="true">
        {ACH_PARTICLES.map((p) => (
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

      <div className="achievements-content">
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
      </div>

      {/* Modal / Popup */}
      {selectedImage && (
        <div
          className="cert-modal-overlay"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="cert-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setSelectedImage(null)}>
              <FaTimes />
            </button>
            <img src={selectedImage} alt="Expanded Certificate" className="modal-image" decoding="async" />
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;
