"use client";
import React, { useState, useEffect, useRef } from "react";
import "./Services.css";
import { 
  FaJava, 
  FaRocket, 
  FaShoppingCart, 
  FaComments, 
  FaCode, 
  FaMobileAlt, 
  FaCloudUploadAlt, 
  FaInfinity, 
  FaProjectDiagram,
  FaChevronRight,
  FaExternalLinkAlt,
  FaArrowRight
} from "react-icons/fa";
import { 
  SiReact, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiSpringboot, 
  SiMysql, 
  SiNextdotjs, 
  SiStripe, 
  SiSocketdotio, 
  SiFirebase, 
  SiFramer, 
  SiVercel, 
  SiNetlify, 
  SiGithubactions, 
  SiDocker, 
  SiN8N, 
  SiOpenai,
  SiTailwindcss,
  SiJavascript,
  SiTypescript
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { motion, AnimatePresence } from "framer-motion";

const SERVICES_DATA = [
  {
    id: "mern",
    title: "MERN Web Application",
    icon: <SiReact />,
    description: "Building robust, scalable, and high-performance full-stack web applications using the MERN stack. I focus on clean architecture and seamless user experiences.",
    techStack: [
      { icon: <SiReact />, name: "React" },
      { icon: <SiNodedotjs />, name: "Node.js" },
      { icon: <SiExpress />, name: "Express" },
      { icon: <SiMongodb />, name: "MongoDB" }
    ],
    features: ["RESTful API Development", "JWT Authentication", "Real-time Data Updates", "Responsive Design"],
    color: "#61DAFB",
    badge: "Popular"
  },
  {
    id: "java",
    title: "Java Web Application",
    icon: <FaJava />,
    description: "Developing enterprise-grade web applications with Java and Spring Boot. High emphasis on security, scalability, and maintainable codebases.",
    techStack: [
      { icon: <FaJava />, name: "Java" },
      { icon: <SiSpringboot />, name: "Spring Boot" },
      { icon: <SiMysql />, name: "MySQL" },
      { icon: <SiJavascript />, name: "JS" }
    ],
    features: ["Microservices Architecture", "Spring Security", "Database Excellence", "API Management"],
    color: "#f89820"
  },
  {
    id: "performance",
    title: "Performance Optimization",
    icon: <FaRocket />,
    description: "Transforming slow applications into lightning-fast experiences. I optimize everything from assets to database queries and server response times.",
    techStack: [
      { icon: <FaRocket />, name: "Analytics" },
      { icon: <SiNextdotjs />, name: "Next.js" },
      { icon: <FaCode />, name: "Refactor" }
    ],
    features: ["Core Web Vitals Improvement", "Code Splitting & Lazy Loading", "Image Optimization", "Caching Strategies"],
    color: "#ef4444",
    badge: "Trending"
  },
  {
    id: "azure",
    title: "Azure Blob Storage",
    icon: <VscAzure />,
    description: "Complete cloud storage solutions using Microsoft Azure. Scalable, secure, and efficient data handling for modern web and mobile apps.",
    techStack: [
      { icon: <VscAzure />, name: "Azure" },
      { icon: <SiNodedotjs />, name: "Node.js" },
      { icon: <FaCode />, name: "Storage API" }
    ],
    features: ["Scalable Data Storage", "Secure Access Control", "CDN Acceleration", "Automated Backups"],
    color: "#0078D4"
  },
  {
    id: "ecommerce",
    title: "E-commerce Development",
    icon: <FaShoppingCart />,
    description: "Creating full-featured online stores that convert. From shopping carts to secure payment gateways, I build the tech that powers your business.",
    techStack: [
      { icon: <SiNextdotjs />, name: "Next.js" },
      { icon: <SiStripe />, name: "Stripe" },
      { icon: <SiTailwindcss />, name: "Tailwind" },
      { icon: <SiMongodb />, name: "MongoDB" }
    ],
    features: ["Seamless Checkout Flow", "Payment Integration", "Inventory Management", "User Dashboard"],
    color: "#fbbf24",
    badge: "Hot"
  },
  {
    id: "chat",
    title: "Chat App Development",
    icon: <FaComments />,
    description: "Real-time communication platforms built for speed and reliability. Whether it's 1-on-1 or group chats, I ensure low latency and message integrity.",
    techStack: [
      { icon: <SiSocketdotio />, name: "Socket.io" },
      { icon: <SiFirebase />, name: "Firebase" },
      { icon: <SiReact />, name: "React" },
      { icon: <SiNodedotjs />, name: "Node.js" }
    ],
    features: ["Instant Messaging", "Online/Offline Status", "File Sharing", "Message History"],
    color: "#a78bfa"
  },
  {
    id: "portfolio",
    title: "Portfolio Development",
    icon: <FaCode />,
    description: "Making you stand out with a premium digital presence. I craft unique portfolios that showcase your personality and skills with high visual impact.",
    techStack: [
      { icon: <SiReact />, name: "React" },
      { icon: <SiFramer />, name: "Framer" },
      { icon: <SiTailwindcss />, name: "Tailwind" }
    ],
    features: ["Stunning Visual Effects", "Modern UI/UX Designs", "Optimized Loading", "SEO Standardized"],
    color: "#6366f1"
  },
  {
    id: "mobile",
    title: "Mobile App Dev",
    icon: <FaMobileAlt />,
    description: "Native-like mobile experiences using cross-platform technologies. Get your app on both iOS and Android with a single codebase.",
    techStack: [
      { icon: <SiReact />, name: "React Native" },
      { icon: <SiFirebase />, name: "Firebase" },
      { icon: <SiJavascript />, name: "JS/TS" }
    ],
    features: ["iOS & Android Support", "Push Notifications", "Smooth Animations", "Offline Capability"],
    color: "#38bdf8"
  },
  {
    id: "deployment",
    title: "Deployment (Vercel / Netlify / Azure)",
    icon: <FaCloudUploadAlt />,
    description: "Taking your application live with best-in-class cloud hosting. I handle everything from domain setup to server configuration and SSL certificates.",
    techStack: [
      { icon: <SiVercel />, name: "Vercel" },
      { icon: <SiNetlify />, name: "Netlify" },
      { icon: <VscAzure />, name: "Azure" }
    ],
    features: ["Continuous Deployment", "SSL Configuration", "Custom Domain Link", "Edge Functions"],
    color: "#4ade80"
  },
  {
    id: "cicd",
    title: "CI/CD Setup (GitHub Actions)",
    icon: <FaInfinity />,
    description: "Automating your development lifecycle. I set up robust pipelines that test, build, and deploy your code automatically with every push.",
    techStack: [
      { icon: <SiGithubactions />, name: "GitHub Actions" },
      { icon: <SiDocker />, name: "Docker" },
      { icon: <FaInfinity />, name: "Pipeline" }
    ],
    features: ["Automated Testing", "Environment Syncing", "Build Automation", "Error Notifications"],
    color: "#2dd4bf"
  },
  {
    id: "n8n",
    title: "N8N Automation",
    icon: <SiN8N />,
    description: "Connecting your apps and automating your business workflows. I build custom nodes and complex workflows to save you hours of manual work.",
    techStack: [
      { icon: <SiN8N />, name: "N8N" },
      { icon: <FaProjectDiagram />, name: "Workflow" },
      { icon: <FaExternalLinkAlt />, name: "Webhooks" }
    ],
    features: ["Tool Orchestration", "API Integration", "Data Transformation", "Event-driven Workflows"],
    color: "#ea4b71"
  },
  {
    id: "ai",
    title: "AI Integration (OpenAI, Chatbots, AI Features)",
    icon: <SiOpenai />,
    description: "Bringing the power of AI to your software. From custom chatbots to smart data analysis, I integrate cutting-edge LLMs into your existing stack.",
    techStack: [
      { icon: <SiOpenai />, name: "OpenAI" },
      { icon: <SiTypescript />, name: "TypeScript" },
      { icon: <SiN8N />, name: "Flows" }
    ],
    features: ["AI Chatbot Dev", "Natural Language App", "Semantic Search", "Productivity Tools"],
    color: "#74aa9c",
    badge: "Modern"
  }
];

const Services = () => {
  const [activeService, setActiveService] = useState(SERVICES_DATA[0]);
  const [isMobile, setIsMobile] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);

    // Auto-close "View More" when scrolling away
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setShowAllServices(false);
        }
      },
      { threshold: 0.1 } // Small threshold to catch when it's mostly gone
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const visibleServices = showAllServices ? SERVICES_DATA : SERVICES_DATA.slice(0, 7);

  const handleStartProject = (title) => {
    // Dispatch custom event to let Contact component know which service to select
    const event = new CustomEvent("selectService", { detail: title });
    window.dispatchEvent(event);
  };

  return (
    <section className="services-section" id="services" ref={sectionRef}>
      <motion.div
        className="services-container"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        
        {/* Header Section */}
        <div className="services-header">
          <motion.span 
            className="services-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            SOLUTIONS I OFFER
          </motion.span>
          <motion.h2 
            className="services-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            My <span className="highlight">Services</span>
          </motion.h2>
          <motion.p 
            className="services-desc"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Transforming ideas into high-performance digital realities with precision and creativity.
          </motion.p>
        </div>

        <div className="services-content">
          {/* Left Side: Services List */}
          <div className="services-list-container">
            <div className={`services-list ${!showAllServices ? "faded" : ""}`}>
              {visibleServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  className={`service-item ${activeService.id === service.id ? "active" : ""}`}
                  onClick={() => setActiveService(service)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ x: 10 }}
                  style={{ "--service-color": service.color }}
                >
                  <div className="service-item-icon" style={{ color: service.color }}>
                    {service.icon}
                  </div>
                  <div className="service-item-info">
                    <span className="service-item-title">{service.title}</span>
                    {service.badge && <span className="service-badge">{service.badge}</span>}
                  </div>
                  <div className="service-item-arrow">
                    <FaChevronRight />
                  </div>
                </motion.div>
              ))}
            </div>
            
            {!showAllServices && (
              <button 
                className="show-more-btn"
                onClick={() => setShowAllServices(true)}
              >
                <span>View More Services</span>
                <FaChevronRight className="rotate-90" />
              </button>
            )}
            
            {showAllServices && (
              <button 
                className="show-more-btn"
                onClick={() => setShowAllServices(false)}
              >
                <span>Show Less</span>
                <FaChevronRight className="rotate-270" />
              </button>
            )}
          </div>

          {/* Right Side: Preview Card */}
          <div className="services-preview-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                className="service-preview-card"
                initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -50, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                style={{ "--accent-color": activeService.color }}
              >
                <div className="preview-glow" style={{ background: `radial-gradient(circle at 50% 50%, ${activeService.color}33, transparent 70%)` }} />
                
                <motion.div 
                  className="preview-header"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="preview-icon-box" style={{ borderColor: activeService.color }}>
                    <div className="preview-icon" style={{ color: activeService.color }}>
                      {activeService.icon}
                    </div>
                  </div>
                  <div className="preview-title-box">
                    <h3 className="preview-title">{activeService.title}</h3>
                    {activeService.badge && <span className="preview-badge" style={{ backgroundColor: `${activeService.color}22`, color: activeService.color, borderColor: activeService.color }}>{activeService.badge}</span>}
                  </div>
                </motion.div>

                <motion.p 
                  className="preview-description"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {activeService.description}
                </motion.p>

                <motion.div 
                  className="preview-tech-section"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h4 className="section-label">TECH STACK</h4>
                  <div className="tech-stack-grid">
                    {activeService.techStack.map((tech, i) => (
                      <div key={i} className="tech-item" title={tech.name}>
                        <span className="tech-icon">{tech.icon}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div 
                  className="preview-features-section"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h4 className="section-label">KEY FEATURES</h4>
                  <ul className="features-list">
                    {activeService.features.map((feature, i) => (
                      <li key={i} className="feature-item">
                        <span className="feature-dot" style={{ backgroundColor: activeService.color }} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div 
                  className="preview-footer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <a 
                    href="#contact" 
                    className="cta-button" 
                    style={{ backgroundColor: activeService.color }}
                    onClick={() => handleStartProject(activeService.title)}
                  >
                    <span>Start Project</span>
                    <FaArrowRight />
                  </a>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Services;
