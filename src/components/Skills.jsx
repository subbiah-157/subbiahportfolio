"use client";
import React, { useEffect, useRef, useState } from "react";
import "./Skills.css";

import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiMysql,
  SiHtml5,
  SiCss,
  SiNetlify,
  SiVercel,
  SiVscodium,
  SiEclipseide,
  SiGit,
  SiGithub,
  SiDocker,
  SiN8N,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import { motion } from "framer-motion";

/* ── Book / shelf data ─────────────────────────────────────────
   Row 2 now includes Azure as a highlighted cloud-themed book
   ─────────────────────────────────────────────────────────── */
const shelves = [
  [
    { icon: <FaJava />, color: "#f89820", label: "Java", abbr: "JAVA" },
    { icon: <SiJavascript />, color: "#F7DF1E", label: "JavaScript", abbr: "JS" },
    { icon: <SiTypescript />, color: "#3178C6", label: "TypeScript", abbr: "TS" },
    { icon: <SiHtml5 />, color: "#E34F26", label: "HTML5", abbr: "HTML" },
  ],
  [
    { icon: <SiReact />, color: "#61DAFB", label: "React", abbr: "REACT", highlight: false },
    { icon: <SiNextdotjs />, color: "#ffffff", label: "Next.js", abbr: "NEXT", highlight: false },
    { icon: <SiCss />, color: "#1572B6", label: "CSS3", abbr: "CSS", highlight: false },
    { icon: <VscAzure />, color: "#0078D4", label: "Azure", abbr: "AZURE", highlight: true },
  ],
  [
    { icon: <SiNodedotjs />, color: "#339933", label: "Node.js", abbr: "NODE" },
    { icon: <SiExpress />, color: "#c0c0c0", label: "Express", abbr: "EXP" },
    { icon: <SiMongodb />, color: "#47A248", label: "MongoDB", abbr: "MDB" },
    { icon: <SiMysql />, color: "#4479A1", label: "MySQL", abbr: "SQL" },
  ],
];

/* ── Tool floating badges (SVG, positioned around workspace) ── */
const TOOL_BADGES = [
  { label: "n8n", icon: <SiN8N />, color: "#ea4b71", x: 18, y: 30, dur: 3.4, delay: 0 },
  { label: "VS Code", icon: <SiVscodium />, color: "#007ACC", x: 34, y: 20, dur: 3.6, delay: 0.3 },
  { label: "Antigravity", icon: null, color: "#c084fc", x: 54, y: 10, dur: 4.5, delay: 0.9 },
  { label: "Netlify", icon: <SiNetlify />, color: "#00C7B7", x: 78, y: 22, dur: 3.8, delay: 0.6 },
  { label: "Eclipse", icon: <SiEclipseide />, color: "#F7941E", x: 88, y: 42, dur: 3.2, delay: 1.5 },
  { label: "Git", icon: <SiGit />, color: "#F05032", x: 6, y: 44, dur: 4.0, delay: 0.5 },
  { label: "GitHub", icon: <SiGithub />, color: "#e2e8f0", x: 60, y: 82, dur: 3.7, delay: 1.8 },
  { label: "Docker", icon: <SiDocker />, color: "#2496ED", x: 74, y: 70, dur: 3.9, delay: 1.5 },
  { label: "Vercel", icon: <SiVercel />, color: "#ffffff", x: 86, y: 56, dur: 4.1, delay: 1.2 },
];

/* ── Floating particles ─────────────────────────────────────── */
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1.5 + Math.random() * 2.5,
  delay: Math.random() * 6,
  dur: 4 + Math.random() * 5,
}));

/* ══════════════════════════════════════════════════════════════
   Component
   ══════════════════════════════════════════════════════════════ */
const Skills = () => {
  const [particles, setParticles] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const generated = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1.5 + Math.random() * 2.5,
      delay: Math.random() * 6,
      dur: 4 + Math.random() * 5,
    }));
    setParticles(generated);
  }, []);

  return (
    <section
      className="skills-section"
      ref={sectionRef}
      id="skills"
    >
      <motion.div
        className="skills-motion-wrapper"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.12 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      >
      {/* ── Ambient particles ── */}
      <div className="skills-particles" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle"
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

      {/* ── Header ── */}
      <div className="skills-header">
        <span className="skills-subtitle">MY EXPERTISE</span>
        <h2 className="skills-heading">
          Technical <span className="skills-highlight">Skills</span>
        </h2>
        <p className="skills-subheading">
          Technologies powering my development journey
        </p>
      </div>

      {/* ── Two-column layout ── */}
      <div className="skills-columns">

        {/* ════════════ LEFT — Bookshelf / Rack ════════════ */}
        <motion.div
          className="skills-shelf-col"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="shelf-rack">
            <div className="rack-top-bar" />

            {shelves.map((row, si) => (
              <div className="shelf" key={si}>
                <div className="shelf-books">
                  {row.map((book, bi) => (
                    <div
                      className={`book${book.highlight ? " book--highlight" : ""}`}
                      key={bi}
                      style={{ "--book-color": book.color }}
                      title={book.label}
                    >
                      <div className="book-spine">
                        <span className="book-icon">{book.icon}</span>
                        <span className="book-label">{book.abbr}</span>
                        {book.highlight && <span className="book-cloud-tag">CLOUD</span>}
                      </div>
                      <div className="book-pages" />
                      <div className="book-tooltip">{book.label}</div>
                    </div>
                  ))}
                </div>
                <div className="shelf-board" />
              </div>
            ))}

            <div className="rack-leg rack-leg--left" />
            <div className="rack-leg rack-leg--right" />
            <div className="rack-floor-glow" />
          </div>

          <p className="shelf-caption">Tech Stack Library</p>
        </motion.div>

        {/* ════════════ RIGHT — Workspace Scene ════════════ */}
        <motion.div
          className="skills-workspace-col"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="workspace-scene">

            {/* background glow blob */}
            <div className="ws-bg-blob" />

            {/* ── Floating tool badges (HTML, positioned via CSS) ── */}
            {TOOL_BADGES.map((tool, i) => (
              <div
                key={i}
                className="tool-badge"
                style={{
                  "--badge-color": tool.color,
                  "--badge-dur": `${tool.dur}s`,
                  "--badge-delay": `${tool.delay}s`,
                  left: `${tool.x}%`,
                  top: `${tool.y}%`,
                }}
                title={tool.label}
              >
                <span className="tool-badge-icon">
                  {tool.icon ?? <span className="tool-badge-ag">AG</span>}
                </span>
                <span className="tool-badge-name">{tool.label}</span>
              </div>
            ))}

            {/* ── SVG workspace illustration ── */}
            <svg
              className="workspace-svg"
              viewBox="0 0 480 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Developer workspace illustration"
            >
              <defs>
                <linearGradient id="deskGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1e1b4b" />
                  <stop offset="100%" stopColor="#0f0f2e" />
                </linearGradient>
                <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0d1117" />
                  <stop offset="100%" stopColor="#161b22" />
                </linearGradient>
                <linearGradient id="screenGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#c084fc" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="laptopLid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1e1b4b" />
                  <stop offset="100%" stopColor="#0d0a30" />
                </linearGradient>
                <filter id="glow2">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="softBloom">
                  <feGaussianBlur stdDeviation="7" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* ──────── Floor shadow ──────── */}
              <ellipse cx="240" cy="392" rx="180" ry="10" fill="rgba(99,102,241,0.14)" />

              {/* ──────── Chair ──────── */}
              {/* back rest */}
              <rect x="168" y="235" width="66" height="85" rx="10" fill="#140e38" stroke="#6366f1" strokeWidth="1.4" />
              <rect x="175" y="242" width="52" height="71" rx="7" fill="#0c0924" />
              {/* lumbar accent */}
              <rect x="178" y="282" width="46" height="6" rx="3" fill="rgba(99,102,241,0.25)" />
              {/* spindle */}
              <rect x="197" y="320" width="10" height="36" rx="4" fill="#1e1a4a" />
              {/* base star */}
              <ellipse cx="202" cy="358" rx="32" ry="7" fill="#140e38" stroke="rgba(99,102,241,0.4)" strokeWidth="1" />
              <line x1="202" y1="358" x2="172" y2="372" stroke="#1a1640" strokeWidth="4" strokeLinecap="round" />
              <line x1="202" y1="358" x2="232" y2="372" stroke="#1a1640" strokeWidth="4" strokeLinecap="round" />
              <line x1="202" y1="358" x2="192" y2="375" stroke="#1a1640" strokeWidth="4" strokeLinecap="round" />
              <line x1="202" y1="358" x2="212" y2="375" stroke="#1a1640" strokeWidth="4" strokeLinecap="round" />

              {/* ──────── Desk surface ──────── */}
              <rect x="55" y="298" width="370" height="16" rx="5" fill="url(#deskGrad)" stroke="rgba(99,102,241,0.45)" strokeWidth="1.4" />
              {/* top edge glow strip */}
              <rect x="55" y="298" width="370" height="3" rx="1.5" fill="rgba(99,102,241,0.55)" />
              {/* legs */}
              <rect x="72" y="314" width="12" height="76" rx="4" fill="#0c0924" />
              <rect x="396" y="314" width="12" height="76" rx="4" fill="#0c0924" />

              {/* ──────── Laptop base (keyboard deck) ──────── */}
              <rect x="100" y="278" width="226" height="22" rx="6"
                fill="#0f0a2e" stroke="rgba(99,102,241,0.5)" strokeWidth="1.2" />
              {/* trackpad */}
              <rect x="188" y="283" width="52" height="12" rx="3" fill="rgba(99,102,241,0.12)" stroke="rgba(99,102,241,0.25)" strokeWidth="0.8" />
              {/* key hints */}
              {Array.from({ length: 18 }, (_, k) => (
                <rect key={k} x={108 + k * 11} y="281" width="8" height="4" rx="1.5" fill="rgba(99,102,241,0.18)" />
              ))}

              {/* ──────── Laptop lid / screen ──────── */}
              {/* lid body */}
              <rect x="98" y="148" width="230" height="132" rx="10" fill="url(#laptopLid)" stroke="rgba(99,102,241,0.55)" strokeWidth="1.4" />
              {/* display bezel */}
              <rect x="104" y="154" width="218" height="120" rx="7" fill="url(#screenGrad)" />
              {/* screen glow fill */}
              <rect x="104" y="154" width="218" height="120" rx="7" fill="url(#screenGlow)" opacity="0.38" />

              {/* ── Code on screen ── */}
              <text x="114" y="172" fontSize="8" fontFamily="'Fira Code',monospace" fill="#c084fc" opacity="0.95">const dev = {"{"}</text>
              <text x="122" y="184" fontSize="8" fontFamily="'Fira Code',monospace" fill="#61DAFB" opacity="0.92">  name: 'Subbiah',</text>
              <text x="122" y="196" fontSize="8" fontFamily="'Fira Code',monospace" fill="#F7DF1E" opacity="0.88">  stack: ['React', 'Node'],</text>
              <text x="122" y="208" fontSize="8" fontFamily="'Fira Code',monospace" fill="#47A248" opacity="0.9">  cloud: 'Azure',</text>
              <text x="122" y="220" fontSize="8" fontFamily="'Fira Code',monospace" fill="#818cf8" opacity="0.88">  passion: true,</text>
              <text x="114" y="232" fontSize="8" fontFamily="'Fira Code',monospace" fill="#c084fc" opacity="0.95">{"}"}</text>
              <text x="114" y="246" fontSize="8" fontFamily="'Fira Code',monospace" fill="#818cf8" opacity="0.85">dev.build(); <tspan fill="#47A248">✓</tspan></text>
              {/* blinking cursor */}
              <rect x="114" y="252" width="5" height="8" rx="1" fill="#c084fc">
                <animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite" />
              </rect>

              {/* screen ambient bloom */}
              <ellipse cx="213" cy="214" rx="100" ry="62" fill="rgba(99,102,241,0.06)" filter="url(#softBloom)" />

              {/* ──────── External keyboard ──────── */}
              <rect x="55" y="300" width="38" height="0" /> {/* spacer */}
              <rect x="350" y="286" width="68" height="14" rx="3" fill="#0f0a2e" stroke="rgba(99,102,241,0.28)" strokeWidth="0.8" />
              {Array.from({ length: 8 }, (_, k) => (
                <rect key={k} x={353 + k * 8} y="289" width="5.5" height="3.5" rx="1" fill="rgba(99,102,241,0.2)" />
              ))}
              {Array.from({ length: 7 }, (_, k) => (
                <rect key={k} x={356 + k * 8} y="294" width="5.5" height="3.5" rx="1" fill="rgba(99,102,241,0.15)" />
              ))}

              {/* ──────── Mouse ──────── */}
              <rect x="432" y="286" width="16" height="22" rx="8" fill="#0f0a2e" stroke="rgba(99,102,241,0.45)" strokeWidth="1" />
              <line x1="440" y1="286" x2="440" y2="297" stroke="rgba(99,102,241,0.3)" strokeWidth="1" />

              {/* ──────── Coffee mug ──────── */}
              <rect x="56" y="281" width="18" height="19" rx="4" fill="#1a1040" stroke="rgba(99,102,241,0.4)" strokeWidth="1" />
              <path d="M74 285 Q82 285 82 291 Q82 297 74 297" stroke="#6366f1" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <path d="M61 279 Q63 274 61 269" stroke="rgba(99,102,241,0.45)" strokeWidth="1" fill="none" strokeLinecap="round">
                <animate attributeName="opacity" values="0.5;0;0.5" dur="2.2s" repeatCount="indefinite" />
              </path>
              <path d="M66 277 Q68 271 66 265" stroke="rgba(192,132,252,0.45)" strokeWidth="1" fill="none" strokeLinecap="round">
                <animate attributeName="opacity" values="0.5;0;0.5" dur="2.2s" begin="0.8s" repeatCount="indefinite" />
              </path>

              {/* ──────── Developer character ──────── */}
              {/* body / torso */}
              <rect x="158" y="242" width="54" height="52" rx="12" fill="#140e38" stroke="rgba(99,102,241,0.55)" strokeWidth="1.4" />
              {/* hoodie pocket */}
              <rect x="177" y="270" width="18" height="14" rx="4" fill="rgba(99,102,241,0.22)" />
              {/* hoodie stripe */}
              <rect x="183" y="244" width="6" height="22" rx="2" fill="rgba(192,132,252,0.25)" />

              {/* head */}
              <ellipse cx="185" cy="228" rx="21" ry="22" fill="#f4c08a" />
              {/* hair */}
              <path d="M164 218 Q174 200 185 202 Q196 200 206 218 Q202 206 185 204 Q168 206 164 218Z" fill="#1a0a00" />
              {/* side burn */}
              <rect x="164" y="218" width="5" height="12" rx="2" fill="#1a0a00" />
              <rect x="201" y="218" width="5" height="12" rx="2" fill="#1a0a00" />

              {/* headphones arc */}
              <path d="M164 223 Q162 210 185 207 Q208 210 206 223" stroke="#6366f1" strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* ear cups */}
              <rect x="160" y="221" width="9" height="11" rx="4.5" fill="#6366f1" />
              <rect x="201" y="221" width="9" height="11" rx="4.5" fill="#6366f1" />
              {/* mic arm */}
              <path d="M169 230 Q163 236 165 242" stroke="#4338ca" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <circle cx="165" cy="243" r="2" fill="#818cf8" />

              {/* eyes */}
              <ellipse cx="178" cy="229" rx="2.8" ry="3.2" fill="#1a0a00" />
              <ellipse cx="192" cy="229" rx="2.8" ry="3.2" fill="#1a0a00" />
              <circle cx="179.2" cy="227.5" r="1" fill="white" />
              <circle cx="193.2" cy="227.5" r="1" fill="white" />
              {/* focused gaze — slight tilt */}
              <path d="M175 224 Q178 222 181 224" stroke="#1a0a00" strokeWidth="1.2" fill="none" />
              <path d="M189 224 Q192 222 195 224" stroke="#1a0a00" strokeWidth="1.2" fill="none" />
              {/* smile */}
              <path d="M179 237 Q185 242 191 237" stroke="#c0825a" strokeWidth="1.5" fill="none" strokeLinecap="round" />

              {/* left arm — typing, animated */}
              <path d="M158 258 Q138 268 118 290" stroke="#f4c08a" strokeWidth="8" strokeLinecap="round" fill="none">
                <animateTransform attributeName="transform" type="rotate"
                  values="0 158 258;-4 158 258;0 158 258" dur="0.42s" repeatCount="indefinite" />
              </path>
              {/* right arm — typing, offset phase */}
              <path d="M212 258 Q228 268 240 285" stroke="#f4c08a" strokeWidth="8" strokeLinecap="round" fill="none">
                <animateTransform attributeName="transform" type="rotate"
                  values="0 212 258;4 212 258;0 212 258" dur="0.42s" begin="0.21s" repeatCount="indefinite" />
              </path>

              {/* ──────── Desk lamp ──────── */}
              <rect x="430" y="262" width="5" height="38" rx="2.5" fill="#140e38" />
              <path d="M435 266 Q452 255 462 244" stroke="#140e38" strokeWidth="5" strokeLinecap="round" fill="none" />
              <ellipse cx="465" cy="241" rx="10" ry="6" fill="#140e38" />
              <ellipse cx="450" cy="258" rx="38" ry="20" fill="rgba(99,102,241,0.06)" filter="url(#softBloom)" />

              {/* ──────── Connection beam: bookshelf → laptop ──────── */}
              <line x1="55" y1="270" x2="98" y2="265"
                stroke="url(#screenGlow)" strokeWidth="1.2"
                strokeDasharray="5 5" opacity="0.35">
                <animate attributeName="strokeDashoffset" values="0;-20" dur="1.2s" repeatCount="indefinite" />
              </line>

            </svg>

            {/* CSS screen glow overlay */}
            <div className="ws-screen-glow" />
          </div>
        </motion.div>

        </div>{/* /skills-columns */}
      </motion.div>
    </section>
  );
};

export default Skills;