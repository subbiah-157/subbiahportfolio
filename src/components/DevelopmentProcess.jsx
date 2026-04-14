"use client";
import React, { useEffect, useRef, useState } from "react";
import "./DevelopmentProcess.css";

import { 
  SiFigma, 
  SiReact, 
  SiNodedotjs, 
  SiMysql, 
  SiGithubactions,
  SiGoogleanalytics,
  SiTestcafe,
  SiVercel,
  SiNetlify,
  SiSketch
} from "react-icons/si";
import { 
  FaLightbulb, 
  FaTasks, 
  FaCode, 
  FaServer, 
  FaDatabase, 
  FaFlask, 
  FaRocket,
  FaSearch
} from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import { motion } from "framer-motion";

const PROCESS_STEPS = [
  {
    id: 1,
    title: "Requirement Research",
    subtitle: "Understand client needs, goals, and problem statement",
    icon: <FaSearch />,
    color: "#6366f1", // primary indigo
  },
  {
    id: 2,
    title: "Analysis",
    subtitle: "Break down requirements into technical tasks & architecture",
    icon: <FaTasks />,
    color: "#818cf8", // muted indigo
  },
  {
    id: 3,
    title: "Design",
    subtitle: "UI/UX wireframes and prototypes with Stitch",
    icon: <SiSketch />, // Using Sketch as 'Stitch' design alternative
    color: "#FDB300", 
    tool: "Stitch",
    realColor: "#FDB300"
  },
  {
    id: 4,
    title: "Frontend Dev",
    subtitle: "Building responsive UI using modern frameworks",
    icon: <SiReact />,
    color: "#61DAFB", // react blue
  },
  {
    id: 5,
    title: "Backend Dev",
    subtitle: "Develop APIs, authentication, and business logic",
    icon: <SiNodedotjs />,
    color: "#339933", // node green
  },
  {
    id: 6,
    title: "Database Integration",
    subtitle: "Design schema and manage robust data flow",
    icon: <FaDatabase />,
    color: "#4479A1", // mysql blue
  },
  {
    id: 7,
    title: "Testing",
    subtitle: "Perform unit testing, bug fixing and reliability checks",
    icon: <FaFlask />,
    color: "#ffcc00", // test yellow
  },
  {
    id: 8,
    title: "Deployment",
    subtitle: "Deploying to Azure, Vercel, or Netlify",
    icon: <FaRocket />,
    color: "#0078D4", // azure blue
    tools: [
      { name: "Azure", icon: <VscAzure />, color: "#0078D4" },
      { name: "Vercel", icon: <SiVercel />, color: "#ffffff" },
      { name: "Netlify", icon: <SiNetlify />, color: "#00C7B7" }
    ]
  },
  {
    id: 9,
    title: "CI/CD Pipeline",
    subtitle: "Automate build & deployment using GitHub Actions",
    icon: <SiGithubactions />,
    color: "#2088FF", // github blue
    tool: "GitHub Actions",
    realColor: "#2088FF"
  }
];

const DevelopmentProcess = () => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  return (
    <section 
      className={`process-section ${isInView ? "process-visible" : ""}`} 
      ref={sectionRef}
      id="process"
    >
      <motion.div
        className="process-motion-wrapper"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        onViewportEnter={() => setIsInView(true)}
        onViewportLeave={() => setIsInView(false)}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* ── Header ── */}
      <div className="process-header">
        <span className="process-subtitle">MY WORKFLOW</span>
        <h2 className="process-heading">
          Development <span className="process-highlight">Process</span>
        </h2>
        <p className="process-subheading">
          From idea to deployment with a structured workflow
        </p>
      </div>

      {/* ── Process Container ── */}
      <div className="process-container">
        <div className="process-flow-line">
          <div className="path-base" />
          <div className="path-progress" />
          <div className="path-traveler" />
        </div>

        <div className="process-steps-grid">
          {PROCESS_STEPS.map((step, index) => (
            <div 
              key={step.id} 
              className="process-node-item"
              style={{ 
                "--step-color": step.color, 
                "--step-delay": `${index * 0.2}s`,
                "--step-index": index 
              }}
            >
              <div className="node-wrapper">
                <div className="node-icon-circle">
                  <span className="node-step-num">{step.id}</span>
                  <div className="node-main-icon">{step.icon}</div>
                </div>
                
                <div className="node-content">
                  <h3 className="node-title">{step.title}</h3>
                  <div className="node-tools">
                    {step.tools ? (
                      step.tools.map((t, i) => (
                        <span 
                          key={i} 
                          className="tool-mini" 
                          title={t.name}
                          style={t.color ? { color: t.color, filter: 'none', opacity: 1 } : {}}
                        >{t.icon}</span>
                      ))
                    ) : (
                      step.tool && (
                        <span 
                          className="tool-mini" 
                          title={step.tool}
                          style={step.realColor ? { color: step.realColor, filter: 'none', opacity: 1 } : {}}
                        >{step.icon}</span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Live Stage Indicator (Optional enhancement) ── */}
      <div className="process-footer">
        <div className="live-indicator">
          <span className="pulse-dot"></span>
          Ready to scale your vision
        </div>
        </div>
      </motion.div>
    </section>
  );
};

export default DevelopmentProcess;
