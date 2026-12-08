import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BrainCircuit,
  Mail,
  Menu,
  MapPin,
  X,
  Code2,
  Sparkles,
  BarChart3,
  GraduationCap,
  Phone,
} from "lucide-react";
import {
  personal,
  education,
  achievements,
} from "./data/personal";
import { skillGroups } from "./data/skills";
import { experience } from "./data/experience";
import ProjectsSection from "./components/sections/ProjectsSection";
import AboutStory from "./components/sections/AboutStory";
import WelcomeIntro from "./components/WelcomeIntro";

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
  "Contact",
  "Resume",
];

function Navbar({
  onNavigate,
  forceVisible = false,
}: {
  onNavigate: (name: string) => void;
  forceVisible?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const pointerNearTop = useRef(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;

      const panel = menuPanelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    window.requestAnimationFrame(() => {
      menuPanelRef.current
        ?.querySelector<HTMLElement>("button, a")
        ?.focus();
    });
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      menuButton?.focus();
    };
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
  useEffect(() => {
    if (forceVisible || open) {
      setHidden(false);
      lastScrollY.current = window.scrollY;
      return;
    }

    lastScrollY.current = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const delta = y - lastScrollY.current;
        lastScrollY.current = y;
        if (y <= 8 || pointerNearTop.current) setHidden(false);
        else if (delta > 6) setHidden(true);
        else if (delta < -6) setHidden(false);
      });
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const nearTop = event.clientY <= 72;
      pointerNearTop.current = nearTop;
      if (nearTop) setHidden(false);
    };
    const onFocusIn = () => setHidden(false);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("focusin", onFocusIn);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [forceVisible, open]);
  const go = (name: string) => {
    setOpen(false);
    onNavigate(name);
  };
  return (
    <>
      <header className={`nav page-container${hidden ? " is-hidden" : ""}`}>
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
          ref={menuButtonRef}
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="mobile-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              className="menu-backdrop"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              id="mobile-navigation"
              ref={menuPanelRef}
              className="menu-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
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
          </>
        )}
      </AnimatePresence>
    </>
  );
}

const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
function handleCardPointerMove(event: ReactPointerEvent<HTMLElement>) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  event.currentTarget.style.setProperty("--card-tilt-x", `${y * -4}deg`);
  event.currentTarget.style.setProperty("--card-tilt-y", `${x * 5}deg`);
  event.currentTarget.style.setProperty("--card-lift", "-7px");
}
function resetCardTilt(event: ReactPointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--card-tilt-x", "0deg");
  event.currentTarget.style.setProperty("--card-tilt-y", "0deg");
  event.currentTarget.style.setProperty("--card-lift", "0px");
}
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

function ExperienceCard({
  item,
  onOpenCertificate,
}: {
  item: (typeof experience)[number];
  onOpenCertificate: (certificate: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={`exp-card${expanded ? " is-expanded" : ""}`}>
      <div className="exp-content">
        <span>{item.duration}</span>
        <h3>{item.role}</h3>
        <h4>{item.organization}</h4>
        <p className={`exp-description${expanded ? " is-expanded" : ""}`}>
          {item.description}
        </p>
        {expanded && (
          <div className="tags">
            {item.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        )}
        <button
          type="button"
          className="showcase-readmore"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      </div>
      {expanded && item.certificate && (
        <button
          className="exp-certificate-button"
          onClick={() => onOpenCertificate(item.certificate!)}
          aria-label={`Open ${item.organization} certificate`}
        >
          <img
            src={item.certificate}
            alt={`${item.organization} experience certificate`}
            loading="lazy"
            width="320"
            height="220"
          />
          <span>VIEW CERTIFICATE <Award /></span>
        </button>
      )}
    </div>
  );
}

function App() {
  const [certificate, setCertificate] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [introEntered, setIntroEntered] = useState(false);
  const [pendingTarget, setPendingTarget] = useState<string | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const enterPortfolio = useCallback(() => setIntroEntered(true), []);
  const navigate = useCallback(
    (name: string) => {
      const target = name.toLowerCase();
      if (!introEntered) {
        setPendingTarget(target);
        enterPortfolio();
        return;
      }
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    },
    [enterPortfolio, introEntered],
  );
  const handleIntroExitComplete = useCallback(() => {
    if (!pendingTarget) return;
    const target = pendingTarget;
    setPendingTarget(null);
    window.requestAnimationFrame(() =>
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" }),
    );
  }, [pendingTarget]);
  useEffect(() => {
    if (!certificate) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    modalCloseRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCertificate(null);
        return;
      }
      if (event.key !== "Tab") return;
      const modal = modalCloseRef.current?.closest<HTMLElement>(".modal");
      if (!modal) return;
      const focusable = Array.from(
        modal.querySelectorAll<HTMLElement>("button, a[href], [tabindex]:not([tabindex='-1'])"),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      previouslyFocused?.focus();
    };
  }, [certificate]);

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
      <Navbar onNavigate={navigate} forceVisible={!introEntered} />
      <div
        className={`portfolio-shell${introEntered ? " is-revealed" : ""}`}
        inert={!introEntered ? true : undefined}
      >
        <main>
        <section
          id="home"
          ref={heroRef}
          className="hero page-container"
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const rect = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            event.currentTarget.style.setProperty("--hero-x", `${x * 10}px`);
            event.currentTarget.style.setProperty("--hero-y", `${y * 8}px`);
          }}
          onPointerLeave={(event) => {
            event.currentTarget.style.setProperty("--hero-x", "0px");
            event.currentTarget.style.setProperty("--hero-y", "0px");
          }}
        >
          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={
              introEntered
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.96, y: 18 }
            }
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
            animate={introEntered ? "visible" : "hidden"}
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

        <AboutStory
          summary={personal.summary}
          onCardPointerMove={handleCardPointerMove}
          onCardPointerLeave={resetCardTilt}
        />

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
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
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
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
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

        <ProjectsSection />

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
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
              >
                <span className="timeline-dot">{i + 1}</span>
                <ExperienceCard
                  item={e}
                  onOpenCertificate={setCertificate}
                />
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
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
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
            title="MY"
            accent="ACHIEVEMENTS"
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
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
              >
                <Award />
                <h3>{a.title}</h3>
                <p>{a.description}</p>
              </motion.article>
            ))}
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
          <SectionHeading
            label="GET IN TOUCH"
            title="LET'S BUILD SOMETHING"
            accent="AMAZING TOGETHER"
          />
          <div className="contact-grid">
            <div>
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
      </div>
      <AnimatePresence onExitComplete={handleIntroExitComplete}>
        {!introEntered && <WelcomeIntro onEnter={enterPortfolio} />}
      </AnimatePresence>
    </>
  );
}
export default App;
