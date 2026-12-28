import { useState, useEffect, useRef } from "react";
import PortfolioChat from "./PortfolioChat";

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
      title: "Blox Fruit Trade",
      description: "A Next.js and TypeScript web platform for Blox Fruits item values, WFL trade calculations, live Normal and Mirage stock tracking, community trade listings with Better Auth and PostgreSQL, and an admin console.",
      tags: ["Next.js", "TypeScript", "React", "PostgreSQL", "Better Auth", "Tailwind CSS"],
      github: "https://github.com/mayurbadgujar8446/blox-fruit_trade",
      video: "/videos/bloxfruit-trade.mp4",
    },
    {
      title: "Clear Air Window",
      description: "A web app that helps cricket players in India find cleaner nearby grounds using live OpenAQ v3 PM2.5/PM10 readings, Open-Meteo weather and visibility, CAMS regional air quality, and 7-day historical practice windows on an interactive map.",
      tags: ["Python", "React", "Leaflet", "OpenAQ", "AWS", "Vercel"],
      github: "https://github.com/mayurbadgujar8446/clear-air-window",
      video: "/videos/clear-air-window.mp4",
    },
    {
      title: "Smart Canteen Management System",
      description: "A web-based canteen management platform with OTP-based authentication, digital wallet functionality, order management, reward points, email bill generation, and an admin dashboard.",
      tags: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/mayurbadgujar8446/SmartCanteenManagementSystem",
      video: "/videos/recess-bites.mp4",
    },
    {
      title: "Multilingual Bot Assistant",
      description: "An AI-powered multilingual chatbot using NLP and semantic search to provide intelligent responses across multiple languages through an interactive chat interface.",
      tags: ["Python", "Flask", "PyTorch", "NLP", "Sentence Transformers"],
      github: "https://github.com/mayurbadgujar8446/Multilingual-Bot-Assistant",
      video: "/videos/multilingual-bot-assistant.mp4",
    },
    {
      title: "Task Management System",
      description: "A web-based task management application enabling users to create, organize, update, and monitor tasks efficiently through a responsive interface.",
      tags: ["Python", "Flask", "SQLite", "Bootstrap", "JavaScript"],
      github: "https://github.com/mayurbadgujar8446/Task-Magament-System",
      video: "/videos/task-management-system.mp4",
    },
    {
      title: "Smart Task Scheduler",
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
      desc: "Built 6+ production-ready applications combining AI, web development, and database management with Python, Flask, Next.js, and SQL databases.",
    },
    {
      role: "Competitive Programmer",
      company: "CodeChef",
      period: "2026 – Present",
      desc: "Solved 1500+ coding challenges across Data Structures, Algorithms, and problem-solving paradigms.",
    },
  ],

  stats: [
    { num: "6+", label: "Projects built" },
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
    bg: "#f8fafb",
    surface: "#eef2f4",
    surfaceTint: "rgba(238,242,244,0.62)",
    card: "#ffffff",
    border: "rgba(0,0,0,0.12)",
    accent: "#0f766e",
    accentAlt: "#14b8a6",
    particleRgb: "13,148,136",
    isDark: false,
    onAccent: "#ffffff",
    text: "#14202b",
    muted: "#55636f",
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
};

// ── Stylesheet injection (runs once) ──
const injectKeyframes = () => {
  if (document.getElementById("pf-keyframes")) return;
  const style = document.createElement("style");
  style.id = "pf-keyframes";
  style.textContent = `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--text); font-family: ${fontSans}; }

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
      transition: background 0.25s ease, transform 0.25s ease;
    }
    .pf-window-frame:hover {
      background: var(--accent);
      transform: translateY(-3px);
    }
    .pf-window-frame-static:hover {
      transform: none;
    }
    .pf-window-body {
      background: var(--card);
      clip-path: polygon(0 0, calc(100% - 17px) 0, 100% 17px, 100% 100%, 17px 100%, 0 calc(100% - 17px));
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    .pf-window-bar {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 10px 20px 10px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-family: ${fontMono};
      font-size: 11px;
      letter-spacing: 0.04em;
      color: var(--muted);
    }

    .pf-skill-frame {
      background: var(--border);
      padding: 1.5px;
      clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
      transition: background 0.2s ease, transform 0.2s ease;
    }
    .pf-skill-frame:hover {
      background: var(--accent);
      transform: translateY(-2px);
    }
    .pf-skill-body {
      background: var(--card);
      clip-path: polygon(0 0, calc(100% - 11px) 0, 100% 11px, 100% 100%, 11px 100%, 0 calc(100% - 11px));
      padding: 16px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      height: 100%;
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
      .fade-up, .type-cursor, .pf-window-frame, .pf-skill-frame { animation: none; transition: none; }
      .pf-window-frame:hover, .pf-skill-frame:hover { transform: none; }
    }

    /* ──── MOBILE ──── */
    @media (max-width: 768px) {
      nav { padding: 0 4vw !important; }
      .nav-desktop .nav-link { display: none; }
      .nav-mobile-toggle { display: inline-flex; align-items: center; justify-content: center; }
      .mobile-nav-menu { display: flex; }

      h1 { font-size: clamp(32px, 9vw, 48px) !important; line-height: 1.15 !important; }

      section { padding: 64px 5vw !important; }

      #about > div { grid-template-columns: 1fr !important; gap: 40px !important; }
      #skills > div > div { grid-template-columns: 1fr !important; gap: 16px !important; }
      #projects > div > div { grid-template-columns: 1fr !important; gap: 16px !important; }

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
        minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
        padding:"0 5vw",
      }}
      aria-label="Hero section"
    >
      <div style={{ maxWidth:750, textAlign:"center" }}>
        <p className="fade-up" style={{ marginBottom:16, color:token.muted, fontSize:16 }}>
          Hi, I'm
        </p>

        <h1
          className="fade-up"
          style={{ fontSize:"clamp(44px, 8vw, 84px)", fontWeight:700, marginBottom:16, lineHeight:1.05 }}
          aria-label={DATA.name}
        >
          {DATA.name}
        </h1>

        <h2
          style={{ fontSize:24, fontWeight:400, color:token.accent, marginBottom:24, minHeight:36 }}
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
          <div className="pf-window-frame pf-window-frame-static" style={{ width:284, height:284 }}>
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
  return (
    <section id="skills" style={{ padding:"100px 5vw", background:token.surfaceTint }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <h2 style={sectionTitle}>Skills</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))", gap:16 }}>
          {DATA.skills.map((sk, idx) => (
            <div key={sk.name} className="pf-skill-frame">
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
                <span style={{
                  fontFamily:token.fontMono,
                  fontSize:11,
                  color:token.muted,
                  flexShrink:0,
                }}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
            </div>
          ))}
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

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo]);

  return (
    <section id="projects" style={{ padding:"100px 5vw" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <h2 style={sectionTitle}>Projects</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))", gap:28 }}>
          {DATA.projects.map((p, idx) => {
            const hasVideo = Boolean(p.video && p.video.trim());
            return (
              <div key={p.title} className="pf-window-frame">
                <div className="pf-window-body">
                  <div className="pf-window-bar">
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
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
                      <span>PROJECT // {String(idx + 1).padStart(2, "0")}</span>
                    </div>
                    <span style={{ color: hasVideo ? token.accent : token.muted }}>
                      {hasVideo ? "DEMO READY" : "REPO"}
                    </span>
                  </div>

                  <div className="pf-window-inner" style={{ padding:"24px 26px 26px", display:"flex", flexDirection:"column", flex:1 }}>
                    <h3 style={{ fontSize:20, fontWeight:700, marginBottom:10 }}>{p.title}</h3>
                    <p style={{ color:token.muted, fontSize:14, lineHeight:1.7, marginBottom:20 }}>{p.description}</p>

                    <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:24 }}>
                      {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                    </div>

                    <div style={{ display:"flex", gap:20, marginTop:"auto", paddingTop:14, borderTop:`1px solid ${token.border}`, alignItems:"center" }}>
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
                </div>
              </div>
            );
          })}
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
            className="pf-window-frame pf-window-frame-static"
            onClick={e => e.stopPropagation()}
            style={{
              width:"min(820px, 100%)",
              background:token.accent,
            }}
          >
            <div className="pf-window-body">
              <div className="pf-window-bar" style={{ padding:"12px 22px 12px 18px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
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
  return (
    <section id="experience" style={{ padding:"100px 5vw", background:token.surfaceTint }}>
      <div style={{ maxWidth:800, margin:"0 auto" }}>
        <h2 style={sectionTitle}>Experience</h2>
        <div style={{ position:"relative" }}>
          <div style={{
            position:"absolute", left:6, top:0, bottom:0, width:2,
            background:token.border,
          }} />

          {DATA.experience.map(exp => (
            <div key={exp.role} style={{ display:"flex", gap:28, marginBottom:36 }}>
              <div style={{ paddingTop:22, flexShrink:0 }}>
                <div style={{
                  width:14, height:14, borderRadius:"50%",
                  background:token.accent, border:`3px solid ${token.surface}`,
                }} />
              </div>
              <div className="pf-window-frame" style={{ flex:1 }}>
                <div className="pf-window-body">
                  <div className="pf-window-bar">
                    <span style={{ color:token.accent }}>{exp.company}</span>
                    <span>{exp.period}</span>
                  </div>
                  <div className="pf-window-inner" style={{ padding:"18px 24px 22px" }}>
                    <h3 style={{ fontWeight:700, fontSize:17, marginBottom:8 }}>{exp.role}</h3>
                    <p style={{ color:token.muted, fontSize:14, lineHeight:1.7 }}>{exp.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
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

  const errorBox = {
    border: "1px solid #ef4444",
    borderRadius: 6,
    padding: "8px 12px",
    marginTop: 6,
    color: "#ef4444",
    fontSize: 13,
    fontWeight: 500,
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
            className="pf-window-frame pf-window-frame-static"
            style={{ background: token.accent }}
          >
            <div className="pf-window-body" style={{ padding:32, color:token.accent, fontSize:18, fontWeight:600 }}>
              Message sent. I'll get back to you soon.
            </div>
          </div>
        ) : (
          <div className="pf-window-frame pf-window-frame-static">
            <div className="pf-window-body">
              <div className="pf-window-bar">
                <span>MESSAGE // DIRECT</span>
                <span style={{ color:token.accent }}>OPEN</span>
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

  return (
    <div style={{ position:"relative", minHeight:"100vh", background:currentToken.bg, color:currentToken.text, fontFamily:currentToken.fontSans }}>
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
