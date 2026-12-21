"use client";
import React, { useState, useEffect, useRef } from "react";
import "./Contact.css";
import { 
  FaUser, 
  FaEnvelope, 
  FaTag, 
  FaBriefcase, 
  FaCommentAlt, 
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaJava,
  FaCode,
  FaPaintBrush,
  FaServer,
  FaCloud,
  FaMobileAlt,
  FaDatabase,
  FaRocket,
  FaTools,
  FaGlobe,
  FaRobot,
  FaHandshake,
  FaCogs,
  FaShoppingCart,
  FaComments,
  FaInfinity,
  FaCloudUploadAlt,
  FaProjectDiagram,
  FaChevronUp
} from "react-icons/fa";
import { 
  SiJavascript,
  SiTypescript,
  SiReact, 
  SiVite,
  SiNodedotjs, 
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiMysql,
  SiHtml5,
  SiCss,
  SiGit, 
  SiGithub,
  SiOpenai,
  SiVercel,
  SiN8N
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { TbBraces } from "react-icons/tb";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import toast, { Toaster } from "react-hot-toast";

/* ── Service Visual Data ─────────────────────────────── */
const topRow = [
  { icon: <SiReact />,        color: "#61DAFB", label: "MERN Web App" },
  { icon: <FaJava />,         color: "#f89820", label: "Java Web App" },
  { icon: <FaRocket />,       color: "#ef4444", label: "Performance Optimization" },
  { icon: <VscAzure />,       color: "#0078D4", label: "Azure Blob Storage" },
  { icon: <FaShoppingCart />, color: "#fbbf24", label: "E-commerce Dev" },
  { icon: <FaComments />,     color: "#a78bfa", label: "Chat App Dev" },
];

const bottomRow = [
  { icon: <FaCode />,           color: "#6366f1", label: "Portfolio Dev" },
  { icon: <FaMobileAlt />,      color: "#38bdf8", label: "Mobile App Dev" },
  { icon: <FaCloudUploadAlt />, color: "#4ade80", label: "Cloud Deployment" },
  { icon: <FaInfinity />,       color: "#2dd4bf", label: "CI/CD Setup" },
  { icon: <FaProjectDiagram />, color: "#f472b6", label: "N8N Automation" },
  { icon: <SiOpenai />,         color: "#74aa9c", label: "AI Integration" },
];

const ring1Icons = [
  { icon: <SiReact />,    color: "#61DAFB" },
  { icon: <FaJava />,     color: "#f89820" },
];
const ring2Icons = [
  { icon: <VscAzure />,       color: "#0078D4" },
  { icon: <FaShoppingCart />, color: "#fbbf24" },
  { icon: <FaRocket />,       color: "#ef4444" },
  { icon: <FaComments />,     color: "#a78bfa" },
];
const ring3Icons = [
  { icon: <FaCode />,           color: "#6366f1" },
  { icon: <FaMobileAlt />,      color: "#38bdf8" },
  { icon: <FaCloudUploadAlt />, color: "#4ade80" },
  { icon: <FaInfinity />,       color: "#2dd4bf" },
  { icon: <FaProjectDiagram />, color: "#f472b6" },
  { icon: <SiOpenai />,         color: "#74aa9c" },
];
const ring1Pos = [0.15, 0.65];
const ring2Pos = [0.05, 0.30, 0.55, 0.80];
const ring3Pos = [0.05, 0.24, 0.45, 0.66, 0.86];

const Contact = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    service: "",
    otherService: "",
    message: ""
  });

  const [status, setStatus] = useState("idle"); // idle, sending, success, error
  const [errors, setErrors] = useState({});
  const [visible, setVisible] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [hoveredPill, setHoveredPill] = useState(null); // { row, index }

  const sectionRef = useRef(null);
  const topRowRef    = useRef(null);
  const bottomRowRef = useRef(null);
  const hubRef       = useRef(null);
  const svgRef       = useRef(null);
  const progressCircleRef = useRef(null);

  const [lines, setLines] = useState([]);

  /* Measure real DOM positions and compute SVG path data */
  const computeLines = () => {
    if (!sectionRef.current || !topRowRef.current || !bottomRowRef.current || !hubRef.current || !svgRef.current) return;

    const svgEl   = svgRef.current;
    const hubEl   = hubRef.current;

    const svgRect  = svgEl.getBoundingClientRect();
    const hubRect  = hubEl.getBoundingClientRect();

    const hubX = hubRect.left + hubRect.width  / 2 - svgRect.left;
    const hubY = hubRect.top  + hubRect.height / 2 - svgRect.top;

    const collected = [];

    const topPills = topRowRef.current.querySelectorAll(".skill-pill");
    topPills.forEach((pill) => {
      const r = pill.getBoundingClientRect();
      const x = r.left + r.width / 2 - svgRect.left;
      const y = r.bottom - svgRect.top; // bottom edge
      collected.push({ x1: x, y1: y, x2: hubX, y2: hubY, row: 0 });
    });

    const botPills = bottomRowRef.current.querySelectorAll(".skill-pill");
    botPills.forEach((pill) => {
      const r = pill.getBoundingClientRect();
      const x = r.left + r.width  / 2 - svgRect.left;
      const y = r.top - svgRect.top; // top edge
      collected.push({ x1: x, y1: y, x2: hubX, y2: hubY, row: 1 });
    });

    setLines(collected);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { 
        if (e.isIntersecting) {
            setShowScrollButton(true);
        } else {
            // Hide button if we scroll back UP above the section
            if (e.boundingClientRect.top > 0) {
                setShowScrollButton(false);
            }
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);

    const circumference = 2 * Math.PI * 22;
    let ticking = false;
    const handleScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (progressCircleRef.current) {
                    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
                    const pct = totalScroll > 0 ? Math.min(Math.max(window.scrollY / totalScroll, 0), 1) : 0;
                    progressCircleRef.current.style.strokeDashoffset = `${circumference * (1 - pct)}`;
                }
                ticking = false;
            });
            ticking = true;
        }
    };

    const timer = setTimeout(computeLines, 500);
    window.addEventListener("resize", computeLines, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleSelectService = (e) => {
      const serviceTitle = e.detail;
      setFormState(prev => ({ ...prev, service: serviceTitle }));
    };
    window.addEventListener("selectService", handleSelectService);

    return () => {
      obs.disconnect();
      clearTimeout(timer);
      window.removeEventListener("resize", computeLines);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("selectService", handleSelectService);
    };
  }, []);

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const buildPath = ({ x1, y1, x2, y2, row }) => {
    const midY = row === 0 ? y1 + (y2 - y1) * 0.55 : y1 - (y1 - y2) * 0.55;
    return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formState.name.trim()) newErrors.name = "Name is required";
    if (!formState.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formState.subject.trim()) newErrors.subject = "Subject is required";
    if (!formState.message.trim()) newErrors.message = "Message is required";
    if (formState.service === "Others" && !formState.otherService.trim()) {
      newErrors.otherService = "Please specify the requirement";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    Swal.fire({
      title: "Send message?",
      text: "Are you sure you want to send this inquiry?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#6366f1",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, send it!",
      background: "#0f172a",
      color: "#fff",
    }).then(async (result) => {
      if (result.isConfirmed) {
        processSubmission();
      }
    });
  };

  const processSubmission = async () => {
  setStatus("sending");
  const loadingToast = toast.loading("Sending your message...");

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formState.name,
        email: formState.email,
        subject: formState.subject,
        service:
          formState.service === "Others"
            ? formState.otherService
            : formState.service,
        message: formState.message,
      }),
    });

    const data = await response.json();

    if (data.success) {
      toast.success("Message sent successfully!", { id: loadingToast });

      setStatus("success");

      setFormState({
        name: "",
        email: "",
        subject: "",
        service: "",
        otherService: "",
        message: "",
      });

      setTimeout(() => setStatus("idle"), 3000);
    } else {
      toast.error("Oops! Something went wrong.", { id: loadingToast });
      setStatus("error");
    }
  } catch (error) {
    console.error("Submission error:", error);

    toast.error("Internal server error. Please try again later.", {
      id: loadingToast,
    });

    setStatus("error");
  }
};

  const services = [
    "MERN Web Application",
    "Java Web Application",
    "Performance Optimization",
    "Azure Blob Storage",
    "E-commerce Development",
    "Chat Application Development",
    "Portfolio Development",
    "Mobile App Dev",
    "Deployment (Vercel / Netlify / Azure)",
    "CI/CD Setup (GitHub Actions)",
    "N8N Automation",
    "AI Integration (OpenAI, Chatbots, AI Features)",
    "Others"
  ];

  return (
    <section 
      className="contact-section"
      ref={sectionRef}
      id="contact"
    >
      <motion.div
        className="contact-motion-wrapper"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="contact-header">
        <span className="contact-subtitle">GET IN TOUCH</span>
        <h2 className="contact-heading">
          Let's Build Something <span className="contact-highlight">Great</span>
        </h2>
        <p className="contact-subheading">
          Have a project in mind or just want to say hi? I'm always open to discussing new opportunities.
        </p>
      </div>

      <div className="contact-container">
        {/* ── Left Side: Skills Visual ── */}
        <div className="contact-artwork-col">
          <div className="skills-visual-container">
            
            {/* ── Row 1 (Top) ── */}
            <div className="skills-icons-area top-area" ref={topRowRef}>
              <div className="skills-icon-row">
                {topRow.map((skill, i) => (
                  <div
                    key={i}
                    className="skill-pill"
                    style={{ "--pill-color": skill.color }}
                    title={skill.label}
                    onMouseEnter={() => setHoveredPill({ row: 0, index: i })}
                    onMouseLeave={() => setHoveredPill(null)}
                  >
                    <span className="skill-pill-icon">{skill.icon}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── SVG overlay ── */}
            <svg
              ref={svgRef}
              className="skills-lines-svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#8b5cf6" stopOpacity="0.05" />
                  <stop offset="45%"  stopColor="#8b5cf6" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.9"  />
                </linearGradient>
                <linearGradient id="hoverGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#c084fc" stopOpacity="0.2" />
                  <stop offset="50%"  stopColor="#e0aaff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="1"   />
                </linearGradient>
              </defs>

              {lines.map((l, i) => {
                const path = buildPath(l);
                const isHovered = hoveredPill && hoveredPill.row === l.row && hoveredPill.index === (l.row === 0 ? i : i - topRow.length);
                return (
                  <React.Fragment key={i}>
                    <path
                      className={`skill-line-path ${isHovered ? 'line-active' : ''}`}
                      d={path}
                      stroke={isHovered ? "url(#hoverGrad)" : "url(#lineGrad)"}
                      strokeWidth={isHovered ? "2.5" : (l.row === 0 ? "1.4" : "1.1")}
                      fill="none"
                      opacity={isHovered ? "1" : (l.row === 0 ? "0.7" : "0.5")}
                    />
                    {/* Floating Bubble/Particle */}
                    <circle r={isHovered ? "4" : "2.5"} fill={isHovered ? "#c084fc" : "#a78bfa"} className={`line-bubble ${isHovered ? 'bubble-active' : ''}`}>
                      <animateMotion 
                        dur={isHovered ? "1.2s" : `${2.5 + Math.random() * 2}s`} 
                        repeatCount="indefinite" 
                        path={path} 
                        begin={`${-Math.random() * 5}s`}
                      />
                    </circle>
                  </React.Fragment>
                );
              })}
            </svg>

            {/* ── Hub + orbital rings (Center) ── */}
            <div className="skills-hub-wrapper">
              <div className="orbital-system">
                <div className="orbit-ring orbit-ring--3">
                  {ring3Icons.map((item, i) => (
                    <span
                      key={i}
                      className="orbit-icon"
                      style={{
                        "--pos":      ring3Pos[i],
                        "--color":    item.color,
                        "--duration": "38s",
                        "--delay":    `${-i * 7.6}s`,
                      }}
                    >
                      {item.icon}
                    </span>
                  ))}
                </div>

                <div className="orbit-ring orbit-ring--2">
                  {ring2Icons.map((item, i) => (
                    <span
                      key={i}
                      className="orbit-icon"
                      style={{
                        "--pos":      ring2Pos[i],
                        "--color":    item.color,
                        "--duration": "24s",
                        "--delay":    `${-i * 6}s`,
                      }}
                    >
                      {item.icon}
                    </span>
                  ))}
                </div>

                <div className="orbit-ring orbit-ring--1">
                  {ring1Icons.map((item, i) => (
                    <span
                      key={i}
                      className="orbit-icon"
                      style={{
                        "--pos":      ring1Pos[i],
                        "--color":    item.color,
                        "--duration": "14s",
                        "--delay":    `${-i * 7}s`,
                      }}
                    >
                      {item.icon}
                    </span>
                  ))}
                </div>

                <div className="central-hub" ref={hubRef}>
                  <div className="hub-outer-glow" />
                  <div className="hub-sphere">
                    <FaHandshake className="hub-glyph" />
                  </div>
                </div>
              </div>
            </div>

            {/* ── Row 2 (Bottom) ── */}
            <div className="skills-icons-area bottom-area" ref={bottomRowRef}>
              <div className="skills-icon-row">
                {bottomRow.map((skill, i) => (
                  <div
                    key={i}
                    className="skill-pill"
                    style={{ "--pill-color": skill.color }}
                    title={skill.label}
                    onMouseEnter={() => setHoveredPill({ row: 1, index: i })}
                    onMouseLeave={() => setHoveredPill(null)}
                  >
                    <span className="skill-pill-icon">{skill.icon}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Right Side: Contact Form ── */}
        <div className="contact-form-col">
          <form className="contact-form" onSubmit={handleSubmit}>
            
            {/* Name Field */}
            <div className="form-group" style={{ "--delay": "0.1s" }}>
              <label htmlFor="name" className="field-label">Full Name</label>
              <div className={`input-container ${errors.name ? 'has-error' : ''}`}>
                <FaUser className="input-icon" />
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="John Doe"
                  value={formState.name}
                  onChange={handleChange}
                />
              </div>
              {errors.name && <span className="error-text"><FaExclamationCircle /> {errors.name}</span>}
            </div>

            {/* Email Field */}
            <div className="form-group" style={{ "--delay": "0.2s" }}>
              <label htmlFor="email" className="field-label">Email Address</label>
              <div className={`input-container ${errors.email ? 'has-error' : ''}`}>
                <FaEnvelope className="input-icon" />
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="john@example.com"
                  value={formState.email}
                  onChange={handleChange}
                />
              </div>
              {errors.email && <span className="error-text"><FaExclamationCircle /> {errors.email}</span>}
            </div>

            {/* Subject and Service in a grid for desktop */}
            <div className="form-row">
              <div className="form-group" style={{ "--delay": "0.3s" }}>
                <label htmlFor="subject" className="field-label">Subject</label>
                <div className={`input-container ${errors.subject ? 'has-error' : ''}`}>
                  <FaTag className="input-icon" />
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    placeholder="Project Inquiry"
                    value={formState.subject}
                    onChange={handleChange}
                  />
                </div>
                {errors.subject && <span className="error-text"><FaExclamationCircle /> {errors.subject}</span>}
              </div>

              <div className="form-group" style={{ "--delay": "0.4s" }}>
                <label htmlFor="service" className="field-label">Interest</label>
                <div className="input-container">
                  <FaBriefcase className="input-icon" />
                  <select 
                    id="service" 
                    name="service" 
                    value={formState.service}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Select a Service</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Dynamic "Others" Requirement Field */}
            {formState.service === "Others" && (
              <div className="form-group others-input-wrap" style={{ "--delay": "0.1s" }}>
                <label htmlFor="otherService" className="field-label">Specify Requirement</label>
                <div className={`input-container ${errors.otherService ? 'has-error' : ''}`}>
                  <FaBriefcase className="input-icon" />
                  <input 
                    type="text" 
                    id="otherService" 
                    name="otherService" 
                    placeholder="Describe your need..."
                    value={formState.otherService}
                    onChange={handleChange}
                  />
                </div>
                {errors.otherService && <span className="error-text"> {errors.otherService}</span>}
              </div>
            )}

            {/* Message Field */}
            <div className="form-group" style={{ "--delay": "0.5s" }}>
              <label htmlFor="message" className="field-label">Message</label>
              <div className={`input-container textarea-container ${errors.message ? 'has-error' : ''}`}>
                <FaCommentAlt className="input-icon" />
                <textarea 
                  id="message" 
                  name="message" 
                  placeholder="Your message here..."
                  rows="5"
                  value={formState.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              {errors.message && <span className="error-text"><FaExclamationCircle /> {errors.message}</span>}
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className={`submit-btn ${status === 'sending' ? 'btn-loading' : ''} ${status === 'success' ? 'btn-success' : ''}`}
              disabled={status === 'sending' || status === 'success'}
            >
              <span className="btn-text">
                {status === 'idle' && "Send Message"}
                {status === 'sending' && "Sending..."}
                {status === 'success' && "Message Sent!"}
                {status === 'error' && "Action Failed"}
              </span>
              <FaPaperPlane className={`btn-icon ${status === 'success' ? 'fly-away' : ''}`} />
            </button>
          </form>
        </div>
      </div>
      </motion.div>

      {/* ── Move To Top Button ── */}
      <div 
        className={`scroll-to-top-btn ${showScrollButton ? "visible" : ""}`} 
        onClick={scrollToTop}
      >
        <svg className="progress-ring-svg" viewBox="0 0 50 50">
          <circle
            ref={progressCircleRef}
            className="progress-ring-circle"
            strokeWidth="3"
            fill="transparent"
            r="22"
            cx="25"
            cy="25"
            style={{
              strokeDasharray: `${2 * Math.PI * 22}`,
              strokeDashoffset: `${2 * Math.PI * 22}`
            }}
          />
        </svg>
        <div className="scroll-btn-icon-wrap">
          <FaChevronUp className="scroll-btn-icon" />
        </div>
        <span className="scroll-btn-tooltip">Back to Top</span>
      </div>
      <Toaster position="top-right" reverseOrder={false} />
    </section>
  );
};

export default Contact;
