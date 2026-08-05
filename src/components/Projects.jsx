"use client";

import { useEffect, useState, useRef } from "react";
import {
    FaGithub,
    FaExternalLinkAlt,
    FaExpand,
    FaGlobe,
    FaMobileAlt,
    FaDesktop,
    FaCheckCircle,
    FaClock,
    FaPauseCircle,
} from "react-icons/fa";
import Swal from "sweetalert2";
import { motion, useInView, AnimatePresence } from "framer-motion";
import "./Projects.css";

/* ─── Animation Variants ───────────────────────────── */
const sectionVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
};

const headerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.96 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.65,
            delay: i * 0.12,
            ease: [0.22, 1, 0.36, 1],
        },
    }),
};

const tagVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 6 },
    visible: (i) => ({
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.35, delay: i * 0.06, ease: "backOut" },
    }),
};

/* ─── Status Config ─────────────────────────────────── */
const statusConfig = {
    completed: {
        label: "Completed",
        icon: <FaCheckCircle />,
        className: "status-completed",
    },
    ongoing: {
        label: "Ongoing",
        icon: <FaClock />,
        className: "status-ongoing",
    },
    not_started: {
        label: "Not Started",
        icon: <FaPauseCircle />,
        className: "status-not-started",
    },
};

/* ─── Category Icon Map ─────────────────────────────── */
const getCategoryIcon = (category) => {
    switch (category) {
        case "web": return <FaGlobe title="Web App" />;
        case "mobile": return <FaMobileAlt title="Mobile App" />;
        case "software": return <FaDesktop title="Desktop Software" />;
        default: return null;
    }
};

/* ─── Content Limits ────────────────────────────────── */
const LIMITS = {
    TITLE: 30,
    DESCRIPTION: 100,
    TECH_STACK: 6
};

const truncateText = (text, limit) => {
    if (!text) return "";
    return text.length > limit ? text.substring(0, limit) + "..." : text;
};

/* ─── Single Project Card ───────────────────────────── */
function ProjectCard({ project, index, onImageClick, onDetailsClick }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: false, margin: "-60px" });

    const techStack = Array.isArray(project.techStack)
        ? project.techStack
        : (project.techStack?.split(",") || []);

    const status = statusConfig[project.status] || {
        label: project.status?.replace("_", " ") || "Unknown",
        icon: null,
        className: "status-not-started",
    };

    const imgSrc = `/api/projects/image/${project._id}?t=${new Date(project.updatedAt).getTime()}`;

    const isTitleLong = project.title.length > LIMITS.TITLE;
    const isDescLong = project.description.length > LIMITS.DESCRIPTION;
    const isStackLong = techStack.length > LIMITS.TECH_STACK;
    const needsReadMore = isTitleLong || isDescLong || isStackLong;

    return (
        <motion.div
            ref={ref}
            className="project-card"
            custom={index}
            variants={cardVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            whileHover={{ y: -12, rotateX: 2, rotateY: -2 }}
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        >
            {/* ── Glow aura (intensifies on hover) ── */}
            <div className="card-glow-aura" />

            {/* ── Image Section ── */}
            <div
                className="project-image-container"
                onClick={() => onImageClick(imgSrc, project.title)}
            >
                <img
                    src={imgSrc}
                    alt={project.title}
                    className="project-image"
                    loading="lazy"
                />
                <div className="image-overlay">
                    <motion.div
                        className="expand-btn"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <FaExpand />
                        <span>View Full</span>
                    </motion.div>
                </div>

                {/* corner accent */}
                <div className="img-corner-accent top-left" />
                <div className="img-corner-accent top-right" />
            </div>

            {/* ── Content ── */}
            <div className="project-content">
                {/* Header row */}
                <div className="project-header">
                    <div className="project-title-group">
                        <h3 className="project-card-title">
                            {truncateText(project.title, LIMITS.TITLE)}
                        </h3>
                        <div className="category-icons">
                            {project.categories?.map((cat) => (
                                <span key={cat} className="cat-icon-mini">
                                    {getCategoryIcon(cat)}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Glowing status badge */}
                    <motion.span
                        className={`status-badge ${status.className}`}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: index * 0.12 + 0.3, duration: 0.4 }}
                    >
                        <span className="status-dot" />
                        {status.icon}
                        {status.label}
                    </motion.span>
                </div>

                {/* Description */}
                <div className="description-container">
                    <p className="project-description">
                        {truncateText(project.description, LIMITS.DESCRIPTION)}
                        {needsReadMore && (
                            <button className="read-more-inline" onClick={() => onDetailsClick(project)}>
                                Read More
                            </button>
                        )}
                    </p>
                </div>

                {/* Tech Stack Tags */}
                <div className="tech-tags">
                    <AnimatePresence>
                        {techStack.slice(0, LIMITS.TECH_STACK).map((tech, i) => (
                            <motion.span
                                key={i}
                                className="tech-tag"
                                custom={i}
                                variants={tagVariants}
                                initial="hidden"
                                animate={inView ? "visible" : "hidden"}
                                whileHover={{ scale: 1.1, y: -3 }}
                            >
                                {tech.trim()}
                            </motion.span>
                        ))}
                        {isStackLong && (
                            <span className="tech-tag-more">+{techStack.length - LIMITS.TECH_STACK}</span>
                        )}
                    </AnimatePresence>
                </div>

                {/* Bottom Section */}
                <div className="project-card-footer">
                    <div className="project-footer">
                        <div className="footer-links">
                            {project.githubUrl && project.githubUrl.trim() !== "" && (
                                <motion.a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-link github-btn"
                                    whileHover={{ scale: 1.04, y: -2, translateZ: 30 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    <FaGithub />
                                    <span>GitHub</span>
                                </motion.a>
                            )}

                            {project.liveUrl && project.liveUrl.trim() !== "" && (
                                <motion.a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-link live-btn"
                                    whileHover={{ scale: 1.04, y: -2, translateZ: 30 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    <FaExternalLinkAlt />
                                    <span>Live Preview</span>
                                </motion.a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

/* ─── Loading Skeleton ──────────────────────────────── */
function SkeletonCard() {
    return (
        <div className="project-card skeleton-card">
            <div className="skeleton skeleton-img" />
            <div className="project-content">
                <div className="skeleton skeleton-title" />
                <div className="skeleton skeleton-desc" />
                <div className="skeleton skeleton-desc short" />
                <div className="tech-tags">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="skeleton skeleton-tag" />
                    ))}
                </div>
            </div>
        </div>
    );
}

/* ─── Main Component ────────────────────────────────── */
export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProjects = async () => {
        try {
            const res = await fetch("/api/projects");
            const data = await res.json();
            if (res.ok) {
                setProjects(data.filter((p) => p.isActive));
            }
        } catch (err) {
            console.error("Error fetching projects:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const showImagePopup = (url, title) => {
        Swal.fire({
            title,
            imageUrl: url,
            imageAlt: title,
            showCloseButton: true,
            showConfirmButton: false,
            background: "rgba(10, 14, 31, 0.98)",
            color: "#e2e8f0",
            width: "auto",
            customClass: {
                popup: "pm-image-popup",
                image: "pm-popup-img",
                title: "pm-popup-title",
                closeButton: "pm-close-btn",
            },
        });
    };

    const showProjectDetails = (project) => {
        const techStack = Array.isArray(project.techStack)
            ? project.techStack
            : (project.techStack?.split(",") || []);

        const imgSrc = `/api/projects/image/${project._id}?t=${new Date(project.updatedAt).getTime()}`;

        Swal.fire({
            html: `
        <div class="project-details-popup">
          <div class="popup-image-container">
            <img src="${imgSrc}" alt="${project.title}" class="popup-image" />
          </div>
          <div class="popup-content">
            <h2 class="popup-title">${project.title}</h2>
            <div class="popup-tech-stack">
              ${techStack.map(tech => `<span class="popup-tech-tag">${tech.trim()}</span>`).join('')}
            </div>
            <p class="popup-description">${project.description}</p>
            <div class="popup-links">
              ${project.githubUrl ? `
                <a href="${project.githubUrl}" target="_blank" class="popup-link github">
                  <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 496 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.5 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"></path></svg>
                  GitHub
                </a>
              ` : ''}
              ${project.liveUrl ? `
                <a href="${project.liveUrl}" target="_blank" class="popup-link live">
                  <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M432,320H400a16,16,0,0,0-16,16V448H64V128H176a16,16,0,0,0,16-16V80a16,16,0,0,0-16-16H48A48,48,0,0,0,0,112V464a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V336A16,16,0,0,0,432,320ZM488,0h-128c-21.37,0-32.05,25.91-17,41l35.73,35.73L135,320.37a24,24,0,0,0,0,34l22.63,22.63a24,24,0,0,0,34,0L435.27,133.27,471,169c15,15,41,4.38,41-17V24A24,24,0,0,0,488,0Z"></path></svg>
                  Live Demo
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      `,
            showCloseButton: true,
            showConfirmButton: false,
            background: "rgba(10, 14, 31, 0.98)",
            color: "#e2e8f0",
            width: "600px",
            padding: "0",
            customClass: {
                popup: "pm-details-popup-container",
                closeButton: "pm-close-btn",
            },
        });
    };

    return (
        <section className="projects-section" id="projects">


            {/* ── Section Header ── */}
            <motion.div
                className="projects-header"
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: "-80px" }}
            >
                <motion.div className="section-eyebrow" variants={headerVariants}>
                    <span>PORTFOLIO</span>
                </motion.div>

                <motion.h2 className="projects-title" variants={headerVariants}>
                    My Featured <span className="title-gradient">Projects</span>
                </motion.h2>

                <motion.p className="projects-desc" variants={headerVariants}>
                    A curated showcase of my recent builds — spanning full-stack web apps,
                    mobile experiences, and creative software solutions.
                </motion.p>


            </motion.div>

            {/* ── Projects Grid ── */}
            <div className="projects-grid">
                {loading ? (
                    Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
                ) : projects.length === 0 ? (
                    <motion.div
                        className="no-projects"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <span className="no-projects-icon">🚀</span>
                        <p>Projects launching soon. Stay tuned!</p>
                    </motion.div>
                ) : (
                    projects.map((project, index) => (
                        <ProjectCard
                            key={project._id}
                            project={project}
                            index={index}
                            onImageClick={showImagePopup}
                            onDetailsClick={showProjectDetails}
                        />
                    ))
                )}
            </div>
        </section>
    );
}