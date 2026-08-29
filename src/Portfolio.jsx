import React, { useEffect, useRef, useState } from "react";

/**
 * Javeria Saeed — Personal Portfolio
 * Edit the data objects below to update the site. No other file needs changing.
 * Photo lives at public/me.png, resume at public/Javeria-Saeed-Resume.pdf
 */

// ---- EDIT EVERYTHING HERE ---------------------------------------------------
const PROFILE = {
  first: "Javeria",
  last: "Saeed",
  initials: "JS",
  photo: "/me.png",
  role: "DevOps Engineer",
  tagline:
    "I keep applications running in production — Linux servers, AWS deployments, and CI/CD workflows that ship changes without breaking things.",
  email: "ssaeedjaveriaa@gmail.com",
  phone: "+92 330 8742284",
  whatsapp: "https://wa.me/923308742284",
  github: "https://github.com/javeriadevops",
  linkedin: "https://linkedin.com/in/javeriasaeed-devops",
  resume: "/Javeria-Saeed-Resume.pdf",
  location: "Karachi, PK",
};

const STATS = [
  { value: 4, suffix: "+", label: "Deployments shipped" },
  { value: 3, suffix: "", label: "Months internship" },
  { value: 4, suffix: "", label: "Years of CS" },
];

// icon = devicon slug on jsDelivr. If a logo fails to load, the first letter is
// shown in a tile instead, so a wrong slug never breaks the layout.
const ICON = (slug, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}/${slug}-${variant}.svg`;

const SKILLS = [
  {
    icon: "❀",
    group: "OS & Scripting",
    items: [
      { name: "Linux (Ubuntu)", level: 88, logo: ICON("linux") },
      { name: "Bash Scripting", level: 82, logo: ICON("bash") },
      { name: "Python", level: 80, logo: ICON("python") },
      { name: "Cron & Automation", level: 78, logo: "" },
      { name: "SQL", level: 72, logo: ICON("mysql") },
    ],
  },
  {
    icon: "☁",
    group: "Cloud Platforms",
    items: [
      { name: "AWS (EC2, S3, Route 53)", level: 82, logo: ICON("amazonwebservices", "original-wordmark") },
      { name: "DigitalOcean", level: 70, logo: ICON("digitalocean") },
      { name: "Azure", level: 58, logo: ICON("azure") },
      { name: "Google Cloud", level: 55, logo: ICON("googlecloud") },
    ],
  },
  {
    icon: "✦",
    group: "DevOps & CI/CD",
    items: [
      { name: "Git & GitHub Actions", level: 80, logo: ICON("git") },
      { name: "Jenkins", level: 75, logo: ICON("jenkins") },
      { name: "Docker", level: 66, logo: ICON("docker") },
      { name: "Ansible", level: 62, logo: ICON("ansible") },
      { name: "MLOps", level: 58, logo: "" },
    ],
  },
  {
    icon: "❖",
    group: "Machine Learning & Data",
    items: [
      { name: "NumPy / Pandas", level: 74, logo: ICON("numpy") },
      { name: "Scikit-learn", level: 66, logo: ICON("scikitlearn") },
      { name: "PyTorch", level: 62, logo: ICON("pytorch") },
      { name: "TensorFlow", level: 58, logo: ICON("tensorflow") },
      { name: "NLP", level: 62, logo: "" },
      { name: "Computer Vision", level: 58, logo: ICON("opencv") },
      { name: "Fine-tuning", level: 56, logo: "" },
    ],
  },
  {
    icon: "◇",
    group: "Generative AI & LLMs",
    items: [
      { name: "LLM APIs (Groq, OpenAI)", level: 78, logo: "" },
      { name: "Generative AI", level: 74, logo: "" },
      { name: "LangChain", level: 68, logo: "" },
      { name: "RAG & AI Agents", level: 64, logo: "" },
      { name: "LlamaIndex", level: 60, logo: "" },
      { name: "Hugging Face", level: 62, logo: "" },
    ],
  },
  {
    icon: "◐",
    group: "Core Technical",
    items: [
      { name: "Nginx & Reverse Proxy", level: 80, logo: ICON("nginx") },
      { name: "Certbot / SSL & TLS", level: 78, logo: "" },
      { name: "PM2 & Process Mgmt", level: 76, logo: "" },
      { name: "Streamlit / Gradio", level: 80, logo: ICON("streamlit") },
    ],
  },
];

const PROJECTS = [
  {
    tag: "Final Year Project",
    title: "SATCS — Smart Adaptive Traffic Control System",
    points: [
      "Modelled Karachi's National Stadium intersection in SUMO from OpenStreetMap data using netconvert, defining all four approaches through XML network and route files.",
      "Drove the simulation programmatically through TraCI, with separate traffic flows for cars, buses and motorcycles following full-day rush hour patterns.",
      "Trained a tabular Q-Learning agent over 100 episodes — state from live queue lengths on all four approaches, ε-greedy phase selection with 10s minimum and 60s maximum green times, reward based on total vehicle waiting time.",
      "Cut average vehicle waiting time by roughly 29% against the fixed 60-second timing baseline, with results analysed and plotted in Matplotlib.",
      "Built a Flask REST API feeding a React + Vite dashboard that streams live queue lengths, rewards, signal phases, training progress and side-by-side comparison against the baseline.",
    ],
    tech: [
      "Python", "SUMO", "TraCI", "Reinforcement Learning", "Q-Learning", "NumPy",
      "Matplotlib", "Flask", "REST APIs", "React", "Vite", "OpenStreetMap", "XML", "Git",
    ],
    link: "https://github.com/javeriadevops/SATCS",
  },
  {
    tag: "Cloud Deployment",
    title: "AI Chatbot Deployment",
    points: [
      "Built a chatbot interface in Gradio wired to the Groq LLM API, handling prompt flow, response streaming and API error handling.",
      "Configured Nginx as a reverse proxy and issued HTTPS certificates through Certbot on a custom domain via FreeDNS.",
      "Deployed on AWS EC2 (Ubuntu) with PM2 managing the process so the app survives crashes and server restarts.",
    ],
    tech: [
      "Python", "Gradio", "Groq API", "LLM Integration", "AWS EC2", "Ubuntu",
      "Nginx", "Certbot", "PM2", "FreeDNS", "Linux",
    ],
    link: PROFILE.github,
  },
  {
    tag: "Web Application",
    title: "Streamlit Calculator App Deployment",
    points: [
      "Developed a calculator application in Python with Streamlit and served it from an AWS EC2 Ubuntu instance.",
      "Set up the server from scratch — user permissions, package environment, firewall rules and open ports for the app.",
      "Established a repeatable Git-based deployment workflow so updates ship continuously instead of being copied by hand.",
    ],
    tech: ["Python", "Streamlit", "AWS EC2", "Ubuntu", "Linux", "Bash", "Git", "CI/CD"],
    link: PROFILE.github,
  },
  {
    tag: "Cloud Infrastructure",
    title: "Secure Static Website Hosting",
    points: [
      "Hosted a static site on AWS S3 with bucket policies configured for public read access over static website hosting.",
      "Routed a custom domain through Route 53 with the required DNS records and alias configuration.",
      "Issued and attached SSL/TLS certificates via AWS Certificate Manager for secure HTTPS delivery.",
    ],
    tech: [
      "AWS S3", "Route 53", "Certificate Manager", "DNS", "SSL/TLS", "IAM", "Static Hosting",
    ],
    link: PROFILE.github,
  },
];

const EXPERIENCE = [
  {
    period: "Mar 2026 — May 2026",
    title: "DevOps Intern",
    place: "Wenawa",
    points: [
      "Configured and maintained Linux (Ubuntu) servers supporting setup and deployment for team projects.",
      "Deployed applications and applied CI/CD pipeline fundamentals using Git-based workflows.",
      "Used Ansible for basic configuration management across development environments.",
      "Monitored deployed applications and supported testing to keep systems stable.",
    ],
  },
];

const EDUCATION = {
  degree: "BS Computer Science",
  school: "Bahria University, Karachi Campus",
  period: "Feb 2023 — Dec 2026",
  courses: [
    "Data Structures & Algorithms",
    "Artificial Intelligence",
    "Operating Systems",
    "Cloud Computing",
    "Probability & Statistics",
    "Software Engineering",
    "Software Quality Assurance",
    "Software Requirements Engineering",
    "Software Project Management",
    "Design & Analysis of Algorithms",
    "Computer Organization & Assembly Language",
    "Digital Logic Design",
    "Linear Algebra",
    "Computer Networks",
    "Database Systems",
    "Data Science",
    "Web Engineering",
    "OOP",
  ],
};
// -----------------------------------------------------------------------------

const css = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,700;1,9..144,300&family=Karla:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

/* ---------- dark theme (default) ---------- */
.jv {
  --bg: #1b1216;
  --glow1: rgba(248,197,206,.11);
  --glow2: rgba(226,190,214,.08);
  --card: #251a1f;
  --card2: #2c2026;
  --ink: #fbf0f2;
  --body: #cfb6bc;
  --soft: #a68d93;
  --accent: #f8c5ce;
  --accent2: #e6c3da;
  --line: #3a2a30;
  --navbg: rgba(27,18,22,.85);
  --track: #322329;
  --tint: #33212b;
  --tile: rgba(255,255,255,.94);
  --tilefb: #46262c;
  --contact1: #33212b;
  --contact2: #281d28;
  --shadow: rgba(0,0,0,.5);
  --glowfill: rgba(248,197,206,.24);
  --rain: .42;
  --streak: rgba(248,197,206,.055);
}

/* ---------- light variant (soft tea pink) ---------- */
.jv[data-theme="light"] {
  --bg: #fef8f9;
  --glow1: #fdeef3;
  --glow2: #fdf3f2;
  --card: #ffffff;
  --card2: #fdf9fa;
  --ink: #4b2f34;
  --body: #7a5b60;
  --soft: #a68d92;
  --accent: #dd8fa0;
  --accent2: #d3a7c4;
  --line: #f7e7ea;
  --navbg: rgba(254,248,249,.86);
  --track: #faedf0;
  --tint: #fdeff2;
  --tile: #ffffff;
  --tilefb: #4b2f34;
  --contact1: #fdeef2;
  --contact2: #f9eff5;
  --shadow: rgba(75,47,52,.1);
  --glowfill: rgba(221,143,160,.22);
  --rain: .26;
  --streak: rgba(221,143,160,.045);
}

.jv {
  background:
    radial-gradient(1000px 560px at 85% -10%, var(--glow1) 0%, transparent 62%),
    radial-gradient(760px 480px at -8% 34%, var(--glow2) 0%, transparent 58%),
    var(--bg);
  color: var(--ink);
  font-family: 'Karla', system-ui, sans-serif;
  font-size: 16.5px;
  line-height: 1.65;
  min-height: 100vh;
  transition: background .4s ease, color .3s ease;
  -webkit-font-smoothing: antialiased;
}
.jv *, .jv *::before, .jv *::after { box-sizing: border-box; }
.jv a { color: inherit; }
.jv .wrap { max-width: 1080px; margin: 0 auto; padding: 0 26px; position: relative; z-index: 1; }

/* faint vertical streaks, like the texture on a dark screen */
.jv .streaks {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background-image:
    repeating-linear-gradient(90deg, transparent 0 5px, var(--streak) 5px 6px, transparent 6px 15px),
    repeating-linear-gradient(90deg, transparent 0 12px, var(--streak) 12px 13px, transparent 13px 34px),
    repeating-linear-gradient(90deg, transparent 0 23px, var(--streak) 23px 24px, transparent 24px 61px);
  -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 62%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0%, #000 62%, transparent 100%);
}

/* gentle falling rain */
.jv .rain-canvas {
  position: fixed; inset: 0; z-index: 0; width: 100%; height: 100%;
  pointer-events: none; opacity: var(--rain);
  transition: opacity .4s ease;
}

/* ---------- nav ---------- */
.jv .nav {
  position: sticky; top: 0; z-index: 30;
  background: var(--navbg); backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}
.jv .nav-in { display: flex; align-items: center; justify-content: space-between; height: 60px; gap: 16px; }
.jv .brand { font-family: 'Fraunces', serif; font-weight: 700; font-size: 19px; letter-spacing: -0.02em; text-decoration: none; }
.jv .brand span { color: var(--accent); }
.jv .nav-links { display: flex; gap: 22px; align-items: center; }
.jv .nav-links a { text-decoration: none; font-size: 14.5px; color: var(--soft); transition: color .2s; }
.jv .nav-links a:hover { color: var(--accent); }
.jv .cv-btn {
  display: inline-flex; align-items: center; gap: 8px;
  border: 1px solid var(--accent); color: var(--accent); border-radius: 999px;
  padding: 7px 15px; font-size: 13.5px; transition: all .2s;
}
.jv .cv-btn:hover { background: var(--accent); color: #fff; }
.jv .theme-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 36px; height: 36px; border-radius: 50%; cursor: pointer;
  background: var(--card); border: 1px solid var(--line); color: var(--ink);
  transition: transform .2s ease, border-color .2s ease, color .2s ease;
}
.jv .theme-btn:hover { transform: rotate(-18deg); border-color: var(--accent); color: var(--accent); }

/* ---------- hero ---------- */
.jv .hero { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 54px; align-items: center; padding: 66px 0 58px; }
.jv .chip {
  display: inline-flex; align-items: center; gap: 8px; background: var(--card);
  border: 1px solid var(--line); border-radius: 999px; padding: 6px 14px;
  font-size: 13px; color: var(--soft); box-shadow: 0 6px 20px var(--shadow);
}
.jv .dot { width: 7px; height: 7px; border-radius: 50%; background: #3fb37a; box-shadow: 0 0 0 4px rgba(53,194,122,.18); }
.jv h1 {
  font-family: 'Fraunces', serif; font-weight: 700; letter-spacing: -0.035em;
  font-size: clamp(46px, 8vw, 82px); line-height: 0.98; margin: 20px 0 0;
}
.jv h1 .ital { display: block; font-style: italic; font-weight: 300; color: var(--accent); }
.jv .role { font-family: 'IBM Plex Mono', monospace; font-size: 13px; letter-spacing: .18em; text-transform: uppercase; color: var(--accent2); margin-top: 18px; }
.jv .lede { max-width: 540px; margin-top: 14px; color: var(--body); font-size: 17.5px; }
.jv .cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.jv .btn {
  display: inline-flex; align-items: center; gap: 9px;
  text-decoration: none; border-radius: 999px; padding: 12px 24px; font-size: 15px;
  font-weight: 500; transition: transform .18s ease, box-shadow .18s ease, background .18s, color .18s, border-color .18s;
}
.jv .btn:hover { transform: translateY(-2px); }
.jv .btn-fill { background: linear-gradient(120deg, var(--accent), var(--accent2)); color: #3a2228; box-shadow: 0 10px 26px var(--glowfill); }
.jv .btn-out { border: 1px solid var(--line); background: var(--card); color: var(--ink); }
.jv .btn-out:hover { border-color: var(--accent); color: var(--accent); }

/* photo — arch frame */
.jv .photo-wrap { position: relative; justify-self: center; }
.jv .arch {
  width: 290px; height: 380px; border-radius: 150px 150px 26px 26px;
  overflow: hidden; background: linear-gradient(150deg, var(--accent), var(--accent2));
  box-shadow: 0 26px 60px var(--shadow);
  display: flex; align-items: center; justify-content: center;
  position: relative; z-index: 2;
}
.jv .arch img { width: 100%; height: 100%; object-fit: cover; display: block; }
.jv .monogram { font-size: 76px; color: #3a2228; opacity: .85; }
.jv .arch-ring {
  position: absolute; top: -14px; left: 14px; right: -14px; bottom: 14px; z-index: 1;
  border: 1.5px dashed var(--accent); opacity: .5;
  border-radius: 150px 150px 26px 26px;
}
.jv .float-tag {
  position: absolute; right: -26px; bottom: 40px; z-index: 3; background: var(--card);
  border: 1px solid var(--line);
  border-radius: 16px; padding: 10px 16px; box-shadow: 0 14px 32px var(--shadow);
  font-size: 13.5px; animation: bob 4s ease-in-out infinite;
}
.jv .float-tag b { display: block; font-family: 'Fraunces', serif; font-size: 15px; }
.jv .float-tag span { color: var(--soft); }
@keyframes bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }

/* ---------- sections ---------- */
.jv section { padding: 58px 0 0; }
.jv .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 34px; }
.jv .stat { background: var(--card); border: 1px solid var(--line); border-radius: 20px; padding: 22px; text-align: center; }
.jv .stat b {
  font-family: 'Fraunces', serif; font-size: 38px; display: block; line-height: 1;
  background: linear-gradient(120deg, var(--accent), var(--accent2));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.jv .stat span { font-size: 13.5px; color: var(--soft); }

.jv .about-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 40px; align-items: start; }
.jv .about-grid p { color: var(--body); }
.jv .about-grid p + p { margin-top: 14px; }
.jv .about-grid strong { color: var(--ink); font-weight: 600; }
.jv .id-card {
  background: linear-gradient(155deg, var(--card), var(--card2));
  border: 1px solid var(--line); border-radius: 24px; padding: 26px;
  box-shadow: 0 18px 44px var(--shadow);
}
.jv .id-row { display: flex; justify-content: space-between; gap: 12px; padding: 11px 0; border-bottom: 1px dashed var(--line); font-size: 14.5px; }
.jv .id-row:last-child { border-bottom: 0; }
.jv .id-row span:first-child { color: var(--soft); }
.jv .id-row span:last-child { font-weight: 500; text-align: right; }

/* skills */
.jv .skill-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; align-items: start; }
.jv .skill-card { background: var(--card); border: 1px solid var(--line); border-radius: 24px; padding: 26px; transition: transform .25s ease, box-shadow .25s ease; }
.jv .skill-card:hover { transform: translateY(-5px); box-shadow: 0 20px 44px var(--shadow); }
.jv .skill-card h3 { font-family: 'Fraunces', serif; font-size: 19px; margin: 12px 0 20px; font-weight: 500; }
.jv .sicon { font-size: 22px; color: var(--accent); }
.jv .bar-row { margin-bottom: 16px; }
.jv .bar-top { display: flex; align-items: center; gap: 10px; font-size: 14px; margin-bottom: 8px; }
.jv .bar-top .nm { flex: 1; }
.jv .bar-top i { font-style: normal; color: var(--soft); font-size: 12.5px; }
.jv .logo-tile {
  width: 28px; height: 28px; border-radius: 8px; flex: none;
  background: var(--tile); border: 1px solid var(--line);
  display: flex; align-items: center; justify-content: center; overflow: hidden;
}
.jv .logo-tile img { width: 17px; height: 17px; object-fit: contain; }
.jv .logo-tile .fb {
  font-family: 'Fraunces', serif; font-size: 14px; font-weight: 700;
  color: var(--tilefb);
}
.jv .track { height: 7px; background: var(--track); border-radius: 999px; overflow: hidden; }
.jv .fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--accent), var(--accent2)); width: 0; transition: width 1.1s cubic-bezier(.2,.8,.2,1); }

/* projects */
.jv .proj { background: var(--card); border: 1px solid var(--line); border-radius: 26px; padding: 30px; margin-bottom: 18px; transition: transform .25s ease, box-shadow .25s ease; }
.jv .proj:hover { transform: translateY(-4px); box-shadow: 0 22px 50px var(--shadow); }
.jv .ptag { display: inline-block; background: var(--tint); color: var(--accent); border-radius: 999px; padding: 4px 13px; font-size: 12px; font-family: 'IBM Plex Mono', monospace; letter-spacing: .08em; }
.jv .proj h3 { font-family: 'Fraunces', serif; font-weight: 700; font-size: 24px; letter-spacing: -0.02em; margin: 14px 0 10px; }
.jv .proj p { color: var(--body); margin: 0; max-width: 720px; }
.jv .proj:last-of-type { margin-bottom: 0; }
.jv .plist { margin: 0; padding: 0; list-style: none; }
.jv .plist li { position: relative; padding-left: 22px; margin-bottom: 9px; color: var(--body); max-width: 760px; }
.jv .plist li::before {
  content: ""; position: absolute; left: 2px; top: 10px;
  width: 6px; height: 6px; border-radius: 50%; background: var(--accent);
}
.jv .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
.jv .chip-sm { font-size: 12.5px; border: 1px solid var(--line); border-radius: 999px; padding: 5px 12px; color: var(--soft); background: var(--card2); }
.jv .plink { display: inline-flex; align-items: center; gap: 7px; margin-top: 18px; color: var(--accent); text-decoration: none; font-weight: 500; font-size: 14.5px; }
.jv .plink:hover { color: var(--accent2); }

/* experience */
.jv .exp { background: var(--card); border: 1px solid var(--line); border-radius: 26px; padding: 30px; }
.jv .exp h3 { font-family: 'Fraunces', serif; font-size: 23px; margin: 14px 0 2px; font-weight: 700; }
.jv .exp .where { color: var(--soft); margin-bottom: 16px; }
.jv .exp ul { margin: 0; padding-left: 0; list-style: none; }
.jv .exp li { position: relative; padding-left: 24px; margin-bottom: 10px; color: var(--body); max-width: 720px; }
.jv .exp li::before { content: "❀"; position: absolute; left: 0; top: 0; color: var(--accent); font-size: 13px; }

/* education */
.jv .edu { background: var(--card); border: 1px solid var(--line); border-radius: 26px; padding: 30px; }
.jv .edu h3 { font-family: 'Fraunces', serif; font-size: 24px; margin: 12px 0 4px; font-weight: 700; }
.jv .edu .school { color: var(--soft); }

/* contact */
.jv .contact-card {
  position: relative; overflow: hidden;
  background: linear-gradient(140deg, var(--contact1), var(--contact2));
  border: 1px solid var(--line);
  border-radius: 34px; padding: 54px 40px; text-align: center;
}
/* soft coloured glows in two corners of the card */
.jv .contact-card::before,
.jv .contact-card::after {
  content: ""; position: absolute; width: 320px; height: 320px;
  border-radius: 50%; filter: blur(80px); opacity: .35; pointer-events: none;
}
.jv .contact-card::before { background: var(--accent); top: -140px; left: -100px; }
.jv .contact-card::after { background: var(--accent2); bottom: -150px; right: -90px; }
.jv .contact-card > * { position: relative; z-index: 1; }

/* coloured contact buttons */
.jv .social {
  --b: var(--accent);
  --bs: var(--glowfill);
  display: inline-flex; align-items: center; gap: 10px;
  padding: 10px 20px 10px 12px; border-radius: 999px; text-decoration: none;
  background: var(--card); border: 1px solid var(--line); color: var(--ink);
  font-size: 15px; font-weight: 500;
  transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease;
}
.jv .social:hover {
  transform: translateY(-3px);
  border-color: var(--b);
  box-shadow: 0 10px 26px var(--bs);
}
.jv .social .tile {
  width: 26px; height: 26px; border-radius: 50%; flex: none;
  display: flex; align-items: center; justify-content: center; overflow: hidden;
  background: var(--tile);
}
.jv .social .tile img { width: 15px; height: 15px; object-fit: contain; }
.jv .social .tile.glyph { background: var(--b); color: #3a2228; }
.jv .contact-card h2 { font-family: 'Fraunces', serif; font-weight: 700; font-size: clamp(28px, 5vw, 44px); margin: 10px 0 12px; letter-spacing: -0.02em; }
.jv .contact-card p { color: var(--body); max-width: 480px; margin: 0 auto; }
.jv .links { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: 30px; }
.jv .resume-row { margin-top: 14px; }

.jv footer { border-top: 1px solid var(--line); margin-top: 60px; padding: 24px 0 46px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; font-size: 13.5px; color: var(--soft); }

/* reveal */
.jv .rise { opacity: 0; transform: translateY(20px); transition: opacity .7s ease, transform .7s ease; }
.jv .rise.on { opacity: 1; transform: none; }

@media (max-width: 900px) {
  .jv .hero { grid-template-columns: 1fr; gap: 44px; padding: 46px 0 60px; }
  .jv .about-grid, .jv .skill-grid { grid-template-columns: 1fr; }
  .jv .photo-wrap { order: -1; }
  .jv .nav-links a:not(.cv-btn) { display: none; }
}
@media (max-width: 520px) {
  .jv .stats { grid-template-columns: 1fr; }
  .jv .arch { width: 240px; height: 320px; }
  .jv .float-tag { right: -6px; }
  .jv .contact-card { padding: 40px 22px; }
  .jv .cv-btn span { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .jv * { animation: none !important; transition: none !important; }
  .jv .rise { opacity: 1 !important; transform: none !important; }
}
`;

// ---- small inline icons -----------------------------------------------------
const DownloadIcon = () => (
  <svg className="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const SunIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

const MailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6 10-6" />
  </svg>
);

const ChatIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.9 8.9 0 0 1-4-1L3 21l2.1-4.9A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z" />
  </svg>
);

// Skill logo with a letter fallback if the image cannot load
function LogoTile({ src, name }) {
  const [ok, setOk] = useState(Boolean(src));
  return (
    <span className="logo-tile">
      {ok ? (
        <img src={src} alt="" loading="lazy" onError={() => setOk(false)} />
      ) : (
        <span className="fb">{name.charAt(0)}</span>
      )}
    </span>
  );
}

// Counts up to a target number when scrolled into view
function Counter({ to, suffix }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.unobserve(el);
        const start = performance.now();
        const dur = 1200;
        const tick = (t) => {
          const p = Math.min((t - start) / dur, 1);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <b ref={ref}>
      {n}
      {suffix}
    </b>
  );
}

// Skill bar that fills when scrolled into view
function Bar({ name, level, logo }) {
  const [w, setW] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setW(level);
          io.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [level]);
  return (
    <div className="bar-row" ref={ref}>
      <div className="bar-top">
        <LogoTile src={logo} name={name} />
        <span className="nm">{name}</span>
        <i>{level}%</i>
      </div>
      <div className="track">
        <div className="fill" style={{ width: `${w}%` }} />
      </div>
    </div>
  );
}

// Soft rain falling behind the page
function Rain({ theme }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    const ink = theme === "dark" ? "248,205,215" : "215,150,170";

    let drops = [];
    let w = 0;
    let h = 0;
    let raf;

    const build = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(140, Math.floor(w / 11));
      drops = new Array(count).fill(0).map(() => spawn(true));
    };

    // depth 0 = far and faint, 1 = near and quicker
    const spawn = (anywhere) => {
      const depth = Math.random();
      return {
        x: Math.random() * (w + 120) - 60,
        y: anywhere ? Math.random() * h : -20,
        len: 8 + depth * 16,
        speed: 1.6 + depth * 3.4,
        alpha: 0.08 + depth * 0.22,
        width: 0.7 + depth * 0.7,
      };
    };

    build();
    window.addEventListener("resize", build);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";

      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.y += d.speed;
        d.x += d.speed * 0.16; // slight slant, like wind

        if (d.y > h + 20) drops[i] = spawn(false);

        ctx.strokeStyle = "rgba(" + ink + "," + d.alpha + ")";
        ctx.lineWidth = d.width;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.16, d.y - d.len);
        ctx.stroke();
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
    };
  }, [theme]);

  return <canvas ref={ref} className="rain-canvas" aria-hidden="true" />;
}

export default function Portfolio() {
  const root = useRef(null);
  const [imgOk, setImgOk] = useState(true);
  const [theme, setTheme] = useState("dark"); // dark is the default
  useEffect(() => {
    const nodes = root.current?.querySelectorAll(".rise") ?? [];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("on");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  // Keep the page background in sync with the theme
  useEffect(() => {
    document.body.style.background = theme === "dark" ? "#1b1216" : "#fef8f9";
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <div className="jv" data-theme={theme} ref={root}>
      <style>{css}</style>

      <div className="streaks" aria-hidden="true" />
      <Rain theme={theme} />

      <div className="nav">
        <div className="wrap nav-in">
          <a className="brand" href="#top">
            Javeria<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
            <button
              className="theme-btn"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Light mode" : "Dark mode"}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
            <a className="cv-btn" href={PROFILE.resume} download>
              <span>Resume</span>
              <DownloadIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="wrap" id="top">
        {/* hero */}
        <div className="hero">
          <div>
            <span className="chip">
              <span className="dot" /> Available for opportunities
            </span>
            <h1>
              {PROFILE.first}
              <span className="ital">{PROFILE.last}.</span>
            </h1>
            <div className="role">
              {PROFILE.role} · {PROFILE.location}
            </div>
            <p className="lede">{PROFILE.tagline}</p>
            <div className="cta">
              <a className="btn btn-fill" href="#projects">
                View my work
              </a>
              <a className="btn btn-out" href={PROFILE.resume} download>
                Resume <DownloadIcon />
              </a>
            </div>
          </div>

          <div className="photo-wrap">
            <div className="arch-ring" />
            <div className="arch">
              {imgOk ? (
                <img
                  src={PROFILE.photo}
                  alt={`${PROFILE.first} ${PROFILE.last}`}
                  onError={() => setImgOk(false)}
                />
              ) : (
                <span className="monogram serif">{PROFILE.initials}</span>
              )}
            </div>
            <div className="float-tag">
              <b>Hi, I'm Javeria</b>
              <span>CS Grad · Bahria University</span>
            </div>
          </div>
        </div>

        {/* about */}
        <section id="about" className="rise">
          <span className="label">01 — About</span>
          <h2 className="big">
            Curious about <em>how things work</em>
          </h2>
          <div className="about-grid">
            <div>
              <p>
                I'm a <strong>DevOps engineer</strong> and a Computer Science
                graduate from Bahria University, Karachi. What pulls me in is the part of
                software people only notice when it breaks — the servers, the pipelines and
                the configuration that keep an application reachable at 3am.
              </p>
              <p>
                I work mostly on <strong>Linux (Ubuntu)</strong>, deploying applications to{" "}
                <strong>AWS</strong> with Nginx as a reverse proxy, HTTPS through Certbot, and
                PM2 keeping processes alive across restarts. During my internship I maintained
                Ubuntu servers, applied CI/CD fundamentals through Git-based workflows, and
                used Ansible for configuration management.
              </p>
              <p>
                I write Bash and Python to remove the manual steps I would otherwise repeat,
                and I am steadily going deeper into Docker and pipeline automation.
              </p>
              <p>
                I also build with <strong>AI and LLMs</strong> — integrating models through
                APIs, working with RAG and agent patterns, and training and evaluating models
                in Python, then deploying those applications the same way I would any other
                production service.
              </p>
              <div className="stats">
                {STATS.map((s) => (
                  <div className="stat" key={s.label}>
                    <Counter to={s.value} suffix={s.suffix} />
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="id-card">
              <span className="label">At a glance</span>
              <div style={{ marginTop: 14 }}>
                <div className="id-row">
                  <span>Name</span>
                  <span>
                    {PROFILE.first} {PROFILE.last}
                  </span>
                </div>
                <div className="id-row">
                  <span>Degree</span>
                  <span>BS Computer Science</span>
                </div>
                <div className="id-row">
                  <span>Based in</span>
                  <span>{PROFILE.location}</span>
                </div>
                <div className="id-row">
                  <span>Focus</span>
                  <span>Linux, AWS & CI/CD</span>
                </div>
                <div className="id-row">
                  <span>Languages</span>
                  <span>English, Urdu</span>
                </div>
                <div className="id-row">
                  <span>Status</span>
                  <span style={{ color: "var(--accent2)" }}>Open to work</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* skills */}
        <section id="skills" className="rise">
          <span className="label">02 — Skills</span>
          <h2 className="big">
            Things I <em>work with</em>
          </h2>
          <div className="skill-grid">
            {SKILLS.map((s) => (
              <div className="skill-card" key={s.group}>
                <div className="sicon">{s.icon}</div>
                <h3>{s.group}</h3>
                {s.items.map((i) => (
                  <Bar key={i.name} name={i.name} level={i.level} logo={i.logo} />
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* projects */}
        <section id="projects" className="rise">
          <span className="label">03 — Projects</span>
          <h2 className="big">
            Selected <em>work</em>
          </h2>
          {PROJECTS.map((p) => (
            <article className="proj" key={p.title}>
              <span className="ptag">{p.tag}</span>
              <h3>{p.title}</h3>
              <ul className="plist">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="chips">
                {p.tech.map((t) => (
                  <span className="chip-sm" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <a className="plink" href={p.link} target="_blank" rel="noreferrer">
                View on GitHub →
              </a>
            </article>
          ))}
        </section>

        {/* experience */}
        <section id="experience" className="rise">
          <span className="label">04 — Experience</span>
          <h2 className="big">
            Where I've <em>worked</em>
          </h2>
          {EXPERIENCE.map((e) => (
            <div className="exp" key={e.title + e.place}>
              <span className="ptag">{e.period}</span>
              <h3>{e.title}</h3>
              <div className="where">{e.place}</div>
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* education */}
        <section id="education" className="rise">
          <span className="label">05 — Education</span>
          <h2 className="big">
            Academic <em>background</em>
          </h2>
          <div className="edu">
            <span className="ptag">{EDUCATION.period}</span>
            <h3>{EDUCATION.degree}</h3>
            <div className="school">{EDUCATION.school}</div>
            <div className="chips">
              {EDUCATION.courses.map((c) => (
                <span className="chip-sm" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* contact */}
        <section id="contact" className="rise">
          <div className="contact-card">
            <span className="label">06 — Contact</span>
            <h2>Let's work together</h2>
            <p>
              Open to DevOps roles, internships and collaborations. Email is the fastest way to
              reach me — I reply within a day.
            </p>
            <div className="links">
              <a
                className="social"
                href={`mailto:${PROFILE.email}`}
                style={{ "--b": "#f8c5ce", "--bs": "rgba(248,197,206,.32)" }}
              >
                <span className="tile glyph">
                  <MailIcon />
                </span>
                Email
              </a>
              <a
                className="social"
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                style={{ "--b": "#c9c2d6", "--bs": "rgba(201,194,214,.28)" }}
              >
                <span className="tile">
                  <img src={ICON("github")} alt="" loading="lazy" />
                </span>
                GitHub
              </a>
              <a
                className="social"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ "--b": "#0a66c2", "--bs": "rgba(10,102,194,.35)" }}
              >
                <span className="tile">
                  <img src={ICON("linkedin")} alt="" loading="lazy" />
                </span>
                LinkedIn
              </a>
              <a
                className="social"
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noreferrer"
                style={{ "--b": "#25d366", "--bs": "rgba(37,211,102,.32)" }}
              >
                <span className="tile glyph">
                  <ChatIcon />
                </span>
                WhatsApp
              </a>
            </div>

            {/* resume sits on its own row below the social links */}
            <div className="links resume-row">
              <a
                className="social"
                href={PROFILE.resume}
                download
                style={{ "--b": "#e6c3da", "--bs": "rgba(230,195,218,.32)" }}
              >
                <span className="tile glyph">
                  <DownloadIcon />
                </span>
                Resume
              </a>
            </div>
          </div>

          <footer>
            <span>
              © {new Date().getFullYear()} {PROFILE.first} {PROFILE.last}
            </span>
            <span>
              {PROFILE.phone} · {PROFILE.location}
            </span>
          </footer>
        </section>
      </div>
    </div>
  );
}
