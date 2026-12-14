"use client";

import { useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const projects = [
  {
    number: "01",
    name: "Lungisani Primary School",
    category: "Client website",
    type: "WEB",
    theme: "school",
    year: "2026",
    status: "Preview",
    description:
      "A multi-page school website designed to bring the school's identity, information and community experience together in one clear digital home.",
    stack: ["HTML", "CSS", "JavaScript", "Responsive design"],
    href: "https://mamellomusekene.github.io/lungisani-preview/",
    external: true,
  },
  {
    number: "02",
    name: "World Explorer",
    category: "Travel & discovery platform",
    type: "WEB",
    theme: "travel",
    year: "2026",
    status: "Live project",
    description:
      "An interactive South African travel experience combining destination discovery, maps, live weather information and external APIs.",
    stack: ["JavaScript", "REST APIs", "JSON", "Maps"],
    href: "https://mamellomusekene.github.io/world-explorer/",
    external: true,
  },
  {
    number: "03",
    name: "GlowWell",
    category: "Beauty clinic management system",
    type: "SYSTEM",
    theme: "glow",
    year: "2026",
    status: "System project",
    description:
      "A full-stack clinic management platform covering online appointments, customer records, staff schedules and administrative reporting.",
    stack: ["PHP", "MySQL", "JavaScript", "CSS"],
    href: "#contact",
    external: false,
  },
  {
    number: "04",
    name: "Tutorly",
    category: "Tutoring management platform",
    type: "SYSTEM",
    theme: "tutor",
    year: "2026",
    status: "System project",
    description:
      "A tutoring platform with student and tutor workflows, programme enrolment, session booking, availability management and administrator oversight.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML / CSS"],
    href: "#contact",
    external: false,
  },
  {
    number: "05",
    name: "SmartTaskManager",
    category: "Productivity application",
    type: "PRODUCT",
    theme: "tasks",
    year: "2026",
    status: "Case study",
    description:
      "A productivity experience bringing tasks, priorities, deadlines, boards and calendar planning into one organised workspace.",
    stack: ["Web development", "UI design", "Task workflows"],
    href: "#contact",
    external: false,
  },
  {
    number: "06",
    name: "Expense Tracker",
    category: "Financial dashboard",
    type: "PRODUCT",
    theme: "finance",
    year: "2026",
    status: "Case study",
    description:
      "A practical financial management experience focused on monthly activity, spending visibility and visual reporting.",
    stack: ["Dashboard UI", "Data visualisation", "Web development"],
    href: "#contact",
    external: false,
  },
  {
    number: "07",
    name: "Kingdom Play",
    category: "Bible games platform",
    type: "PRODUCT",
    theme: "kingdom",
    year: "2026",
    status: "In development",
    description:
      "A concept for an interactive Bible-games platform built around knowledge, creativity, connection and meaningful play.",
    stack: ["Product concept", "Game design", "Web experience"],
    href: "#contact",
    external: false,
  },
] as const;

const skillGroups = [
  {
    label: "01 / DEVELOPMENT",
    title: "Building the product",
    skills: ["Python", "PHP", "JavaScript", "Java", "C++", "HTML5", "CSS3", "MySQL", "SQL", "REST APIs", "JSON"],
  },
  {
    label: "02 / DELIVERY",
    title: "Moving work forward",
    skills: ["Agile", "Scrum", "Project coordination", "Requirements analysis", "Planning", "Documentation", "Testing", "Stakeholder communication"],
  },
  {
    label: "03 / TOOLS & WORKFLOW",
    title: "Working with the stack",
    skills: ["Git", "GitHub", "VS Code", "XAMPP", "Next.js", "Vercel"],
  },
];

const journey = [
  {
    date: "2026",
    kind: "EDUCATION",
    title: "Diploma in Systems Development",
    place: "Boston City Campus · NQF Level 6",
    detail: "Final-year studies focused on software development, systems analysis, databases and project execution.",
  },
  {
    date: "OCT — NOV 2026",
    kind: "INDUSTRY EXPERIENCE",
    title: "Project Management Intern",
    place: "WebMax",
    detail: "Practical exposure to project coordination, delivery workflows and professional technology environments.",
  },
  {
    date: "MAR 2024 — NOV 2026",
    kind: "LEADERSHIP & SUPPORT",
    title: "Peer Programming Tutor",
    place: "Academic support",
    detail: "Supporting fellow students as they work through programming concepts and problem-solving challenges.",
  },
  {
    date: "2023",
    kind: "EDUCATION",
    title: "National Senior Certificate",
    place: "South Africa",
    detail: "The academic foundation behind my continued journey into technology and systems development.",
  },
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["Work", "#work"],
    ["Profile", "#profile"],
    ["Capabilities", "#capabilities"],
    ["Journey", "#journey"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-nav">
      <a className="brand" href="#top" aria-label="Mamello Musekene home">
        <span className="brand-mark">M<span>.</span></span>
        <span className="brand-name">MAMELLO MUSEKENE</span>
      </a>

      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </nav>

      <div className="nav-end">
        <span className="availability"><i /> OPEN TO OPPORTUNITIES</span>
        <a className="nav-contact" href="#contact">LET'S CONNECT <span>↗</span></a>
        <button
          className={menuOpen ? "menu-toggle is-open" : "menu-toggle"}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function Terminal() {
  const lines = [
    { prompt: "visitor", command: "whoami", output: "Mamello Musekene" },
    { prompt: "profile", command: "focus --current", output: "Systems · Software · Delivery" },
    { prompt: "stack", command: "ls capabilities/", output: "development/  product/  coordination/" },
    { prompt: "status", command: "check --availability", output: "Open to meaningful opportunities" },
  ];

  return (
    <motion.div
      className="terminal-window"
      initial={{ opacity: 0, y: 24, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, delay: 0.45 }}
    >
      <div className="terminal-topbar">
        <div className="terminal-lights"><i /><i /><i /></div>
        <span>mamello@portfolio — zsh</span>
        <span className="terminal-lock">⌘ K</span>
      </div>
      <div className="terminal-body">
        <div className="terminal-greeting">A QUICK INTRODUCTION<span>_</span></div>
        {lines.map((line, index) => (
          <motion.div
            className="terminal-entry"
            key={line.command}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.85 + index * 0.22, duration: 0.35 }}
          >
            <div className="terminal-command">
              <span className="terminal-user">{line.prompt}</span>
              <span className="terminal-separator">:</span>
              <span className="terminal-path">~$</span>
              <span>{line.command}</span>
            </div>
            <div className="terminal-output">{line.output}</div>
          </motion.div>
        ))}
        <div className="terminal-ready"><span className="ready-dot" /> SESSION READY <span className="terminal-cursor">▍</span></div>
      </div>
    </motion.div>
  );
}

function HeroObject() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 18 });
  const rotateX = useTransform(smoothY, [-120, 120], [13, -13]);
  const rotateY = useTransform(smoothX, [-120, 120], [-16, 16]);

  function moveObject(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left - rect.width / 2);
    pointerY.set(event.clientY - rect.top - rect.height / 2);
  }

  function resetObject() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div className="hero-object-wrap" onMouseMove={moveObject} onMouseLeave={resetObject}>
      <div className="object-caption object-caption-top"><span>FIG. 01</span><span>AN IDEA IN MOTION</span></div>
      <motion.div className="hero-object" style={{ rotateX, rotateY }}>
        <div className="object-aura" />
        <div className="object-orbit orbit-a"><i /></div>
        <div className="object-orbit orbit-b"><i /></div>
        <div className="object-orbit orbit-c"><i /></div>
        <motion.div
          className="object-core"
          animate={{ rotateY: [0, 180, 360], rotateX: [0, 12, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          <div className="core-face core-front"><span>M</span><small>MM / 26</small></div>
          <div className="core-face core-back"><span>✳</span><small>IDEAS → IMPACT</small></div>
          <div className="core-edge" />
        </motion.div>
        <div className="object-crosshair crosshair-one" />
        <div className="object-crosshair crosshair-two" />
      </motion.div>
      <div className="object-caption object-caption-bottom"><span>01 — EXPLORE</span><span>02 — DESIGN</span><span>03 — DELIVER</span></div>
    </div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="top">
      <div className="hero-noise" />
      <div className="hero-grid" />
      <div className="hero-meta"><span>PORTFOLIO / 2026—27</span><span>JOHANNESBURG, SOUTH AFRICA</span></div>

      <div className="hero-layout">
        <div className="hero-copy">
          <motion.div
            className="hero-kicker"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="kicker-line" /> SOFTWARE PROJECT DELIVERY <span className="kicker-plus">✳</span>
          </motion.div>

          <h1>
            <motion.span initial={reduceMotion ? false : { opacity: 0, y: 48 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.08 }}>I build</motion.span>
            <motion.span className="hero-serif" initial={reduceMotion ? false : { opacity: 0, y: 48 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.18 }}>what moves</motion.span>
            <motion.span className="hero-last" initial={reduceMotion ? false : { opacity: 0, y: 48 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.28 }}>ideas <em>forward.</em></motion.span>
          </h1>

          <motion.p
            className="hero-description"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48 }}
          >
            I'm Mamello — a systems development professional in the making, working across software, product thinking and project delivery to turn complex ideas into useful digital experiences.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <a href="#work" className="button-primary">EXPLORE MY WORK <span>↘</span></a>
            <a href="#profile" className="text-link">GET TO KNOW ME <span>↗</span></a>
          </motion.div>

          <div className="hero-footnote"><span>01 / SOFTWARE</span><span>02 / SYSTEMS</span><span>03 / DELIVERY</span></div>
        </div>

        <div className="hero-visual">
          <HeroObject />
          <Terminal />
        </div>
      </div>

      <div className="hero-bottomline"><span>CURIOUS BY NATURE. METHODICAL BY DESIGN.</span><a href="#work">SCROLL TO DISCOVER <span>↓</span></a></div>
    </section>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  italic,
  note,
  light = false,
}: {
  index: string;
  eyebrow: string;
  title: string;
  italic?: string;
  note?: string;
  light?: boolean;
}) {
  return (
    <div className={light ? "section-heading section-heading-light" : "section-heading"}>
      <div className="section-heading-left">
        <span className="section-index">{index} / {eyebrow}</span>
        <h2>{title} {italic && <em>{italic}</em>}</h2>
      </div>
      {note && <p>{note}</p>}
    </div>
  );
}

function ProjectArtwork({ theme }: { theme: string }) {
  return (
    <div className={"project-art art-" + theme}>
      <div className="art-browser">
        <div className="art-browser-bar"><i /><i /><i /><span>PROJECT PREVIEW / MM</span></div>
        <div className="art-browser-content">
          <div className="art-mini-nav"><b>MM<span>.</span></b><div><i /><i /><i /></div></div>
          <div className="art-main-visual">
            <div className="art-copy"><small>DESIGN / BUILD / DELIVER</small><b>{theme === "school" ? "A place to\nlearn & grow." : theme === "travel" ? "Find your\nnext horizon." : theme === "glow" ? "Care, made\nseamless." : theme === "tutor" ? "Learning in\nmotion." : theme === "tasks" ? "Make space\nfor focus." : theme === "finance" ? "Know where\nyou stand." : "Play with\npurpose."}</b><span /></div>
            <div className="art-shape"><i /><b /><span /></div>
          </div>
          <div className="art-footer"><i /><i /><i /></div>
        </div>
      </div>
      <div className="art-index">0{theme === "school" ? "1" : theme === "travel" ? "2" : theme === "glow" ? "3" : theme === "tutor" ? "4" : theme === "tasks" ? "5" : theme === "finance" ? "6" : "7"}</div>
      <div className="art-orbit" />
    </div>
  );
}

function WorkSection() {
  const [filter, setFilter] = useState("ALL");
  const filters = ["ALL", "WEB", "SYSTEM", "PRODUCT"];
  const visibleProjects = projects.filter((project) => filter === "ALL" || project.type === filter);

  return (
    <section className="work-section section-shell" id="work">
      <SectionHeading
        index="01"
        eyebrow="SELECTED WORK"
        title="Proof of"
        italic="practice."
        note="A growing body of work across client websites, full-stack systems and digital products. Each project represents a problem understood, a solution shaped and something brought to life."
      />
      <div className="work-toolbar">
        <span className="work-count">0{visibleProjects.length} PROJECTS / {filter === "ALL" ? "ALL DISCIPLINES" : filter + " PROJECTS"}</span>
        <div className="filter-list" aria-label="Filter projects">
          {filters.map((item) => (
            <button key={item} className={filter === item ? "filter-button active" : "filter-button"} onClick={() => setFilter(item)}>
              {item}<span>{item === "ALL" ? "07" : String(projects.filter((project) => project.type === item).length).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project, index) => (
          <Reveal key={project.number} className={"project-card project-card-" + (index + 1)} delay={(index % 2) * 0.08}>
            <a href={project.href} target={project.external ? "_blank" : undefined} rel={project.external ? "noreferrer" : undefined} className="project-card-link">
              <div className="project-card-top">
                <span>{project.number} <i>—</i> {project.category}</span>
                <span className="project-status">{project.status}</span>
              </div>
              <ProjectArtwork theme={project.theme} />
              <div className="project-card-info">
                <div className="project-title-row"><div><span className="project-year">{project.year} / {project.type}</span><h3>{project.name}</h3></div><span className="project-arrow">↗</span></div>
                <p>{project.description}</p>
                <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <div className="work-note"><span className="note-star">✳</span><p>Some systems are presented as case studies rather than public demos. Ask me about the thinking, architecture and implementation behind them.</p><a href="#contact">LET'S TALK <span>↗</span></a></div>
    </section>
  );
}

function ProfileSection() {
  return (
    <section className="profile-section" id="profile">
      <div className="profile-inner">
        <div className="profile-visual">
          <div className="profile-visual-top"><span>PROFILE / MM—01</span><span>EST. 2023 →</span></div>
          <div className="profile-monogram"><span>M</span><i>.</i></div>
          <div className="profile-orbit profile-orbit-one" />
          <div className="profile-orbit profile-orbit-two" />
          <div className="profile-orbit profile-orbit-three" />
          <div className="profile-visual-bottom"><span>SOFTWARE × SYSTEMS</span><span>JOHANNESBURG, ZA</span></div>
          <div className="profile-stamp">THINK<br />MAKE<br />MATTER</div>
        </div>
        <div className="profile-copy">
          <span className="section-index">02 / THE PERSON BEHIND THE WORK</span>
          <h2>Technical enough to build. <em>Curious enough to question.</em></h2>
          <p className="profile-lead">I'm Mamello Musekene, an emerging technology professional with a foundation in systems development and a growing focus on software project delivery, product thinking and technical coordination.</p>
          <p>I enjoy understanding how things work — from the code and data behind a system to the people, requirements and decisions that shape it. Development gives me the technical perspective; project and product thinking help me connect that work to a bigger purpose.</p>
          <p>My goal is to keep building useful technology while becoming stronger at the planning, communication and execution that turn good ideas into dependable products.</p>
          <div className="profile-signoff"><span>MAKHADZI MAMELLO MUSEKENE</span><span>DEVELOPER MINDSET / DELIVERY FOCUS</span></div>
          <a className="underlined-link" href="https://www.linkedin.com/in/mamellomusekene-dev" target="_blank" rel="noreferrer">CONNECT ON LINKEDIN <span>↗</span></a>
        </div>
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  return (
    <section className="capabilities-section section-shell" id="capabilities">
      <SectionHeading
        index="03"
        eyebrow="CAPABILITIES"
        title="More than"
        italic="the code."
        note="I bring together technical foundations and delivery disciplines — understanding what needs to be built, how it should work and what it takes to move it forward."
      />
      <div className="capability-layout">
        <div className="capability-intro">
          <span className="capability-symbol">✳</span>
          <h3>One perspective.<br /><em>Multiple disciplines.</em></h3>
          <p>From writing a query to mapping a workflow, I value both the details and the system they belong to.</p>
          <div className="capability-index">MM / CAPABILITY MAP / 2026</div>
        </div>
        <div className="skill-groups">
          {skillGroups.map((group, index) => (
            <Reveal key={group.label} className="skill-group" delay={index * 0.08}>
              <div className="skill-group-head"><span>{group.label}</span><span>0{index + 1}</span></div>
              <h3>{group.title}</h3>
              <div className="skill-chips">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneySection() {
  return (
    <section className="journey-section" id="journey">
      <div className="journey-inner">
        <SectionHeading
          index="04"
          eyebrow="THE JOURNEY"
          title="Learning by"
          italic="doing."
          note="The foundation, experiences and learning milestones shaping the professional I am becoming."
          light
        />
        <div className="journey-grid">
          <div className="timeline">
            {journey.map((item, index) => (
              <Reveal key={item.title} className="timeline-item" delay={index * 0.06}>
                <div className="timeline-date">{item.date}</div>
                <div className="timeline-marker"><i /></div>
                <div className="timeline-content">
                  <span>{item.kind}</span>
                  <h3>{item.title}</h3>
                  <b>{item.place}</b>
                  <p>{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="journey-aside">
            <div className="achievement-card">
              <span className="achievement-label">ACADEMIC HIGHLIGHT / PROJECT MANAGEMENT 3</span>
              <strong>92<span>%</span></strong>
              <p>A result that reflects the value I place on structured thinking, planning and execution.</p>
              <div className="achievement-rule"><i /></div>
            </div>
            <div className="learning-card">
              <span className="learning-kicker">CONTINUOUS LEARNING</span>
              <h3>FNB App Academy <em>/ Phase 3</em></h3>
              <p>Building capability in Python, object-oriented programming, GUI development with Flet, REST and JSON APIs, and applied project work.</p>
              <div className="learning-tags"><span>PYTHON</span><span>OOP</span><span>FLET</span><span>REST / JSON</span></div>
            </div>
            <div className="journey-quote">“Stay curious.<br /><em>Keep shipping.</em>”</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ApproachSection() {
  const steps = [
    ["01", "DISCOVER", "Understand the problem", "I start with the people, context and intended outcome — not assumptions about the solution."],
    ["02", "STRUCTURE", "Make a clear plan", "I translate needs into requirements, priorities, milestones and a practical path forward."],
    ["03", "BUILD", "Create with intention", "I bring design, development and systems thinking together to create something useful."],
    ["04", "DELIVER", "Test, learn, improve", "I validate the work, refine the experience and look for ways to make the result stronger."],
  ];

  return (
    <section className="approach-section section-shell" id="approach">
      <SectionHeading index="05" eyebrow="HOW I WORK" title="Think clearly." italic="Build thoughtfully." note="A considered approach to turning an idea into a working, useful outcome." />
      <div className="approach-grid">
        {steps.map(([number, label, title, detail], index) => (
          <Reveal key={number} className="approach-step" delay={index * 0.07}>
            <div className="approach-step-top"><span>{number}</span><span>↗</span></div>
            <span className="approach-step-label">{label}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
            <div className="approach-step-line"><i /></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-grid" />
      <div className="contact-inner">
        <div className="contact-top"><span>06 / CONTACT</span><span>THE NEXT GOOD THING STARTS WITH A CONVERSATION.</span></div>
        <div className="contact-main">
          <div>
            <span className="contact-kicker">HAVE A PROJECT, ROLE OR IDEA?</span>
            <h2>Let's make<br /><em>something matter.</em></h2>
          </div>
          <a className="contact-orb" href="mailto:Mamellomusekene@gmail.com" aria-label="Email Mamello"><span>↗</span></a>
        </div>
        <a className="contact-email" href="mailto:Mamellomusekene@gmail.com">Mamellomusekene@gmail.com <span>↗</span></a>
        <div className="contact-links">
          <a href="mailto:Mamellomusekene@gmail.com"><span>EMAIL</span><b>Start a conversation</b><i>↗</i></a>
          <a href="https://www.linkedin.com/in/mamellomusekene-dev" target="_blank" rel="noreferrer"><span>LINKEDIN</span><b>Professional profile</b><i>↗</i></a>
          <a href="https://github.com/MamelloMusekene" target="_blank" rel="noreferrer"><span>GITHUB</span><b>Code & repositories</b><i>↗</i></a>
          <a href="tel:+27714330066"><span>PHONE</span><b>+27 71 433 0066</b><i>↗</i></a>
        </div>
        <div className="contact-footer"><span>JOHANNESBURG · SOUTH AFRICA</span><span>OPEN TO OPPORTUNITIES & COLLABORATION</span></div>
      </div>
    </section>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });

  return (
    <main>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <Navigation />
      <Hero />
      <div className="signal-strip" aria-label="Areas of focus">
        <div className="signal-track">
          {["SOFTWARE DEVELOPMENT", "SYSTEMS THINKING", "PRODUCT DELIVERY", "AGILE PRACTICE", "TECHNICAL COORDINATION", "SOFTWARE DEVELOPMENT", "SYSTEMS THINKING", "PRODUCT DELIVERY", "AGILE PRACTICE", "TECHNICAL COORDINATION"].map((item, index) => <span key={index}>{item}<i>✳</i></span>)}
        </div>
      </div>
      <WorkSection />
      <ProfileSection />
      <CapabilitiesSection />
      <JourneySection />
      <ApproachSection />
      <ContactSection />
      <footer className="site-footer">
        <a href="#top" className="footer-brand">M<span>.</span></a>
        <span>© {new Date().getFullYear()} MAMELLO MUSEKENE</span>
        <span>DESIGNED WITH INTENTION · BUILT TO EVOLVE</span>
        <a href="#top" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
