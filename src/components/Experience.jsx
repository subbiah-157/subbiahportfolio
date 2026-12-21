"use client";
import React, { useState, useEffect } from "react";
import { FaStar, FaCheckCircle, FaExternalLinkAlt, FaTrophy, FaAward, FaTimes, FaCertificate } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Experience.css";

function calculateDuration(startDateStr) {
  const start = new Date(startDateStr);
  const now = new Date();
  let totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth()) +
    1;
  if (totalMonths < 1) totalMonths = 1;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "Year" : "Years"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "Month" : "Months"}`);
  return parts.join(" ");
}

export default function Experience() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "//cdn.credly.com/assets/utilities/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const experiences = [
    {
      id: "nooliq",
      periodTag: "Present",
      periodDate: "Oct 2026 – Present",
      phaseBadge: "SYSTEM ARCHITECTURE PHASE",
      role: "Junior Full Stack Developer",
      company: "Nooliq Technologies, Pallikaranai, Chennai",
      type: "Full-time",
      durationBadge: calculateDuration("2026-10-01"),
      summary:
        "Engineering the Noolbook EduTech product with a focus on scalable system design, microservices architecture, and high-efficiency monorepo workflows powered by Turborepo.",
      highlights: [
        "Designed and implemented scalable system architectures and microservices for the Noolbook EduTech platform",
        "Structured and maintained multi-package monorepo workflows with Turborepo build caching and shared packages",
        "Developed modular backend services and APIs supporting high-reliability educational product features",
        "Optimized cross-service performance, code maintainability, and production deployment pipelines",
      ],
      outcome: "Building scalable, modular EduTech systems for the Noolbook product.",
      certUrl: null,
      certUrl2: null,
    },
    {
      id: "freelancing",
      periodTag: "Present",
      periodDate: "April 2026 – Present",
      phaseBadge: "SOLUTIONS PHASE",
      role: "Freelancer",
      company: "Auraphoenix",
      type: "Self-Employed / Independent",
      durationBadge: calculateDuration("2026-04-01"),
      summary:
        "Architected and delivered custom web applications, responsive client platforms, and high-performance UI solutions tailored to unique business specifications.",
      highlights: [
        "End-to-end MERN & Next.js web application architecture",
        "Custom API integrations, database design & dynamic UI development",
        "Client requirement analysis, agile delivery & milestone management",
        "Performance optimization, SEO setup, and cloud hosting deployment",
      ],
      outcome: "Successfully delivered 100% responsive, high-performance web applications.",
      certUrl: null,
      certUrl2: null,
    },
    {
      id: "devopstrio",
      periodTag: "2025 – 2026",
      periodDate: "Aug 2025 – July 2026",
      phaseBadge: "PRODUCTION PHASE",
      role: "Associate System Engineer",
      company: "Devopstrio",
      type: "Full-time",
      durationBadge: "1 Year Exp",
      summary:
        "Engineered scalable, AI-based applications across both web and mobile platforms while integrating cloud infrastructure and enterprise workflows in a collaborative production environment.",
      highlights: [
        "Architected & developed AI-based applications for both web and mobile platforms",
        "Integrated intelligent AI models, APIs, and automated workflows into live apps",
        "Azure-based cloud deployment, CI/CD pipelines, and high-performance backend systems",
        "Cross-functional team collaboration delivering robust web & mobile AI solutions",
      ],
      outcome: "Successfully delivered AI-driven web and mobile applications in production.",
      certUrl: null,
      certUrl2: null,
      profileImage: "/images/devopstrio-profile.png",
      achievements: [
        { id: 1, img: "/images/award1.jpg", title: "Recognition & Quality Champion Award" },
        { id: 2, img: "/images/award2.jpg", title: "Project Excellence Recognition" },
        {
          id: 3,
          type: "credly",
          badgeId: "807165d2-6686-4469-8e52-1d3c0c9a306e",
          title: "Microsoft AI Skills Fest 2026 Badge",
        },
      ],
    },
    {
      id: "internship",
      periodTag: "2023",
      periodDate: "June 2023 – July 2023",
      phaseBadge: "FOUNDATION PHASE",
      role: "Frontend Development Intern",
      company: "IBM SkillsBuild & AICTE",
      type: "Internship",
      durationBadge: "6 Weeks",
      summary:
        "Gained hands-on practical web development experience building responsive frontend applications and mastering component architectures.",
      highlights: [
        "Built responsive web applications including Netflix Clone & web tools",
        "Mastered modern layout, component architectures, and styling workflows",
        "Strengthened practical problem-solving in real-world frontend dev",
        "Earned official AICTE & IBM SkillsBuild project-based certifications",
      ],
      outcome: "Successfully completed project-based internship and earned dual certifications.",
      certUrl: "/images/awiitern.pdf",
      certUrl2: null,
    },
  ];

  return (
    <section id="experience" className="prof-exp-section">
      <motion.div
        className="experience-motion-wrapper"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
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
            {experiences.map((exp) => {
              const hasRightSideImage = !!exp.profileImage;
              const hasAchievements = exp.achievements && exp.achievements.length > 0;

              return (
                <div className="prof-exp-item" key={exp.id}>
                  <div className="prof-exp-period">
                    <span className="period-tag">{exp.periodTag}</span>
                    <span className="period-date">{exp.periodDate}</span>
                  </div>

                  <div className="prof-exp-marker">
                    <div className="marker-dot"></div>
                    <div className="marker-line"></div>
                  </div>

                  <div className="prof-exp-content">
                    <div className="prof-exp-meta">
                      <span className="phase-badge">{exp.phaseBadge}</span>
                      <h3>{exp.role}</h3>
                      <span className="company-name">
                        {exp.company} · {exp.type} ·{" "}
                        <span className="duration-badge">{exp.durationBadge}</span>
                      </span>
                    </div>

                    <div className={`prof-exp-body ${hasRightSideImage ? "has-split-layout" : ""}`}>
                      {/* LEFT COLUMN CONTENT */}
                      <div className="prof-exp-left-col">
                        <p className="summary-text">{exp.summary}</p>

                        <ul className="details-list">
                          {exp.highlights.map((item, idx) => (
                            <li key={idx}>
                              <FaCheckCircle className="check-icon" /> {item}
                            </li>
                          ))}
                        </ul>

                        <div className="outcome-container">
                          <div className="outcome-pill">
                            <FaStar className="star-icon" /> Outcome: {exp.outcome}
                          </div>
                          {exp.certUrl && (
                            <div className="cert-buttons-group">
                              <a
                                href={exp.certUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="view-cert-btn"
                              >
                                View Certificate <FaExternalLinkAlt className="cert-icon" />
                              </a>
                              {exp.certUrl2 && (
                                <a
                                  href={exp.certUrl2}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="view-cert-btn"
                                >
                                  AICTE Cert <FaExternalLinkAlt className="cert-icon" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* RIGHT COLUMN CONTENT (CLEAN PROFILE PHOTO WITH CERTIFIED BADGE) */}
                      {hasRightSideImage && (
                        <div className="prof-exp-right-col">
                          <div
                            className="prof-exp-clean-profile"
                            onClick={() => setSelectedImage({ img: exp.profileImage, title: "Subbiah Muthu Murugan - AI Fullstack Developer" })}
                            title="Click to view full photo"
                          >
                            <div className="profile-certified-badge">
                              <FaCertificate className="certified-icon" /> Certified
                            </div>
                            <img
                              src={exp.profileImage}
                              alt="Subbiah Muthu Murugan"
                              className="clean-profile-img"
                            />
                            <div className="clean-profile-label">
                              <span className="clean-profile-name">Subbiah Muthu Murugan</span>
                              <span className="clean-profile-role">AI Fullstack Developer</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* BOTTOM ACHIEVEMENTS & HONORS (MOVED BELOW OUTCOME) */}
                    {hasAchievements && (
                      <div className="prof-exp-achievements-bottom">
                        <h4 className="achievements-title">
                          <FaTrophy className="trophy-icon" /> Achievements & Recognition
                        </h4>
                        <div className="awards-grid-bottom">
                          {exp.achievements.map((award) =>
                            award.type === "credly" ? (
                              <div key={award.id} className="award-card-full credly-award-card">
                                <div className="credly-embed-wrapper">
                                  <div
                                    data-iframe-width="150"
                                    data-iframe-height="270"
                                    data-share-badge-id={award.badgeId}
                                    data-share-badge-host="https://www.credly.com"
                                  ></div>
                                </div>
                                <span className="award-card-title">{award.title}</span>
                              </div>
                            ) : (
                              <div
                                key={award.id}
                                className="award-card-full"
                                onClick={() => setSelectedImage({ img: award.img, title: award.title })}
                                title={`Click to view ${award.title}`}
                              >
                                <div className="award-img-wrapper-full">
                                  <img src={award.img} alt={award.title} className="award-img-full" />
                                  <div className="award-hover-overlay">
                                    <FaAward className="award-hover-icon" />
                                  </div>
                                </div>
                                <span className="award-card-title">{award.title}</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* LIGHTBOX MODAL OVERLAY */}
      {selectedImage && (
        <div className="img-modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="img-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="img-modal-close" onClick={() => setSelectedImage(null)}>
              <FaTimes />
            </button>
            <img src={selectedImage.img} alt={selectedImage.title} className="img-modal-preview" />
            <p className="img-modal-caption">{selectedImage.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}