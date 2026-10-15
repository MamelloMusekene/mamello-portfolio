"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";

const projects = [
  {
    number: "01",
    title: "Lungisani Primary School",
    type: "CLIENT WEBSITE",
    year: "2026",
    description:
      "Preview available — awaiting client approval before official publication.",
    accent: "plum",
    href: "https://mamellomusekene.github.io/lungisani-preview/",
  },
  {
    number: "02",
    title: "World Explorer",
    type: "TRAVEL & DISCOVERY PLATFORM",
    year: "2026",
    description:
      "An interactive South African travel experience combining destination discovery, live weather data, maps and external APIs.",
    accent: "coral",
    href: "https://mamellomusekene.github.io/world-explorer/",
    external: "https://mamellomusekene.github.io/world-explorer/",
  },
  {
    number: "03",
    title: "SmartTaskManager",
    type: "BUSINESS APPLICATION",
    year: "2026",
    description:
      "A productivity platform bringing tasks, priorities, deadlines, dashboards, boards and calendar planning into one experience.",
    accent: "lavender",
    href: "https://expense-tracker-dashboard-hmuf.onrender.com/login",
  },
  {
    number: "04",
    title: "Expense Tracker",
    type: "FINANCIAL DASHBOARD",
    year: "2026",
    description:
      "A practical financial management experience focused on monthly activity, spending and visual reporting.",
    accent: "peach",
    href: "/work/expense-tracker",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Project Management",
    text: "Planning, coordination, delivery and stakeholder communication.",
  },
  {
    number: "02",
    title: "Product Thinking",
    text: "Turning ideas and requirements into useful digital experiences.",
  },
  {
    number: "03",
    title: "Systems Development",
    text: "Building and understanding the technical foundations behind products.",
  },
  {
    number: "04",
    title: "Agile & Scrum",
    text: "Iterative delivery, collaboration, prioritisation and continuous improvement.",
  },
];

function Cursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const springX = useSpring(x, { stiffness: 500, damping: 35 });
  const springY = useSpring(y, { stiffness: 500, damping: 35 });

  useEffect(() => {
    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const enter = (event: Event) => {
      const target = event.currentTarget as HTMLElement;
      setLabel(target.dataset.cursor || "");
      setVisible(true);
    };

    const leave = () => {
      setLabel("");
      setVisible(false);
    };

    window.addEventListener("mousemove", move);

    const elements = document.querySelectorAll("[data-cursor]");

    elements.forEach((element) => {
      element.addEventListener("mouseenter", enter);
      element.addEventListener("mouseleave", leave);
    });

    return () => {
      window.removeEventListener("mousemove", move);

      elements.forEach((element) => {
        element.removeEventListener("mouseenter", enter);
        element.removeEventListener("mouseleave", leave);
      });
    };
  }, [x, y]);

  return (
    <motion.div
      className={`portfolio-cursor ${visible ? "cursor-active" : ""}`}
      style={{ x: springX, y: springY }}
    >
      {label}
    </motion.div>
  );
}

function FloatingOrb() {
  return (
    <motion.div
      className="hero-orb"
      animate={{
        y: [0, -16, 0],
        rotate: [0, 5, -3, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="orb-inner">
        <span>M</span>
      </div>

      <div className="orb-ring orb-ring-one" />
      <div className="orb-ring orb-ring-two" />
    </motion.div>
  );
}

function ProjectVisual({
  accent,
  featured = false,
}: {
  accent: string;
  featured?: boolean;
}) {
  return (
    <div className={`project-visual visual-${accent} ${featured ? "featured" : ""}`}>
      <div className="browser-window">
        <div className="browser-bar">
          <span />
          <span />
          <span />
          <div className="browser-address">mamello.design</div>
        </div>

        <div className="browser-content">
          <div className="visual-header">
            <div className="visual-logo" />
            <div className="visual-nav">
              <i />
              <i />
              <i />
            </div>
          </div>

          <div className="visual-main">
            <div className="visual-copy">
              <small>PROJECT / 2026</small>
              <strong>Digital<br />Experience</strong>
              <div className="visual-line" />
            </div>

            <div className="visual-panel">
              <div className="panel-circle" />
              <div className="panel-line one" />
              <div className="panel-line two" />
              <div className="panel-line three" />
            </div>
          </div>

          <div className="visual-footer">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      <div className="floating-chip chip-one">DESIGN</div>
      <div className="floating-chip chip-two">BUILD</div>
    </div>
  );
}

function TiltProject({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-100, 100], [3, -3]);
  const rotateY = useTransform(mouseX, [-100, 100], [-3, 3]);

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    mouseX.set(event.clientX - rect.left - rect.width / 2);
    mouseY.set(event.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.a
      href={project.href}
      className={`project-item project-${index + 1}`}
      data-cursor="VIEW"
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
      }}
    >
      <div className="project-topline">
        <span>{project.number}</span>
        <span>{project.type}</span>
        <span>{project.year}</span>
      </div>

      <ProjectVisual
        accent={project.accent}
        featured={index === 0}
      />

      <div className="project-info">
        <div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>

        <span className="project-link">
          <span>VIEW</span>
          <span>↗</span>
        </span>
      </div>
    </motion.a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <Cursor />

      {/* NAVIGATION */}
      <header className="site-nav">
        <a href="/" className="brand">
          <span className="brand-mark">M</span>
          <span>MAMELLO<br />MUSEKENE</span>
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#work" onClick={() => setMenuOpen(false)}>WORK</a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>APPROACH</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
        </nav>

        <div className="nav-right">
          <span className="availability">
            <i />
            AVAILABLE
          </span>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-grid" />

        <div className="hero-label">
          <span>01</span>
          <span>PORTFOLIO / 2026</span>
        </div>

        <div className="hero-content">
          <div className="hero-copy">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              IT PROJECT & PRODUCT MANAGEMENT
            </motion.p>

            <h1>
              <motion.span
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Ideas
                <em>.</em>
              </motion.span>

              <motion.span
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                into
              </motion.span>

              <motion.span
                className="hero-accent"
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                products.
              </motion.span>
            </h1>

            <motion.div
              className="hero-bottom"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p>
                I work across technology, product thinking and project
                execution to turn concepts into useful digital experiences.
              </p>

              <a href="#work" className="hero-cta" data-cursor="EXPLORE">
                <span>EXPLORE WORK</span>
                <span>↓</span>
              </a>
            </motion.div>
          </div>

          <div className="hero-art">
            <FloatingOrb />

            <motion.div
              className="hero-card"
              initial={{ opacity: 0, y: 30, rotate: 4 }}
              animate={{ opacity: 1, y: 0, rotate: 2 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <div className="hero-card-top">
                <span>CURRENT FOCUS</span>
                <span>2026</span>
              </div>

              <div className="hero-card-title">
                <span>Technology</span>
                <span>×</span>
                <span>Products</span>
                <span>×</span>
                <span>Execution</span>
              </div>

              <div className="hero-card-bottom">
                <span>JOHANNESBURG, SA</span>
                <span>↗</span>
              </div>
            </motion.div>

            <div className="hero-star">✦</div>

            <motion.div
              className="scroll-badge"
              animate={{ rotate: 360 }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <span>SCROLL • EXPLORE • CREATE • </span>
            </motion.div>
          </div>
        </div>

        <div className="hero-footer">
          <span>PROJECT MANAGEMENT</span>
          <span>PRODUCT THINKING</span>
          <span>SYSTEMS DEVELOPMENT</span>
          <span>AGILE / SCRUM</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="signal-bar">
        <div className="signal-track">
          <span>THINK</span>
          <b>✦</b>
          <span>PLAN</span>
          <b>✦</b>
          <span>BUILD</span>
          <b>✦</b>
          <span>DELIVER</span>
          <b>✦</b>
          <span>THINK</span>
          <b>✦</b>
          <span>PLAN</span>
          <b>✦</b>
          <span>BUILD</span>
          <b>✦</b>
          <span>DELIVER</span>
          <b>✦</b>
        </div>
      </div>

      {/* WORK */}
      <section className="work-section" id="work">
        <div className="section-heading">
          <div>
            <span className="section-number">02 / WORK</span>
            <h2>Selected<br /><i>work.</i></h2>
          </div>

          <p>
            A collection of digital products, experiences and client work
            developed across design, technology and delivery.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <TiltProject
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* APPROACH */}
      <section className="approach-section" id="approach">
        <div className="approach-header">
          <div>
            <span className="section-number">03 / APPROACH</span>
            <h2 className="approach-title"> 
              From <em>idea</em> 
              <br /> 
              to <span>impact.</span>
            </h2>
          </div> 
          
          <p className="approach-intro"> 
            I combine systems thinking, product thinking and project 
            management to turn ideas into practical digital experiences. 
          </p> 
        </div> 
        
        <div className="approach-interactive"> 
          <div className="approach-line" /> 
          
          <article className="approach-card"> 
            <div className="approach-card-number">01</div> 
            
            <div className="approach-card-main"> 
              <span className="approach-mini">DISCOVER</span> 
              <h3>Understand</h3> 
              <p> 
                I start with the problem, the people and the outcome 
                before thinking about the solution. 
              </p> 
            </div> 
            
            <div className="approach-card-icon"> 
              <span>↗</span> 
            </div> 
          </article> 
          
          <article className="approach-card"> 
            <div className="approach-card-number">02</div> 
            
            <div className="approach-card-main"> 
              <span className="approach-mini">PLAN</span> 
              <h3>Structure</h3> 
              <p> 
                I turn ideas into clear requirements, priorities, 
                milestones and an actionable roadmap. 
              </p> 
            </div> 
            
            <div className="approach-card-icon"> 
              <span>✦</span> 
            </div> 
          </article> 
          
          <article className="approach-card"> 
            <div className="approach-card-number">03</div> 
            
            <div className="approach-card-main"> 
              <span className="approach-mini">BUILD</span> 
              <h3>Create</h3> 
              <p> 
                I work across design, systems and technology to 
                create solutions that are useful and intuitive. 
              </p> 
            </div> 
            
            <div className="approach-card-icon"> 
              <span>＋</span> 
            </div> 
            </article> 
            
            <article className="approach-card"> 
              <div className="approach-card-number">04</div> 
              
              <div className="approach-card-main"> 
                <span className="approach-mini">DELIVER</span> 
                <h3>Improve</h3> 
                <p> 
                  I test, refine and think beyond launch so the final 
                  product keeps getting better. 
                </p> 
              </div> 
              
              <div className="approach-card-icon"> 
                <span>↘</span> 
              </div>
            </article> 
          </div> 
          
          <div className="approach-footer"> 
            <span>MY TOOLKIT</span> 
            
            <div className="capability-pills"> 
              <span>Agile</span> 
              <span>Scrum</span> 
              <span>Product Thinking</span> 
              <span>Project Management</span> 
              <span>Systems Development</span> 
            </div> 
          </div> 
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about"> 
        <div className="about-topline"> 
          <span className="section-number">04 / ABOUT</span> 
          
          <span className="about-location"> 
            JOHANNESBURG, SOUTH AFRICA 
          </span> 
        </div> 
        
        <div className="about-grid"> 
          <div className="about-visual"> 
            <div className="about-orbit orbit-one" /> 
            <div className="about-orbit orbit-two" /> 
            
            <div className="about-monogram"> 
              <span>M</span> 
              <small>MM</small> 
            </div> 
            
            <div className="about-floating about-floating-one"> 
              <span>✦</span> 
              SYSTEMS 
            </div> 
            
            <div className="about-floating about-floating-two"> 
              <span>↗</span> 
              PRODUCT 
            </div> 
            
            <div className="about-rotate"> 
              <span>PROJECTS • PRODUCTS • SYSTEMS • </span> 
            </div> 
          </div> 
          
          <div className="about-content"> 
            <span className="about-kicker">A LITTLE ABOUT ME</span> 
            
            <h2> 
              I like making 
              <br /> 
              <em>things happen.</em> 
            </h2> 
            
            <p className="about-lead"> 
              I'm Mamello — a Systems Development student with a growing 
              focus on IT project management, product thinking and digital 
              experiences. 
            </p> 
            
            <p> 
              My background in development helps me understand the technical 
              side of a project, while my interest in Agile, Scrum and product 
              thinking helps me focus on the bigger picture: people, priorities 
              and outcomes. 
            </p> 
            
            <div className="about-stats"> 
              <div className="about-stat"> 
                <strong>4+</strong> 
                <span>PROJECTS</span> 
              </div> 
              
              <div className="about-stat"> 
                <strong>92%</strong> 
                <span>PM 3 RESULT</span> 
              </div> 
              
              <div className="about-stat"> 
                <strong>03</strong> 
                <span>PM / PRODUCT AREAS</span> 
              </div> 
            </div> 
            
            <div className="about-bottom"> 
              <a href="#contact" className="about-link"> 
                Let's work together 
                <span>↗</span> 
              </a> 
              
              <div className="about-status"> 
                <span className="status-dot" /> 
                Open to opportunities 
              </div> 
            </div> 
          </div> 
        </div> 
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-inner">

          <div className="contact-top"> 
            <span className="section-number">05 / CONTACT</span>
            
            <span className="contact-note"> 
              HAVE A PROJECT IN MIND? 
            </span> 
          </div>

          <div className="contact-main"> 
            <div className="contact-heading"> 
              <span className="contact-small">LET'S TALK</span> 
              
              <h2>
                Have something 
                <br /> 
                <em>interesting?</em> 
              </h2> 
            </div>

            <a 
              href="mailto:Mamellomusekene@gmail.com" 
              className="contact-email" 
            > 
              <span>Mamellomusekene@gmail.com</span> 
              <span className="contact-arrow">↗</span> 
            </a> 
          </div> 
          
          <div className="contact-links"> 
            
            <a 
              href="mailto:Mamellomusekene@gmail.com" 
              className="contact-link" 
            > 
              <span className="contact-link-label">EMAIL</span> 
              <span className="contact-link-value"> 
                Mamellomusekene@gmail.com 
              </span> 
              <span className="contact-link-arrow">↗</span> 
            </a> 

            <a 
              href="tel:+27714330066" 
              className="contact-link" 
            > 
              <span className="contact-link-label">PHONE</span> 
              <span className="contact-link-value"> +27 71 433 0066 </span> 
              <span className="contact-link-arrow">↗</span> 
            </a> 

            <a 
              href="https://www.linkedin.com/in/mamellomusekene-dev" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="contact-link" 
            > 
              <span className="contact-link-label">LINKEDIN</span> 
              <span className="contact-link-value"> /mamellomusekene-dev </span> 
              <span className="contact-link-arrow">↗</span> 
            </a> 

            <a 
              href="https://github.com/MamelloMusekene" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="contact-link" 
            > 
              <span className="contact-link-label">GITHUB</span> 
              <span className="contact-link-value"> /MamelloMusekene </span> 
              <span className="contact-link-arrow">↗</span> 
            </a> 
          </div> 

          <div className="contact-bottom"> 
            <span>JOHANNESBURG · SOUTH AFRICA</span> 
            <span> © {new Date().getFullYear()} Mamello Musekene </span> 
          </div> 

        </div> 

      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span>© 2026 Mamello Musekene</span>
        <span>BUILT WITH INTENTION ✦</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}