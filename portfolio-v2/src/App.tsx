import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BrainCircuit,
  BriefcaseBusiness,
  Mail,
  Menu,
  MapPin,
  X,
  ExternalLink,
  Code2,
  Sparkles,
  BarChart3,
  GraduationCap,
  BadgeCheck,
  Phone,
} from "lucide-react";
import {
  personal,
  education,
  achievements,
  certifications,
} from "./data/personal";
import { projects } from "./data/projects";
import { skillGroups } from "./data/skills";
import { experience } from "./data/experience";

function Instagram() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <text
        x="12"
        y="18"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="18"
        fontWeight="700"
      >
        in
      </text>
    </svg>
  );
}

function AmbientEffects() {
  return (
    <div className="ambient-background" aria-hidden="true">
      <span className="ambient-particle particle-one" />
      <span className="ambient-particle particle-two" />
      <span className="ambient-particle particle-three" />
      <span className="ambient-particle particle-four" />
      <span className="ambient-particle particle-five" />
      <span className="ambient-particle particle-six" />
    </div>
  );
}

const typedRoles = [
  "Machine Learning Engineer",
  "Data Scientist",
  "AI Engineer",
  "Machine Learning & Data Science Engineer",
];

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? typedRoles[0]
      : "",
  );
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const role = typedRoles[roleIndex];
    const complete = text === role;
    const delay = complete ? 1500 : deleting ? (text ? 45 : 320) : 80;
    const timeout = window.setTimeout(
      () => {
        if (deleting) {
          if (text) {
            setText(text.slice(0, -1));
          } else {
            setDeleting(false);
            setRoleIndex((current) => (current + 1) % typedRoles.length);
          }
        } else if (complete) {
          setDeleting(true);
        } else {
          setText(role.slice(0, text.length + 1));
        }
      },
      delay,
    );

    return () => window.clearTimeout(timeout);
  }, [deleting, roleIndex, text]);

  const highlightPrefix =
    roleIndex === 1 ? "Data" : roleIndex === 2 ? "AI" : "Machine Learning";
  const highlightLength = text.startsWith(highlightPrefix)
    ? Math.min(text.length, highlightPrefix.length)
    : 0;

  return (
    <span className="typing-text">
      <span aria-hidden="true">
        <motion.span
          key={roleIndex}
          className="typing-word"
          initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.24, ease: "easeOut" }}
        >
          <span className="typed-highlight">
            {text.slice(0, highlightLength)}
          </span>
          {text.slice(highlightLength)}
        </motion.span>
      </span>
      <span className="sr-only">Machine Learning Engineer</span>
    </span>
  );
}

const nav = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Resume",
  "Contact",
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-35% 0px -55%" },
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  const go = (name: string) => {
    setOpen(false);
    document
      .getElementById(name.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <header className="nav page-container">
        <button
          className="wordmark"
          onClick={() => go("Home")}
          aria-label="Go to home"
        >
          <span>S</span>
          <b>SHUBHAM SONAWANE</b>
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map((n) =>
            n === "Resume" ? (
              <a
                key={n}
                className="resume-nav-link"
                href={personal.resume}
                download
              >
                {n}
              </a>
            ) : (
              <button
                key={n}
                className={active === n.toLowerCase() ? "active" : ""}
                aria-current={
                  active === n.toLowerCase() ? "location" : undefined
                }
                onClick={() => go(n)}
              >
                {n}
              </button>
            ),
          )}
        </nav>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.aside
            className="menu-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35 }}
          >
            <nav aria-label="Primary navigation">
              {nav.map((n, i) =>
                n === "Resume" ? (
                  <a
                    key={n}
                    className="menu-resume-link"
                    href={personal.resume}
                    download
                    onClick={() => setOpen(false)}
                  >
                    <span>0{i + 1}</span>
                    {n}
                  </a>
                ) : (
                  <button
                    key={n}
                    className={active === n.toLowerCase() ? "active" : ""}
                    aria-current={
                      active === n.toLowerCase() ? "location" : undefined
                    }
                    onClick={() => go(n)}
                  >
                    <span>0{i + 1}</span>
                    {n}
                  </button>
                ),
              )}
              <div className="menu-socials" aria-label="Social links">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <GitHubMark />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <LinkedInMark />
                </a>
                <a href={`mailto:${personal.email}`} aria-label="Email">
                  <Mail />
                </a>
              </div>
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
function SectionHeading({
  label,
  title,
  accent,
}: {
  label: string;
  title: string;
  accent?: string;
}) {
  return (
    <div className="section-heading">
      <span>{label}</span>
      <h2>
        {title}
        {accent && (
          <>
            {" "}
            <em>{accent}</em>
          </>
        )}
      </h2>
    </div>
  );
}

function ExpandableText({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (!expanded) setOverflowing(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [text, expanded]);
  return (
    <>
      <p ref={ref} className={`expandable${expanded ? " open" : ""}`}>
        {text}
      </p>
      {(overflowing || expanded) && (
        <button
          type="button"
          className="read-more"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
    </>
  );
}

function App() {
  const [filter, setFilter] = useState("All");
  const [certificate, setCertificate] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!certificate) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modalCloseRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCertificate(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [certificate]);
  const categories = ["All", "AI / ML", "Data", "Machine Learning", "Web"];
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject")));
    const body = encodeURIComponent(
      `From: ${data.get("name")} (${data.get("email")})\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return (
    <>
      <AmbientEffects />
      <Navbar />
      <main>
        <section id="home" className="hero page-container">
          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="hero-dots dots-top" aria-hidden="true" />
            <div className="hero-dots dots-bottom" aria-hidden="true" />
            <div className="hero-oval" aria-hidden="true" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-cross">✦</div>
            <svg className="hero-swoop" viewBox="0 0 220 70" aria-hidden="true">
              <path d="M4 57C49 25 78 13 113 12L84 42 150 20" />
            </svg>
            <div className="portrait-wrap">
              <img
                src="/images/profileRemoveBackground.png"
                alt="Portrait of Shubham Sonawane"
                width="1024"
                height="1536"
                fetchPriority="high"
              />
            </div>
            <div className="hero-circuit" aria-hidden="true">
              <BrainCircuit />
            </div>
          </motion.div>
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.12 }}
          >
            <motion.div className="hello" variants={reveal}>
              <span>●</span> Welcome to my Portfolio 👋
            </motion.div>
            <motion.h1 className="hero-title" variants={reveal}>
              <span className="hero-heading-hello">Hello, I am</span>
              <TypingText />
            </motion.h1>
            <motion.p variants={reveal}>
              I'm Shubham Sonawane, a Machine Learning & Data Science Engineer.
              I turn complex data and ideas into useful, reliable products with
              Python, analytics, and thoughtful software.
            </motion.p>
            <motion.div className="hero-actions" variants={reveal}>
              <a className="button primary" href="#projects">
                <Code2 /> Explore My Work <ArrowUpRight />
              </a>
              <a className="button ghost" href="#contact">
                Let's Talk <ArrowUpRight />
              </a>
            </motion.div>
          </motion.div>
        </section>

        <motion.section
          id="about"
          className="section page-container"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
        >
          <div className="about-grid">
            <div>
              <SectionHeading
                label="ABOUT ME"
                title="PASSIONATE ABOUT AI,"
                accent="DATA & INNOVATION"
              />
              <p className="lead">
                I'm a third-year Artificial Intelligence and Data Science
                engineering student at Zeal College of Engineering & Research,
                Pune, with a CGPA of 8.65/10.
              </p>
              <p>
                {personal.summary} I enjoy exploring Machine Learning,
                developing AI-powered applications and working with data to
                solve practical problems. I am also interested in hackathons,
                practical engineering projects and learning new technologies.
              </p>
              <a className="button ghost small" href="#projects">
                EXPLORE MY WORK <ArrowUpRight />
              </a>
            </div>
            <div className="stats-grid">
              {[
                {
                  icon: BrainCircuit,
                  t: "AI, Machine Learning & Data Science",
                  d: "Core career focus",
                },
                {
                  icon: BarChart3,
                  t: "Data Science",
                  d: "Analysis & visualization",
                },
                {
                  icon: BriefcaseBusiness,
                  t: "Practical Projects",
                  d: "Learning through building",
                },
                {
                  icon: GraduationCap,
                  t: "Engineering Student",
                  d: "AI & Data Science · CGPA 8.65",
                },
              ].map((s, i) => (
                <motion.article
                  className="stat-card"
                  key={s.t}
                  variants={reveal}
                  transition={{ delay: i * 0.08 }}
                >
                  <s.icon />
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        <section id="services" className="section page-container">
          <SectionHeading
            label="MY EXPERTISE"
            title="WHAT I LOVE TO"
            accent="BUILD"
          />
          <div className="card-grid">
            {[
              {
                icon: BrainCircuit,
                t: "ARTIFICIAL INTELLIGENCE & MACHINE LEARNING",
                d: "Building intelligent applications, predictive models and machine learning solutions.",
                tags: [
                  "Machine Learning",
                  "Predictive Modelling",
                  "Classification",
                  "Regression",
                  "Model Evaluation",
                ],
              },
              {
                icon: BarChart3,
                t: "DATA SCIENCE & ANALYTICS",
                d: "Transforming raw datasets into meaningful insights through analysis and visualization.",
                tags: [
                  "Python",
                  "Pandas",
                  "NumPy",
                  "EDA",
                  "Data Visualization",
                  "Statistics",
                ],
              },
              {
                icon: Sparkles,
                t: "GENERATIVE AI & AUTOMATION",
                d: "Exploring AI-powered applications, intelligent automation and generative AI integrations.",
                tags: [
                  "Generative AI",
                  "Prompt Engineering",
                  "AI Integration",
                  "Workflow Automation",
                ],
              },
              {
                icon: Code2,
                t: "PYTHON & SOFTWARE DEVELOPMENT",
                d: "Developing practical applications and connecting software systems with databases and APIs.",
                tags: [
                  "Python",
                  "API Integration",
                  "SQL",
                  "Database Integration",
                  "Backend Fundamentals",
                ],
              },
            ].map((s, i) => (
              <motion.article
                className="service-card"
                key={s.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="card-icon">
                  <s.icon />
                </div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="skills" className="section page-container">
          <SectionHeading
            label="MY TECHNICAL EXPERTISE"
            title="EXPLORE MY SKILLS &"
            accent="EXPERIENCE"
          />
          <div className="skills-grid">
            {skillGroups.map((g, i) => (
              <motion.article
                className="skill-card"
                key={g.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <h3>{g.title}</h3>
                <div>
                  {g.skills.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="section page-container">
          <SectionHeading
            label="SELECTED WORK"
            title="MY FEATURED"
            accent="PROJECTS"
          />
          <div className="filters">
            {categories.map((c) => (
              <button
                className={filter === c ? "active" : ""}
                key={c}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <motion.div className="projects-grid" layout>
            {visible.map((p) => (
              <motion.article
                layout
                className={`project-card ${p.featured ? "featured" : ""}`}
                key={p.name}
              >
                <div className="project-image">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={`${p.name} preview`}
                      loading="lazy"
                      width="1280"
                      height="720"
                    />
                  ) : (
                    <div className="project-placeholder">
                      <BrainCircuit />
                      <span>{p.name}</span>
                    </div>
                  )}
                </div>
                <div className="project-info">
                  <div className="project-meta">
                    <span>{p.category}</span>
                    {p.status && <b>{p.status}</b>}
                  </div>
                  <h3>{p.name}</h3>
                  <ExpandableText text={p.description} />
                  <div className="tags">
                    {p.technologies.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer">
                        <GitHubMark /> GitHub
                      </a>
                    )}{" "}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer">
                        <ExternalLink /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section id="experience" className="section page-container">
          <SectionHeading
            label="MY JOURNEY"
            title="MY PROFESSIONAL"
            accent="EXPERIENCE"
          />
          <div className="timeline">
            {experience.map((e, i) => (
              <motion.article
                key={e.organization}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="timeline-dot">{i + 1}</span>
                <div className="exp-card">
                  <span>{e.duration}</span>
                  <h3>{e.role}</h3>
                  <h4>{e.organization}</h4>
                  <ExpandableText text={e.description} />
                  <div className="tags">
                    {e.skills.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  {e.certificate && (
                    <button onClick={() => setCertificate(e.certificate!)}>
                      VIEW CERTIFICATE <Award />
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="education" className="section page-container">
          <SectionHeading
            label="ACADEMIC BACKGROUND"
            title="MY"
            accent="EDUCATION"
          />
          <div className="education-grid">
            {education.map((e, i) => (
              <motion.article
                className="education-card"
                key={e.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="card-icon">
                  <GraduationCap />
                </div>
                <span>{e.duration}</span>
                <h3>{e.degree}</h3>
                <h4>{e.institution}</h4>
                <p>{e.location}</p>
                {e.score && <strong>{e.score}</strong>}
              </motion.article>
            ))}
          </div>
        </section>

        <section id="achievements" className="section page-container">
          <SectionHeading
            label="RECOGNITION"
            title="ACHIEVEMENTS &"
            accent="CERTIFICATIONS"
          />
          <div className="achievement-grid">
            {achievements.map((a, i) => (
              <motion.article
                className="achievement-card"
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Award />
                <h3>{a.title}</h3>
                <p>{a.description}</p>
              </motion.article>
            ))}
          </div>
          <div className="certificate-grid">
            {certifications.map((c) =>
              c.image ? (
                <article className="certificate-card" key={c.title}>
                  <button onClick={() => setCertificate(c.image!)}>
                    <img
                      src={c.image}
                      alt={`${c.title} certificate`}
                      loading="lazy"
                      width="640"
                      height="420"
                    />
                    <span>
                      VIEW CERTIFICATE <ArrowUpRight />
                    </span>
                  </button>
                  <h3>{c.title}</h3>
                </article>
              ) : (
                <article
                  className="certificate-card text-card"
                  key={c.title}
                >
                  <BadgeCheck />
                  <h3>{c.title}</h3>
                  <span>Certificate on request</span>
                </article>
              ),
            )}
          </div>
        </section>

        <section className="section highlights page-container">
          <SectionHeading
            label="PROJECT HIGHLIGHTS"
            title="BUILDING THROUGH"
            accent="PRACTICAL EXPERIENCE"
          />
          <div className="highlight-grid">
            {[
              {
                n: "01",
                t: "Independent Project Delivery",
                d: "Delivered my first independent client website for G.A. Palve & Company with custom domain and SEO.",
              },
              {
                n: "02",
                t: "Hackathon Development",
                d: "Selected among the Top 45 teams in the SIH Internal Hackathon 2026.",
              },
              {
                n: "03",
                t: "AI-Based Applications",
                d: "Built AI-powered apps integrating OCR, LLMs and database-driven workflows.",
              },
              {
                n: "04",
                t: "Continuous Learning",
                d: "Building hands-on skills through five internships, training and engineering projects.",
              },
            ].map((h) => (
              <article key={h.n}>
                <span>{h.n}</span>
                <h3>{h.t}</h3>
                <p>{h.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section page-container">
          <div className="contact-grid">
            <div>
              <SectionHeading
                label="GET IN TOUCH"
                title="LET'S BUILD SOMETHING"
                accent="AMAZING TOGETHER"
              />
              <p className="lead">
                Have an idea, project or opportunity? I'd love to connect and
                explore how we can build something meaningful together.
              </p>
              <div className="contact-list">
                <a href={`mailto:${personal.email}`}>
                  <Mail />
                  <span>
                    <small>EMAIL</small>
                    {personal.email}
                  </span>
                </a>
                <a href={`tel:${personal.phone.replace(/\s/g, "")}`}>
                  <Phone />
                  <span>
                    <small>PHONE</small>
                    {personal.phone}
                  </span>
                </a>
                <a href={personal.linkedin} target="_blank" rel="noreferrer">
                  <LinkedInMark />
                  <span>
                    <small>LINKEDIN</small>Shubham Sonawane
                  </span>
                </a>
                <a href={personal.github} target="_blank" rel="noreferrer">
                  <GitHubMark />
                  <span>
                    <small>GITHUB</small>View profile
                  </span>
                </a>
                <a
                  href={personal.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Instagram />
                  <span>
                    <small>INSTAGRAM</small>@_shubhhzx_77
                  </span>
                </a>
                <div>
                  <MapPin />
                  <span>
                    <small>LOCATION</small>
                    {personal.location}
                  </span>
                </div>
              </div>
            </div>
            <form onSubmit={submit}>
              <label>
                Full Name
                <input name="name" required placeholder="Your name" />
              </label>
              <label>
                Email Address
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Subject
                <input
                  name="subject"
                  required
                  placeholder="Project or opportunity"
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your idea"
                />
              </label>
              <button className="button primary" type="submit">
                SUBMIT MESSAGE <ArrowUpRight />
              </button>
              {sent && (
                <p className="form-status">
                  Your email application should open with the message ready to
                  send.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>
      <footer className="page-container">
        <button
          className="footer-thanks"
          onClick={() =>
            document
              .getElementById("home")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Thanks for stopping by — let’s make something meaningful together!
        </button>
        <p className="footer-tagline">
          Machine Learning & Data Science Engineer
        </p>
        <div className="footer-socials">
          <a href={personal.linkedin} aria-label="LinkedIn">
            <LinkedInMark />
          </a>
          <a href={personal.github} aria-label="GitHub">
            <GitHubMark />
          </a>
          <a
            href={personal.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Instagram />
          </a>
          <a href={`mailto:${personal.email}`} aria-label="Email">
            <Mail />
          </a>
        </div>
        <small className="footer-copyright">
          © {new Date().getFullYear()} Shubham Sonawane
        </small>
      </footer>
      <AnimatePresence>
        {certificate && (
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Certificate preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCertificate(null)}
          >
            <button
              ref={modalCloseRef}
              aria-label="Close certificate"
              onClick={() => setCertificate(null)}
              type="button"
            >
              <X />
            </button>
            <motion.img
              src={certificate}
              alt="Certificate preview"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={(event) => event.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
export default App;
