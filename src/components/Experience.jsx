"use client";
import React from "react";
import { FaCalendarAlt, FaStar, FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="prof-exp-section">
      <motion.div
        className="experience-motion-wrapper"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="prof-exp-container">
        
        {/* HEADER */}
        <div className="prof-exp-header">
          <span className="prof-exp-subtitle">MY JOURNEY</span>
          <h2 className="prof-exp-title">
            Professional <span>Experience</span>
          </h2>
        </div>

        {/* PERIOD-BASED TIMELINE */}
        <div className="prof-exp-timeline">

          {/* ITEM 1 - GROWTH PHASE */}
          <div className="prof-exp-item">
            <div className="prof-exp-period">
              <span className="period-tag">Present</span>
              <span className="period-date">Aug 2025</span>
            </div>
            
            <div className="prof-exp-marker">
              <div className="marker-dot"></div>
              <div className="marker-line"></div>
            </div>

            <div className="prof-exp-content">
              <div className="prof-exp-meta">
                <span className="phase-badge">GROWTH PHASE</span>
                <h3>Associate System Engineer</h3>
                <span className="company-name">Devopstrio · Full-time · <span className="duration-badge">11 Months Exp</span></span>
              </div>

              <div className="prof-exp-body">
                <p className="summary-text">
                  Developing scalable applications while mastering modern technologies 
                  in a collaborative production environment.
                </p>
                
                <ul className="details-list">
                  <li><FaCheckCircle className="check-icon" /> Building scalable, production-ready solutions</li>
                  <li><FaCheckCircle className="check-icon" /> Mastering evolving full-stack technologies</li>
                  <li><FaCheckCircle className="check-icon" /> Azure-based cloud deployment and data management</li>
                  <li><FaCheckCircle className="check-icon" /> Team collaboration and reliable deliverables</li>
                </ul>

                <div className="outcome-container">
                  <div className="outcome-pill">
                    <FaStar className="star-icon" /> Outcome: Growing as a full-stack developer in production environments.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ITEM 2 - FOUNDATION PHASE */}
          <div className="prof-exp-item">
            <div className="prof-exp-period">
              <span className="period-tag">2023</span>
              <span className="period-date">June – July</span>
            </div>
            
            <div className="prof-exp-marker">
              <div className="marker-dot"></div>
              <div className="marker-line"></div>
            </div>

            <div className="prof-exp-content">
              <div className="prof-exp-meta">
                <span className="phase-badge">FOUNDATION PHASE</span>
                <h3>Frontend Development Intern</h3>
                <span className="company-name">IBM SkillsBuild · Internship · <span className="duration-badge">6 Weeks</span></span>
              </div>

              <div className="prof-exp-body">
                <p className="summary-text">
                  Built a strong foundation in web development through structured learning 
                  and real-world project implementation.
                </p>
                
                <ul className="details-list">
                  <li><FaCheckCircle className="check-icon" /> Built responsive Netflix clone project</li>
                  <li><FaCheckCircle className="check-icon" /> Mastered core layout and styling workflows</li>
                  <li><FaCheckCircle className="check-icon" /> Strengthened real-world problem solving</li>
                </ul>

                <div className="outcome-container">
                  <div className="outcome-pill">
                    <FaStar className="star-icon" /> Outcome: Successfully completed project-based certification.
                  </div>
                  <a 
                    href="/images/awiitern.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="view-cert-btn"
                  >
                    View Certificate <FaExternalLinkAlt className="cert-icon" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      </motion.div>
    </section>
  );
}