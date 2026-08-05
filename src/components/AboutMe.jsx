"use client";
import React from "react";
import { FaGraduationCap, FaSchool, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaCode, FaChartBar, FaUserGraduate, FaCalendarAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import BorderGlow from "./BorderGlow";
import "./AboutMe.css";

export default function AboutMe() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* LEFT - STORY & CONTACT */}
        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="about-subtitle">Get To Know Me</span>
          <h2 className="about-title">About <span>Myself</span></h2>
          
          <div className="about-story">
            <p className="about-description">
              I’m <span className="highlight">Subbiah Muthu Murugan</span>, a <span className="highlight">Full Stack Developer</span> focused on building scalable, high-performance web applications that deliver seamless user experiences.
            </p>
            <p className="about-description">
              I specialize in designing efficient system architectures, developing responsive interfaces, and ensuring reliable <span className="highlight">backend performance</span>. I enjoy solving <span className="highlight">complex problems</span> and transforming ideas into robust, real-world digital solutions.
            </p>
          </div>

          <div className="contact-grid">
            <a href="mailto:subbiahmuthu397@gmail.com" className="contact-card">
              <div className="contact-icon mail-icon"><FaEnvelope /></div>
              <div className="contact-info">
                <label>Email</label>
                <span>subbiahmuthu397@gmail.com</span>
              </div>
            </a>

            <a href="tel:+919500483108" className="contact-card">
              <div className="contact-icon"><FaPhoneAlt /></div>
              <div className="contact-info">
                <label>Phone</label>
                <span>+91 95004 83108</span>
              </div>
            </a>
          </div>

        </motion.div>

        {/* RIGHT - EDUCATION JOURNEY */}
        <motion.div
          className="about-right"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="about-subtitle">Academics</span>
          <h2 className="about-title">Educational <span>Journey</span></h2>

          <div className="education-timeline">
            
            <div className="timeline-item">
              <div className="timeline-dot"><FaUserGraduate /></div>
              <BorderGlow 
                className="timeline-content-glow" 
                borderRadius={24} 
                glowColor="270 95 75" 
                backgroundColor="rgba(255, 255, 255, 0.01)"
                colors={['#a855f7', '#6366f1', '#a855f7']}
                fillOpacity={0}
              >
                <div className="timeline-content">
                  <span className="institution">Karpagam College of Engineering, Coimbatore</span>
                  <h3>B.E (Computer Science & Technology)</h3>
                  <div className="timeline-details">
                    <span><FaCalendarAlt /> 2021 - 2025</span>
                    <span className="grade">CGPA: 7.5</span>
                  </div>
                </div>
              </BorderGlow>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot"><FaSchool /></div>
              <BorderGlow 
                className="timeline-content-glow" 
                borderRadius={24} 
                glowColor="270 95 75" 
                backgroundColor="rgba(255, 255, 255, 0.01)"
                colors={['#a855f7', '#6366f1', '#a855f7']}
                fillOpacity={0}
              >
                <div className="timeline-content">
                  <span className="institution">St. Mark's Higher Secondary School, Mukuperi</span>
                  <h3>Higher Secondary (HSC)</h3>
                  <div className="timeline-details">
                    <span><FaCalendarAlt /> 2020 - 2021</span>
                    <span className="grade">80.30%</span>
                  </div>
                </div>
              </BorderGlow>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot"><FaSchool /></div>
              <BorderGlow 
                className="timeline-content-glow" 
                borderRadius={24} 
                glowColor="270 95 75" 
                backgroundColor="rgba(255, 255, 255, 0.01)"
                colors={['#a855f7', '#6366f1', '#a855f7']}
                fillOpacity={0}
              >
                <div className="timeline-content">
                  <span className="institution">St. Mark's Higher Secondary School, Mukuperi</span>
                  <h3>Secondary School (SSLC)</h3>
                  <div className="timeline-details">
                    <span><FaCalendarAlt /> 2018 - 2019</span>
                    <span className="grade">70.2%</span>
                  </div>
                </div>
              </BorderGlow>
            </div>

          </div>
    
        </motion.div>

      </div>
    </section>
  );
}