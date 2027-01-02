import { useState, useEffect, useRef } from "react";
import PortfolioChat from "./PortfolioChat";
import { useDraggableGroup, useDraggableSingle } from "./useDraggable";
import { ProjectWindowShell } from "./ProjectShapes";

const PROJECT_ROW_PATTERN = [2, 3, 2];

function chunkRows(items, pattern) {
  const rows = [];
  let cursor = 0;
  for (const size of pattern) {
    if (cursor >= items.length) break;
    rows.push(items.slice(cursor, cursor + size));
    cursor += size;
  }
  while (cursor < items.length) {
    rows.push(items.slice(cursor, cursor + 3));
    cursor += 3;
  }
  return rows;
}

function DragGrip() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
      style={{ opacity: 0.65, flexShrink: 0 }}
    >
      <circle cx="3" cy="2.5" r="1.1" />
      <circle cx="9" cy="2.5" r="1.1" />
      <circle cx="3" cy="6" r="1.1" />
      <circle cx="9" cy="6" r="1.1" />
      <circle cx="3" cy="9.5" r="1.1" />
      <circle cx="9" cy="9.5" r="1.1" />
    </svg>
  );
}

// ─── MAYUR'S COMPLETE PORTFOLIO DATA ───
const DATA = {
  name: "Mayur Ravindra Badgujar",
  title: "Data Science",
  tagline: "I build scalable web applications",
  profileImage: "/profileImage.jpeg",

  about: `I am a motivated Artificial Intelligence and Data Science student with a strong passion for technology, problem-solving, and innovation. I have developed solid programming skills in Python and data analysis tools such as NumPy and Pandas, enabling me to work effectively with data-driven applications and AI-related projects.

In addition to my AI and data science background, I am proficient in web development, with experience building responsive and user-friendly web applications using HTML, CSS, Node.js, Express.js, and MySQL. I also possess a strong foundation in Data Structures and Algorithms, demonstrated by solving over 1,500 coding problems on competitive programming platforms.`,

  links: {
    github: "https://github.com/mayurbadgujar8446",
    linkedin: "https://www.linkedin.com/in/mayurrbadgujar",
    codechef: "https://www.codechef.com/users/mayur_badgujar",
    email: "mayurbadgujar8446@gmail.com",
    resume: "/MasterResume.pdf",
  },

  skills: [
    { name: "Python" },
    { name: "Java" },
    { name: "C" },
    { name: "JavaScript" },
    { name: "Data Science" },
    { name: "NumPy & Pandas" },
    { name: "Machine Learning" },
    { name: "Web Development" },
    { name: "MySQL" },
    { name: "DBMS" },
    { name: "Data Structures & Algorithms" },
    { name: "Operating Systems Basic" },
    { name: "Computer Networks Basic" },
    { name: "Git & GitHub" },
  ],

  projects: [
    {
      title: "NeuroScan AI — Brain Tumor Detection",
      shape: "brain",
      description: "A Flask web application classifying brain MRI scans into 4 categories (Glioma, Meningioma, No Tumor, and Pituitary) with VGG16 deep learning inference, Grad-CAM activation heatmaps, confidence calibration, and downloadable clinical PDF reports.",
      tags: ["Python", "Flask", "VGG16", "Grad-CAM", "NumPy", "ReportLab"],
      github: "https://github.com/mayurbadgujar8446/Brain-Tumor-Detection",
      video: "/videos/NeuroScan-AI.mp4",
    },
    {
      title: "Blox Fruit Trade",
      shape: "tiger-fruit",
      description: "A Next.js and TypeScript web platform for Blox Fruits item values, WFL trade calculations, live Normal and Mirage stock tracking, community trade listings with Better Auth and PostgreSQL, and an admin console.",
      tags: ["Next.js", "TypeScript", "React", "PostgreSQL", "Better Auth", "Tailwind CSS"],
      github: "https://github.com/mayurbadgujar8446/blox-fruit_trade",
      video: "/videos/bloxfruit-trade.mp4",
    },
    {
      title: "Clear Air Window",
      shape: "cloud",
      description: "A web app that helps cricket players in India find cleaner nearby grounds using live OpenAQ v3 PM2.5/PM10 readings, Open-Meteo weather and visibility, CAMS regional air quality, and 7-day historical practice windows on an interactive map.",
      tags: ["Python", "React", "Leaflet", "OpenAQ", "AWS", "Vercel"],
      github: "https://github.com/mayurbadgujar8446/clear-air-window",
      video: "/videos/clear-air-window.mp4",
    },
    {
      title: "Smart Canteen Management System",
      shape: "counter",
      description: "A web-based canteen management platform with OTP-based authentication, digital wallet functionality, order management, reward points, email bill generation, and an admin dashboard.",
      tags: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/mayurbadgujar8446/SmartCanteenManagementSystem",
      video: "/videos/recess-bites.mp4",
    },
    {
      title: "Multilingual Bot Assistant",
      shape: "earth",
      description: "An AI-powered multilingual chatbot using NLP and semantic search to provide intelligent responses across multiple languages through an interactive chat interface.",
      tags: ["Python", "Flask", "PyTorch", "NLP", "Sentence Transformers"],
      github: "https://github.com/mayurbadgujar8446/Multilingual-Bot-Assistant",
      video: "/videos/multilingual-bot-assistant.mp4",
    },
    {
      title: "Task Management System",
      shape: "list",
      description: "A web-based task management application enabling users to create, organize, update, and monitor tasks efficiently through a responsive interface.",
      tags: ["Python", "Flask", "SQLite", "Bootstrap", "JavaScript"],
      github: "https://github.com/mayurbadgujar8446/Task-Magament-System",
      video: "/videos/task-management-system.mp4",
    },
    {
      title: "Smart Task Scheduler",
      shape: "list",
      description: "An intelligent scheduling application using Greedy and Dynamic Programming algorithms to optimize task selection, maximize productivity, and manage work schedules.",
      tags: ["Python", "Flask", "Algorithms", "JavaScript"],
      github: "https://github.com/mayurbadgujar8446/TaskScheduler",
      video: "/videos/task-scheduler.mp4",
    },
  ],

  experience: [
    {
      role: "AI & Data Science Student",
      company: "Bachelor's Degree Program",
      period: "2024 – Present",
      desc: "Pursuing a degree in Artificial Intelligence & Data Science with focus on machine learning, data analysis, and web development.",
    },
    {
      role: "Web Developer",
      company: "Personal Projects",
      period: "2025 – Present",
      desc: "Built 7+ production-ready applications combining AI, web development, and database management with Python, Flask, Next.js, and SQL databases.",
    },
    {
      role: "Competitive Programmer",
      company: "CodeChef",
      period: "2026 – Present",
      desc: "Solved 1500+ coding challenges across Data Structures, Algorithms, and problem-solving paradigms.",
    },
  ],

  stats: [
    { num: "7+", label: "Projects built" },
    { num: "1500+", label: "Problems solved" },
    { num: "3rd year", label: "AI & Data Science student" },
  ],

  contactHeading: "Let's connect",
  contactText: `I am always open to discussing new opportunities, innovative projects, and collaborations in Artificial Intelligence, Data Science, and Web Development. Whether you have a project idea, a job opportunity, or simply want to connect, feel free to reach out. I'll do my best to respond as soon as possible.`,
};

// ── Theme tokens ──
const fontSans = "'IBM Plex Sans', 'Segoe UI', sans-serif";
const fontMono = "'IBM Plex Mono', monospace";

const themes = {
  dark: {
    bg: "#0f1419",
    surface: "#151b22",
    surfaceTint: "rgba(21,27,34,0.65)",
    card: "#1a222b",
    border: "rgba(255,255,255,0.10)",
    accent: "#2dd4bf",
    accentAlt: "#5eead4",
    particleRgb: "45,212,191",
    isDark: true,
    onAccent: "#0f1419",
    text: "#e6edf3",
    muted: "#8b98a5",
    fontSans,
    fontMono,
  },
  light: {
    bg: "#f6f0e4",
    surface: "#ebe2d2",
    surfaceTint: "rgba(232,222,204,0.52)",
    card: "#fdfaf3",
    border: "rgba(104,82,54,0.18)",
    accent: "#0d6b61",
    accentAlt: "#b68846",
    particleRgb: "148,112,56",
    isDark: false,
    onAccent: "#fbf7ef",
    text: "#1f1913",
    muted: "#65594b",
    fontSans,
    fontMono,
  },
};

// Pushes the active theme into CSS variables so the injected stylesheet follows it
const applyTheme = (t) => {
  const root = document.documentElement;
  root.style.setProperty("--bg", t.bg);
  root.style.setProperty("--surface", t.surface);
  root.style.setProperty("--card", t.card);
  root.style.setProperty("--border", t.border);
  root.style.setProperty("--accent", t.accent);
  root.style.setProperty("--accent-alt", t.accentAlt);
  root.style.setProperty("--on-accent", t.onAccent);
  root.style.setProperty("--text", t.text);
  root.style.setProperty("--muted", t.muted);
  root.style.setProperty(
    "--pf-shadow-window",
    t.isDark ? "rgba(0, 0, 0, 0.14)" : "rgba(72, 52, 28, 0.11)"
  );
  root.style.setProperty(
    "--pf-shadow-hover",
    t.isDark ? "rgba(0, 0, 0, 0.22)" : "rgba(72, 52, 28, 0.16)"
  );
  root.style.setProperty(
    "--pf-shadow-drag",
    t.isDark ? "rgba(0, 0, 0, 0.36)" : "rgba(72, 52, 28, 0.24)"
  );
};

// ── Stylesheet injection (runs once) ──
const injectKeyframes = () => {
  if (document.getElementById("pf-keyframes")) return;
  const style = document.createElement("style");
  style.id = "pf-keyframes";
  style.textContent = `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; overflow-x: clip; }
    body { background: var(--bg); color: var(--text); font-family: ${fontSans}; overflow-x: clip; }

    @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
    @keyframes blink  { 0%,100% { opacity:1; } 50% { opacity:0; } }
    @keyframes spin   { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }

    .fade-up { animation: fadeUp 0.6s ease both; }
    .type-cursor { animation: blink 1s step-end infinite; }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    a:focus-visible, button:focus-visible, .input-field:focus-visible, #pf-chat-input:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .nav-link { color: var(--muted); text-decoration:none; font-size:14px; transition:color 0.2s; }
    .nav-link:hover { color: var(--text); }
    .nav-mobile-toggle { display: none; }
    .mobile-nav-menu { display: none; }

    .btn-primary {
      background: var(--accent);
      color: var(--on-accent);
      border: 1.5px solid var(--accent);
      border-radius: 6px;
      padding: 12px 28px;
      font-size: 15px;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
    }
    .btn-primary:disabled { cursor: not-allowed; }

    .btn-outline {
      background: transparent;
      color: var(--accent);
      border: 1.5px solid var(--accent);
      border-radius: 6px;
      padding: 11px 26px;
      font-size: 15px;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
    }

    .card { transition: border-color 0.2s; }
    .card:hover { border-color: var(--accent) !important; }

    .pf-window-frame {
      background: var(--border);
      padding: 1.5px;
      clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px));
      filter: drop-shadow(0 8px 18px var(--pf-shadow-window, rgba(0, 0, 0, 0.12)));
      transition: background 0.25s ease, filter 0.25s ease;
    }
    .pf-window-frame:hover {
      background: var(--accent);
      filter: drop-shadow(0 12px 24px var(--pf-shadow-hover, rgba(0, 0, 0, 0.18)));
    }
    .pf-window-frame.pf-is-moved {
      filter: drop-shadow(0 14px 28px var(--pf-shadow-hover, rgba(0, 0, 0, 0.24)));
    }
    .pf-window-frame.pf-is-dragging {
      background: var(--accent);
      filter: drop-shadow(0 20px 36px var(--pf-shadow-drag, rgba(0, 0, 0, 0.34)));
    }
    .pf-window-body {
      background: var(--card);
      clip-path: polygon(0 0, calc(100% - 17px) 0, 100% 17px, 100% 100%, 17px 100%, 0 calc(100% - 17px));
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    .pf-window-bar {
      background: linear-gradient(90deg, var(--surface) 0%, var(--card) 100%);
      border-bottom: 1px solid var(--border);
      padding: 11px 20px 11px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-family: ${fontMono};
      font-size: 11px;
      letter-spacing: 0.04em;
      color: var(--muted);
    }
    .pf-drag-handle {
      cursor: grab;
      touch-action: none;
      user-select: none;
    }
    .pf-drag-handle.pf-is-dragging {
      cursor: grabbing;
    }

    .pf-skill-frame {
      background: var(--border);
      padding: 1.5px;
      clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
      filter: drop-shadow(0 6px 14px var(--pf-shadow-window, rgba(0, 0, 0, 0.1)));
      transition: background 0.2s ease, filter 0.2s ease;
    }
    .pf-skill-frame:hover {
      background: var(--accent);
      filter: drop-shadow(0 10px 20px var(--pf-shadow-hover, rgba(0, 0, 0, 0.16)));
    }
    .pf-skill-frame.pf-is-dragging {
      background: var(--accent);
      filter: drop-shadow(0 16px 28px var(--pf-shadow-drag, rgba(0, 0, 0, 0.28)));
    }
    .pf-skill-body {
      background: var(--card);
      clip-path: polygon(0 0, calc(100% - 11px) 0, 100% 11px, 100% 100%, 11px 100%, 0 calc(100% - 11px));
      padding: 18px 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      height: 100%;
    }

    .pf-skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(235px, 100%), 1fr));
      gap: 24px;
    }
    .pf-skill-grip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      touch-action: none;
      padding: 6px;
      margin: -6px;
    }
    @media (hover: none), (pointer: coarse) {
      .pf-skill-frame.pf-drag-handle {
        touch-action: pan-y;
        cursor: default;
      }
      .pf-skill-grip {
        cursor: grab;
      }
    }
    .pf-project-diamond {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 30px;
    }
    .pf-project-row {
      display: flex;
      justify-content: center;
      gap: 28px;
      width: 100%;
      flex-wrap: wrap;
    }
    .pf-project-slot {
      width: clamp(310px, 29vw, 396px);
      max-width: 100%;
      height: 500px;
      min-height: 500px;
      display: flex;
    }
    .pf-3d-wrap {
      perspective: 1000px;
      filter: drop-shadow(0 12px 22px var(--pf-shadow-window, rgba(0, 0, 0, 0.18)));
      transition: filter 0.25s ease;
    }
    .pf-3d-wrap.pf-is-moved {
      filter: drop-shadow(0 18px 30px var(--pf-shadow-hover, rgba(0, 0, 0, 0.28)));
    }
    .pf-3d-wrap.pf-is-dragging {
      filter: drop-shadow(0 26px 42px var(--pf-shadow-drag, rgba(0, 0, 0, 0.38)));
    }
    .pf-3d-surface {
      position: relative;
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .pf-3d-wrap:hover .pf-3d-surface {
      transform: rotateX(3deg) rotateY(-2.5deg) translateY(-5px);
    }
    .pf-3d-wrap.pf-is-dragging .pf-3d-surface {
      transform: rotateX(4deg) scale(1.02);
    }
    .pf-3d-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      overflow: visible;
    }
    .pf-3d-front-stroke {
      transition: stroke 0.25s ease;
    }
    .pf-3d-wrap:hover .pf-3d-front-stroke {
      stroke: var(--accent);
    }
    .pf-3d-content {
      position: relative;
      z-index: 1;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 78px 54px 72px 48px;
    }
    .pf-3d-content .tag {
      padding: 2px 7px;
      font-size: 10.5px;
    }
    .pf-3d-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 5px 10px;
      margin: 0 6px 10px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 7px;
      font-family: ${fontMono};
      font-size: 10px;
      letter-spacing: 0.04em;
      color: var(--muted);
    }
    .pf-3d-content[data-inset] .pf-3d-bar {
      padding: 4px 8px;
      margin: 0 0 6px;
      font-size: 9.5px;
      white-space: nowrap;
    }
    .pf-3d-content[data-inset] .pf-3d-title {
      font-size: 14.2px !important;
      line-height: 1.22 !important;
      margin-bottom: 4px !important;
      letter-spacing: -0.01em;
    }
    .pf-3d-content[data-inset] .pf-3d-desc {
      font-size: 11.2px !important;
      line-height: 1.36 !important;
      margin-bottom: 6px !important;
    }
    .pf-3d-content[data-inset] .pf-3d-tags {
      gap: 4px !important;
      margin-bottom: 6px !important;
    }
    .pf-3d-content[data-inset] .tag {
      padding: 1.5px 6px;
      font-size: 9.5px;
    }
    .pf-3d-content[data-inset] .pf-3d-footer {
      padding-top: 5px !important;
      font-size: 11.5px !important;
    }
    .pf-3d-content[data-inset] .pf-3d-footer :is(a, button, span) {
      font-size: 11.5px !important;
    }
    @media (max-width: 1080px) {
      .pf-project-row { gap: 24px; }
      .pf-project-slot { width: calc(50% - 12px); min-width: 320px; height: 500px; min-height: 500px; }
    }
    @media (max-width: 900px) {
      #about > div { grid-template-columns: 1fr !important; gap: 40px !important; }
    }
    .pf-reset-btn {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 6px;
      color: var(--accent);
      font-family: ${fontMono};
      font-size: 11px;
      letter-spacing: 0.05em;
      padding: 6px 12px;
      cursor: pointer;
      transition: border-color 0.2s ease, background 0.2s ease;
    }
    .pf-reset-btn:hover {
      border-color: var(--accent);
    }

    .tag {
      color: var(--muted);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px 2px 8px 2px;
      padding: 3px 10px;
      font-size: 12px;
      font-family: ${fontMono};
    }

    .input-field {
      background: var(--bg);
      border: 1.5px solid var(--border);
      border-radius: 6px;
      color: var(--text);
      padding: 12px 16px;
      font-size: 15px;
      font-family: ${fontSans};
      width: 100%;
    }
    .input-field:focus { border-color: var(--accent); }

    ::-webkit-scrollbar { width:6px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--accent); border-radius:3px; }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      .fade-up, .type-cursor, .pf-window-frame, .pf-skill-frame, .pf-3d-surface { animation: none; transition: none; }
      .pf-3d-wrap:hover .pf-3d-surface, .pf-3d-wrap.pf-is-dragging .pf-3d-surface { transform: none; }
    }

    /* ──── MOBILE ──── */
    @media (max-width: 768px) {
      nav { padding: 0 4vw !important; }
      .nav-desktop { gap: 10px !important; }
      .nav-desktop .nav-link { display: none; }
      .nav-mobile-toggle { display: inline-flex; align-items: center; justify-content: center; }
      .mobile-nav-menu { display: flex; }

      h1 { font-size: clamp(30px, 8.5vw, 48px) !important; line-height: 1.15 !important; }

      section { padding: 64px 5vw !important; }
      #hero { padding: 88px 5vw 48px !important; }

      #about > div { grid-template-columns: 1fr !important; gap: 40px !important; }
      .pf-skills-grid { grid-template-columns: 1fr !important; gap: 18px !important; }
      .pf-project-diamond, .pf-project-row { gap: 22px !important; }
      .pf-project-slot { width: min(396px, 100%) !important; min-width: 0 !important; height: 495px !important; min-height: 495px !important; }
      .pf-3d-content:not([data-inset]) { padding: 72px 46px 68px 42px !important; }
      .pf-exp-row { gap: 16px !important; }

      .card { padding: 20px !important; }
      .pf-window-inner { padding: 18px 16px !important; }

      .input-field { padding: 10px 12px; font-size: 14px; }
      form { padding: 24px 20px !important; }
      .pf-chat-form { padding: 10px 12px !important; }

      .pf-chat-toggle {
        bottom: 16px !important;
        right: 16px !important;
      }
      .pf-chat-panel {
        bottom: 80px !important;
        right: 16px !important;
      }
      button[aria-label="Scroll to top"] {
        bottom: 21px !important;
        right: 82px !important;
      }
    }

    @media (max-width: 480px) {
      nav { height: 56px !important; }
      section { padding: 48px 5vw !important; }
      #hero { padding: 76px 5vw 40px !important; }
      .pf-window-bar { padding: 10px 14px !important; flex-wrap: wrap; }
      .pf-3d-content:not([data-inset]) { padding: 68px 40px 64px 36px !important; }
      .pf-3d-content[data-inset] .pf-3d-bar { font-size: 9px !important; padding: 3px 7px !important; gap: 6px !important; }
      .pf-3d-content[data-inset] .pf-3d-title { font-size: 14px !important; }
      .pf-3d-content[data-inset] .pf-3d-desc { font-size: 10.8px !important; line-height: 1.35 !important; }
      .pf-exp-row { gap: 12px !important; }
      .btn-primary, .btn-outline { padding: 9px 18px; font-size: 14px; }
      .tag { padding: 2px 8px; font-size: 11px; }
    }
  `;
  document.head.appendChild(style);
};

// ── Hooks ──
const ROTATING_WORDS = [
  "Software Developer",
  "AI Enthusiast",
  "Data Science Learner",
  "Problem Solver",
];

function useTypewriter(words, speed = 120, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const word = words[idx % words.length];

    let delay = deleting ? speed / 2 : speed;
    if (!deleting && display === word) {
      delay = pause;
    } else if (deleting && display === "") {
      delay = speed;
    }

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (display === word) {
          setDeleting(true);
        } else {
          setDisplay(word.slice(0, display.length + 1));
        }
      } else {
        if (display === "") {
          setDeleting(false);
          setIdx(i => i + 1);
        } else {
          setDisplay(word.slice(0, display.length - 1));
        }
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [display, deleting, idx, words, speed, pause]);

  return display;
}

// ── Full-page Animated Neural Particles Canvas ──
function NeuralBackground({ currentToken }) {
  const canvasRef = useRef(null);
  const tokenRef = useRef(currentToken);
  const redrawStaticRef = useRef(null);

  useEffect(() => {
    tokenRef.current = currentToken;
    if (redrawStaticRef.current) {
      redrawStaticRef.current();
    }
  }, [currentToken]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: null, y: null };
    const linkDist = 160;

    const createParticles = (w, h) => {
      const count = Math.min(70, Math.max(26, Math.floor((w * h) / 24000)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2.2 + 2.0,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);
      const token = tokenRef.current;
      const rgb = token.particleRgb;
      const nodeAlpha = token.isDark ? 0.55 : 0.48;
      const haloAlpha = token.isDark ? 0.14 : 0.12;
      const lineAlpha = token.isDark ? 0.24 : 0.22;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
          p.x = Math.max(0, Math.min(width, p.x));
          p.y = Math.max(0, Math.min(height, p.y));
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${haloAlpha})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${nodeAlpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * lineAlpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }

        if (pointer.x !== null && pointer.y !== null) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < linkDist + 30) {
            const alpha = (1 - pDist / (linkDist + 30)) * (lineAlpha * 1.5);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.35;
            ctx.stroke();
          }
        }
      }
    };

    const tick = () => {
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startOrStatic = () => {
      window.cancelAnimationFrame(rafId);
      if (motionQuery.matches) {
        drawFrame(false);
      } else {
        tick();
      }
    };

    redrawStaticRef.current = () => {
      if (motionQuery.matches) drawFrame(false);
    };

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const handleMouseLeave = () => {
      pointer.x = null;
      pointer.y = null;
    };
    const handleResize = () => {
      resize();
      if (motionQuery.matches) drawFrame(false);
    };

    resize();
    startOrStatic();

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("blur", handleMouseLeave);
    document.addEventListener("mouseleave", handleMouseLeave);
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener("change", startOrStatic);
    }

    return () => {
      redrawStaticRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("blur", handleMouseLeave);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener("change", startOrStatic);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

// ══════════════════════════════════════════════
//  SECTION COMPONENTS
// ══════════════════════════════════════════════

const sectionTitle = { fontSize:"clamp(28px,4vw,40px)", fontWeight:700, marginBottom:48 };

// ── Nav ──
function Nav({ theme, toggleTheme, currentToken }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <nav
      style={{
        position:"fixed", top:0, left:0, right:0, zIndex:100,
        background: scrolled || menuOpen ? currentToken.bg : "transparent",
        borderBottom: scrolled || menuOpen ? `1px solid ${currentToken.border}` : "1px solid transparent",
        transition: "background 0.2s, border-color 0.2s",
        padding:"0 5vw",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        height:64,
      }}
      aria-label="Main navigation"
    >
      <a
        href="#hero"
        onClick={() => setMenuOpen(false)}
        style={{ fontWeight:600, fontSize:18, color:currentToken.accent, fontFamily:currentToken.fontMono, textDecoration:"none" }}
        aria-label="Mayur's Portfolio - Home"
      >
        MRB
      </a>

      <div className="nav-desktop" style={{ display:"flex", gap:28, alignItems:"center" }}>
        {links.map(l => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="nav-link"
            aria-label={`Navigate to ${l} section`}
          >
            {l}
          </a>
        ))}

        <button
          onClick={toggleTheme}
          style={{
            background: "transparent",
            border: `1.5px solid ${currentToken.border}`,
            borderRadius: 6,
            padding: "7px 14px",
            cursor: "pointer",
            fontSize: 13,
            fontFamily: "inherit",
            color: currentToken.text,
          }}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? "Light" : "Dark"}
        </button>

        <a
          href={DATA.links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          style={{ padding: "7px 16px", fontSize: 13 }}
          aria-label="Download Resume (PDF)"
        >
          Resume
        </a>

        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          style={{
            background: "transparent",
            border: `1.5px solid ${currentToken.border}`,
            borderRadius: 6,
            padding: "6px 10px",
            cursor: "pointer",
            fontSize: 16,
            lineHeight: 1,
            color: currentToken.text,
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="mobile-nav-menu"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: currentToken.bg,
            borderBottom: `1px solid ${currentToken.border}`,
            padding: "16px 5vw 20px",
            flexDirection: "column",
            gap: 14,
            zIndex: 99,
          }}
        >
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                color: currentToken.text,
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 500,
                padding: "4px 0",
              }}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ── Hero ──
function Hero({ currentToken }) {
  const token = currentToken;
  const typed = useTypewriter(ROTATING_WORDS);

  return (
    <section
      id="hero"
      style={{
        minHeight:"100dvh", display:"flex", alignItems:"center", justifyContent:"center",
        padding:"88px 5vw 48px",
      }}
      aria-label="Hero section"
    >
      <div style={{ maxWidth:750, width:"100%", textAlign:"center" }}>
        <p className="fade-up" style={{ marginBottom:16, color:token.muted, fontSize:16 }}>
          Hi, I'm
        </p>

        <h1
          className="fade-up"
          style={{ fontSize:"clamp(38px, 8vw, 84px)", fontWeight:700, marginBottom:16, lineHeight:1.05 }}
          aria-label={DATA.name}
        >
          {DATA.name}
        </h1>

        <h2
          style={{ fontSize:"clamp(18px, 3vw, 24px)", fontWeight:400, color:token.accent, marginBottom:24, minHeight:36 }}
        >
          <span className="sr-only">{ROTATING_WORDS.join(", ")}</span>
          <span aria-hidden="true">
            {typed}
            <span className="type-cursor">|</span>
          </span>
        </h2>

        <p style={{ color:token.muted, fontSize:18, lineHeight:1.7, marginBottom:32 }}>
          {DATA.tagline}
        </p>

        <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
          <a href="#projects" className="btn-primary" aria-label="View My Work - Projects section">View my work</a>
          <a href="#contact" className="btn-outline" aria-label="Let's Talk - Contact section">Get in touch</a>
        </div>

        <div style={{ marginTop:48, display:"flex", gap:24, justifyContent:"center", flexWrap:"wrap" }}>
          {[
            { label:"GitHub",   href:DATA.links.github },
            { label:"LinkedIn", href:DATA.links.linkedin },
            { label:"CodeChef", href:DATA.links.codechef },
            { label:"Email",    href:`mailto:${DATA.links.email}` },
          ].map(s => {
            const isMail = s.href.startsWith("mailto:");
            return (
              <a
                key={s.label}
                href={s.href}
                target={isMail ? undefined : "_blank"}
                rel={isMail ? undefined : "noreferrer"}
                style={{ color:token.muted, fontSize:14, textDecoration:"underline", textUnderlineOffset:4 }}
                aria-label={`Visit ${s.label}`}
              >
                {s.label}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── About ──
function About({ currentToken }) {
  const token = currentToken;
  return (
    <section id="about" style={{ padding:"100px 5vw", maxWidth:1100, margin:"0 auto" }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center" }}>
        <div>
          <h2 style={{ ...sectionTitle, marginBottom:24 }}>About me</h2>
          <p style={{ color:token.muted, lineHeight:1.85, fontSize:16, marginBottom:20, whiteSpace:"pre-line" }}>
            {DATA.about}
          </p>
          <div style={{ display:"flex", gap:32, marginTop:32, flexWrap:"wrap" }}>
            {DATA.stats.map(s => (
              <div key={s.label}>
                <p style={{ fontSize:28, fontWeight:700, color:token.accent }}>{s.num}</p>
                <p style={{ fontSize:13, color:token.muted, maxWidth:140 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display:"flex", justifyContent:"center" }}>
          <div className="pf-window-frame pf-window-frame-static" style={{ width:"min(284px, 78vw)", aspectRatio:"1 / 1" }}>
            <div className="pf-window-body" style={{ overflow:"hidden" }}>
              <img
                src={DATA.profileImage}
                alt="Mayur Ravindra Badgujar"
                style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Skills ──
function Skills({ currentToken }) {
  const token = currentToken;
  const { handlePointerDown, getItemState, resetAll, hasMoved } = useDraggableGroup(20);

  return (
    <section id="skills" style={{ padding:"100px 5vw", background:token.surfaceTint }}>
      <div style={{ maxWidth:1140, margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:16, marginBottom:40 }}>
          <h2 style={{ ...sectionTitle, marginBottom:0 }}>Skills</h2>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ fontFamily:token.fontMono, fontSize:11, color:token.muted, letterSpacing:"0.06em" }}>
              DRAG TILES ANYWHERE
            </span>
            {hasMoved && (
              <button type="button" className="pf-reset-btn" onClick={resetAll}>
                Reset layout
              </button>
            )}
          </div>
        </div>
        <div className="pf-skills-grid">
          {DATA.skills.map((sk, idx) => {
            const drag = getItemState(sk.name);
            return (
              <div
                key={sk.name}
                onPointerDown={(e) => handlePointerDown(sk.name, e, { touchHandleSelector: "[data-drag-grip='true']" })}
                className={`pf-skill-frame pf-drag-handle${drag.isDragging ? " pf-is-dragging" : ""}`}
                style={drag.style}
                title="Drag to move anywhere"
              >
                <div className="pf-skill-body">
                  <div style={{ display:"flex", alignItems:"center", gap:12, minWidth:0 }}>
                    <span
                      style={{
                        width:3,
                        height:20,
                        borderRadius:2,
                        background:token.accent,
                        flexShrink:0,
                      }}
                      aria-hidden="true"
                    />
                    <span style={{ fontWeight:600, fontSize:15 }}>{sk.name}</span>
                  </div>
                  <div
                    data-drag-grip="true"
                    className="pf-skill-grip"
                    style={{ color:token.muted, flexShrink:0 }}
                  >
                    <span style={{
                      fontFamily:token.fontMono,
                      fontSize:11,
                    }}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <DragGrip />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Projects ──
function getEmbedVideoUrl(url) {
  if (!url) return null;
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  return null;
}

function Projects({ currentToken }) {
  const token = currentToken;
  const [activeVideo, setActiveVideo] = useState(null);
  const { handlePointerDown, getItemState, resetAll, hasMoved } = useDraggableGroup(20);
  const videoDrag = useDraggableSingle();
  const resetVideoOffset = videoDrag.resetOffset;

  useEffect(() => {
    resetVideoOffset();
    if (!activeVideo) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo, resetVideoOffset]);

  const projectRows = chunkRows(DATA.projects, PROJECT_ROW_PATTERN);

  return (
    <section id="projects" style={{ padding:"100px 5vw" }}>
      <div style={{ maxWidth:1320, margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:16, marginBottom:40 }}>
          <h2 style={{ ...sectionTitle, marginBottom:0 }}>Projects</h2>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ fontFamily:token.fontMono, fontSize:11, color:token.muted, letterSpacing:"0.06em" }}>
              DRAG WINDOWS ANYWHERE
            </span>
            {hasMoved && (
              <button type="button" className="pf-reset-btn" onClick={resetAll}>
                Reset layout
              </button>
            )}
          </div>
        </div>

        <div className="pf-project-diamond">
          {projectRows.map((row, rowIdx) => (
            <div key={`project-row-${rowIdx}`} className="pf-project-row">
              {row.map((p) => {
                const idx = DATA.projects.indexOf(p);
                const hasVideo = Boolean(p.video && p.video.trim());
                const drag = getItemState(p.title);
                return (
                  <div key={p.title} className="pf-project-slot" style={drag.style}>
                    <ProjectWindowShell
                      shapeKey={p.shape}
                      token={token}
                      isDragging={drag.isDragging}
                      isMoved={drag.isMoved}
                    >
                      <div
                        onPointerDown={(e) => handlePointerDown(p.title, e)}
                        className={`pf-3d-bar pf-drag-handle${drag.isDragging ? " pf-is-dragging" : ""}`}
                        title="Drag window anywhere"
                      >
                        <div style={{ display:"flex", alignItems:"center", gap:8, minWidth:0 }}>
                          <DragGrip />
                          <span
                            style={{
                              width:8,
                              height:8,
                              borderRadius:"50%",
                              background:token.accent,
                              display:"inline-block",
                              flexShrink:0,
                            }}
                            aria-hidden="true"
                          />
                          <span>PROJECT {idx + 1}</span>
                        </div>
                      </div>

                      <div style={{ display:"flex", flexDirection:"column", flex:1, minHeight:0 }}>
                        <h3 className="pf-3d-title" style={{ fontSize:15.5, lineHeight:1.24, fontWeight:700, marginBottom:6 }}>{p.title}</h3>
                        <p className="pf-3d-desc" style={{ color:token.isDark ? "#b8c4cf" : "#4a3f34", fontSize:12, lineHeight:1.45, marginBottom:9 }}>{p.description}</p>

                        <div className="pf-3d-tags" style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:9 }}>
                          {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                        </div>

                        <div className="pf-3d-footer" style={{ display:"flex", gap:16, marginTop:"auto", paddingTop:7, borderTop:`1px solid ${token.border}`, alignItems:"center", fontSize:12 }}>
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color:token.text, fontSize:14, fontWeight:500, textDecoration:"underline", textUnderlineOffset:4 }}
                          >
                            GitHub
                          </a>
                          {hasVideo ? (
                            <button
                              type="button"
                              onClick={() => setActiveVideo({ title: p.title, url: p.video })}
                              style={{
                                background:"transparent",
                                border:"none",
                                padding:0,
                                color:token.accent,
                                fontSize:14,
                                fontWeight:600,
                                fontFamily:"inherit",
                                cursor:"pointer",
                                textDecoration:"underline",
                                textUnderlineOffset:4,
                              }}
                            >
                              Watch video
                            </button>
                          ) : (
                            <span style={{ color:token.muted, fontSize:14 }}>
                              Video coming soon
                            </span>
                          )}
                        </div>
                      </div>
                    </ProjectWindowShell>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVideo.title} demo video`}
          onClick={() => setActiveVideo(null)}
          style={{
            position:"fixed",
            inset:0,
            background:"rgba(0,0,0,0.78)",
            zIndex:200,
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            padding:20,
          }}
        >
          <div
            className={`pf-window-frame${videoDrag.isDragging ? " pf-is-dragging" : ""}`}
            onClick={e => e.stopPropagation()}
            style={{
              width:"min(820px, 100%)",
              background:token.accent,
              transform:`translate3d(${videoDrag.offset.x}px, ${videoDrag.offset.y}px, 0)`,
              transition: videoDrag.isDragging ? "none" : "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <div className="pf-window-body">
              <div
                onPointerDown={videoDrag.handlePointerDown}
                className={`pf-window-bar pf-drag-handle${videoDrag.isDragging ? " pf-is-dragging" : ""}`}
                style={{ padding:"12px 22px 12px 18px" }}
                title="Drag window anywhere"
              >
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <DragGrip />
                  <span
                    style={{
                      width:8,
                      height:8,
                      borderRadius:"50%",
                      background:token.accent,
                      display:"inline-block",
                    }}
                    aria-hidden="true"
                  />
                  <h3 style={{ fontSize:14, fontWeight:700, color:token.text, fontFamily:token.fontSans }}>
                    {activeVideo.title} — Video Demo
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video modal"
                  style={{
                    background:"transparent",
                    border:"none",
                    color:token.muted,
                    fontSize:18,
                    cursor:"pointer",
                    padding:"2px 6px",
                  }}
                >
                  ✕
                </button>
              </div>
              <div style={{ padding:16 }}>
                {getEmbedVideoUrl(activeVideo.url) ? (
                  <iframe
                    src={getEmbedVideoUrl(activeVideo.url)}
                    title={`${activeVideo.title} video demo`}
                    style={{ width:"100%", aspectRatio:"16 / 9", border:"none", borderRadius:6 }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={activeVideo.url}
                    controls
                    autoPlay
                    playsInline
                    style={{ width:"100%", maxHeight:"70vh", borderRadius:6, background:"#000" }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ── Experience ──
function Experience({ currentToken }) {
  const token = currentToken;
  const { handlePointerDown, getItemState, resetAll, hasMoved } = useDraggableGroup(20);

  return (
    <section id="experience" style={{ padding:"100px 5vw", background:token.surfaceTint }}>
      <div style={{ maxWidth:800, margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:16, marginBottom:40 }}>
          <h2 style={{ ...sectionTitle, marginBottom:0 }}>Experience</h2>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ fontFamily:token.fontMono, fontSize:11, color:token.muted, letterSpacing:"0.06em" }}>
              DRAG WINDOWS ANYWHERE
            </span>
            {hasMoved && (
              <button type="button" className="pf-reset-btn" onClick={resetAll}>
                Reset layout
              </button>
            )}
          </div>
        </div>
        <div style={{ position:"relative" }}>
          <div style={{
            position:"absolute", left:6, top:0, bottom:0, width:2,
            background:token.border,
          }} />

          {DATA.experience.map(exp => {
            const drag = getItemState(exp.role);
            return (
              <div key={exp.role} className="pf-exp-row" style={{ display:"flex", gap:28, marginBottom:36, position:"relative", zIndex: drag.zIndex }}>
                <div style={{ paddingTop:22, flexShrink:0 }}>
                  <div style={{
                    width:14, height:14, borderRadius:"50%",
                    background:token.accent, border:`3px solid ${token.surface}`,
                  }} />
                </div>
                <div
                  className={`pf-window-frame${drag.isDragging ? " pf-is-dragging" : ""}${drag.isMoved ? " pf-is-moved" : ""}`}
                  style={{ ...drag.style, flex:1, minWidth:0 }}
                >
                  <div className="pf-window-body">
                    <div
                      onPointerDown={(e) => handlePointerDown(exp.role, e)}
                      className={`pf-window-bar pf-drag-handle${drag.isDragging ? " pf-is-dragging" : ""}`}
                      title="Drag window anywhere"
                    >
                      <span style={{ display:"inline-flex", alignItems:"center", gap:8, color:token.accent }}>
                        <DragGrip />
                        {exp.company}
                      </span>
                      <span>{exp.period}</span>
                    </div>
                    <div className="pf-window-inner" style={{ padding:"18px 24px 22px" }}>
                      <h3 style={{ fontWeight:700, fontSize:17, marginBottom:8 }}>{exp.role}</h3>
                      <p style={{ color:token.muted, fontSize:14, lineHeight:1.7 }}>{exp.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Contact ──
function Contact({ currentToken }) {
  const token = currentToken;
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [sent, setSent] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const sentTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (sentTimerRef.current) clearTimeout(sentTimerRef.current);
    };
  }, []);

  const validateForm = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = "Enter your name.";
    if (!form.email.trim()) {
      errors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Enter a valid email address, like name@example.com.";
    }
    if (!form.message.trim()) errors.message = "Enter a message.";
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setSubmitError("");
    setLoading(true);
    try {
      const response = await fetch("https://formspree.io/f/maqzzgge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      if (response.ok) {
        setSent(true);
        setForm({ name: "", email: "", message: "" });
        if (sentTimerRef.current) clearTimeout(sentTimerRef.current);
        sentTimerRef.current = setTimeout(() => setSent(false), 4000);
      } else {
        setSubmitError("Your message was not sent. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setSubmitError("Your message was not sent. Check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const contactDrag = useDraggableSingle();

  const errorBox = {
    border: "1px solid #ef4444",
    borderRadius: 6,
    padding: "8px 12px",
    marginTop: 6,
    color: "#ef4444",
    fontSize: 13,
    fontWeight: 500,
  };

  const contactStyle = {
    transform: `translate3d(${contactDrag.offset.x}px, ${contactDrag.offset.y}px, 0)`,
    position: "relative",
    zIndex: contactDrag.isDragging ? 30 : 10,
    transition: contactDrag.isDragging ? "none" : "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
  };

  return (
    <section
      id="contact"
      style={{ padding:"100px 5vw" }}
      aria-label="Contact section"
    >
      <div style={{ maxWidth:620, margin:"0 auto", textAlign:"center" }}>
        <h2 style={{ ...sectionTitle, marginBottom:20 }}>{DATA.contactHeading}</h2>
        <p style={{ color:token.muted, fontSize:16, lineHeight:1.8, marginBottom:48 }}>
          {DATA.contactText}
        </p>

        {sent ? (
          <div
            role="status"
            className="pf-window-frame"
            style={{ background: token.accent }}
          >
            <div className="pf-window-body" style={{ padding:32, color:token.accent, fontSize:18, fontWeight:600 }}>
              Message sent. I'll get back to you soon.
            </div>
          </div>
        ) : (
          <div
            className={`pf-window-frame${contactDrag.isDragging ? " pf-is-dragging" : ""}${contactDrag.isMoved ? " pf-is-moved" : ""}`}
            style={contactStyle}
          >
            <div className="pf-window-body">
              <div
                onPointerDown={contactDrag.handlePointerDown}
                className={`pf-window-bar pf-drag-handle${contactDrag.isDragging ? " pf-is-dragging" : ""}`}
                title="Drag window anywhere"
              >
                <span style={{ display:"inline-flex", alignItems:"center", gap:8 }}>
                  <DragGrip />
                  MESSAGE // DIRECT
                </span>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  {contactDrag.isMoved && (
                    <button
                      type="button"
                      className="pf-reset-btn"
                      style={{ padding:"2px 8px", fontSize:10 }}
                      onClick={contactDrag.resetOffset}
                    >
                      Reset
                    </button>
                  )}
                  <span style={{ color:token.accent }}>OPEN</span>
                </div>
              </div>
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
                style={{
                  background:token.card,
                  padding:"32px 34px 36px",
                  textAlign:"left",
                }}
              >
            {[
              { key:"name",  label:"Name",  type:"text",  placeholder:"Your name" },
              { key:"email", label:"Email", type:"email", placeholder:"you@example.com" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom:20 }}>
                <label
                  htmlFor={f.key}
                  style={{ display:"block", color:token.muted, fontSize:14, marginBottom:6 }}
                >
                  {f.label}
                </label>
                <input
                  id={f.key}
                  type={f.type}
                  placeholder={f.placeholder}
                  className="input-field"
                  value={form[f.key]}
                  onChange={e => {
                    setForm({ ...form, [f.key]: e.target.value });
                    if (formErrors[f.key]) setFormErrors({ ...formErrors, [f.key]: "" });
                    if (submitError) setSubmitError("");
                  }}
                  aria-invalid={!!formErrors[f.key]}
                  aria-describedby={formErrors[f.key] ? `${f.key}-error` : undefined}
                  style={{ borderColor: formErrors[f.key] ? "#ef4444" : undefined }}
                />
                {formErrors[f.key] && (
                  <div id={`${f.key}-error`} role="alert" style={errorBox}>
                    {formErrors[f.key]}
                  </div>
                )}
              </div>
            ))}

            <div style={{ marginBottom:28 }}>
              <label
                htmlFor="message"
                style={{ display:"block", color:token.muted, fontSize:14, marginBottom:6 }}
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell me about your project or opportunity"
                className="input-field"
                value={form.message}
                onChange={e => {
                  setForm({ ...form, message: e.target.value });
                  if (formErrors.message) setFormErrors({ ...formErrors, message: "" });
                  if (submitError) setSubmitError("");
                }}
                aria-invalid={!!formErrors.message}
                aria-describedby={formErrors.message ? "message-error" : undefined}
                style={{
                  resize:"vertical",
                  borderColor: formErrors.message ? "#ef4444" : undefined,
                }}
              />
              {formErrors.message && (
                <div id="message-error" role="alert" style={errorBox}>
                  {formErrors.message}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              aria-busy={loading}
              style={{ width:"100%", fontSize:16, opacity: loading ? 0.6 : 1 }}
            >
              {loading ? (
                <>
                  <span
                    style={{
                      display: "inline-block",
                      width: 16,
                      height: 16,
                      border: "2px solid rgba(128,128,128,0.4)",
                      borderTopColor: "currentColor",
                      borderRadius: "50%",
                      animation: "spin 0.6s linear infinite",
                      marginRight: 8,
                      verticalAlign: "middle",
                    }}
                    aria-hidden="true"
                  />
                  Sending
                </>
              ) : (
                "Send message"
              )}
            </button>

            {submitError && (
              <div role="alert" style={{ ...errorBox, marginTop: 14 }}>
                {submitError}
              </div>
            )}

            <p style={{ marginTop:14, color:token.muted, fontSize:13, textAlign:"center" }}>
              Your details are only used to reply to you.
            </p>
              </form>
            </div>
          </div>
        )}

        <p style={{ marginTop:32, color:token.muted, fontSize:14 }}>
          Or email me directly at{" "}
          <a
            href={`mailto:${DATA.links.email}`}
            style={{ color:token.accent, textDecoration:"underline", textUnderlineOffset:4 }}
          >
            {DATA.links.email}
          </a>
        </p>
      </div>
    </section>
  );
}

// ── Footer ──
function Footer({ currentToken }) {
  const token = currentToken;
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer style={{
      padding:"32px 5vw", borderTop:`1px solid ${token.border}`,
      textAlign:"center", color:token.muted, fontSize:13,
    }}>
      <p>Designed and built by <span style={{ color:token.accent }}>Mayur Ravindra Badgujar</span>, {new Date().getFullYear()}</p>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          style={{
            position: "fixed",
            bottom: 29,
            right: 90,
            background: token.accent,
            color: token.onAccent,
            border: "none",
            borderRadius: 6,
            width: 44,
            height: 44,
            cursor: "pointer",
            fontSize: 20,
            zIndex: 99,
          }}
          aria-label="Scroll to top"
          title="Back to top"
        >
          ↑
        </button>
      )}
    </footer>
  );
}

// ══════════════════════════════════════════════
//  ROOT APP
// ══════════════════════════════════════════════
export default function Portfolio() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
      return saved === "light" || saved === "dark" ? saved : "dark";
    } catch {
      return "dark";
    }
  });

  const currentToken = themes[theme];

  useEffect(() => {
    injectKeyframes();
  }, []);

  useEffect(() => {
    applyTheme(themes[theme]);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage errors when browser storage is restricted
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === "dark" ? "light" : "dark"));

  const pageBg = currentToken.isDark
    ? currentToken.bg
    : "radial-gradient(circle at 18% 12%, #fcf8ef 0%, #f6f0e4 52%, #efe5d3 100%)";

  return (
    <div style={{ position:"relative", minHeight:"100dvh", overflowX:"clip", background:pageBg, color:currentToken.text, fontFamily:currentToken.fontSans }}>
      <NeuralBackground currentToken={currentToken} />
      <div style={{ position:"relative", zIndex:1 }}>
        <Nav theme={theme} toggleTheme={toggleTheme} currentToken={currentToken} />
        <Hero currentToken={currentToken} />
        <About currentToken={currentToken} />
        <Skills currentToken={currentToken} />
        <Projects currentToken={currentToken} />
        <Experience currentToken={currentToken} />
        <Contact currentToken={currentToken} />
        <Footer currentToken={currentToken} />
      </div>
      <PortfolioChat data={DATA} currentToken={currentToken} />
    </div>
  );
}
