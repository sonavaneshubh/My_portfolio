import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ExternalLink,
} from "lucide-react";
import { projects, type Project } from "../../data/projects";

const categories = ["All", "AI / ML", "Data", "Machine Learning", "Web"];

const pad = (value: number) => String(value).padStart(2, "0");

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia(query).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function ProjectDescription({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const check = () => {
      if (!expanded) setOverflowing(element.scrollHeight > element.clientHeight + 1);
    };

    check();
    const observer = new ResizeObserver(check);
    observer.observe(element);
    window.addEventListener("resize", check);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", check);
    };
  }, [text, expanded]);

  return (
    <>
      <p ref={ref} className={`showcase-desc${expanded ? " is-open" : ""}`}>
        {text}
      </p>
      {(overflowing || expanded) && (
        <button
          type="button"
          className="showcase-readmore"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
    </>
  );
}

type ShowcaseSlideProps = {
  project: Project;
  index: number;
  total: number;
  active: boolean;
  scrollYProgress: MotionValue<number>;
  motionEnabled: boolean;
  tiltEnabled: boolean;
};

function ShowcaseSlide({
  project,
  index,
  total,
  active,
  scrollYProgress,
  motionEnabled,
  tiltEnabled,
}: ShowcaseSlideProps) {
  const offset = useTransform(scrollYProgress, (progress) => {
    if (!motionEnabled || total <= 1) return 0;
    return index - progress * (total - 1);
  });
  const rotateY = useTransform(
    offset,
    (value) => `${Math.max(-2.5, Math.min(2.5, value)) * -5.5}deg`,
  );
  const depth = useTransform(
    offset,
    (value) => -Math.min(2.5, Math.abs(value)) * 92,
  );
  const rise = useTransform(
    offset,
    (value) => Math.min(2.5, Math.abs(value)) * 10,
  );
  const scale = useTransform(
    offset,
    (value) => 1 - Math.min(2.5, Math.abs(value)) * 0.042,
  );
  const opacity = useTransform(
    offset,
    (value) => 1 - Math.min(2.5, Math.abs(value)) * 0.15,
  );

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!tiltEnabled || event.pointerType !== "mouse") return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.setProperty("--card-ry", `${x * 5}deg`);
    card.style.setProperty("--card-rx", `${y * -5}deg`);
    card.style.setProperty("--card-lift", "-10px");
  };

  const resetTilt = (event: ReactPointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    card.style.setProperty("--card-ry", "0deg");
    card.style.setProperty("--card-rx", "0deg");
    card.style.setProperty("--card-lift", "0px");
  };

  return (
    <motion.div
      className={`showcase-slide${active ? " is-active" : ""}`}
      style={
        motionEnabled ? { rotateY, z: depth, y: rise, scale, opacity } : undefined
      }
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}: ${project.name}`}
    >
      <article
        className="showcase-card"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
      >
        <div className="showcase-media">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.name} preview`}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              width="1672"
              height="941"
              sizes="(max-width: 900px) 86vw, 62vw"
            />
          ) : (
            <div className="showcase-placeholder">
              <BrainCircuit />
              <span>{project.name}</span>
            </div>
          )}
          <span className="showcase-index" aria-hidden="true">
            {pad(index + 1)}
          </span>
        </div>

        <div className="showcase-body">
          <div className="showcase-meta">
            <span className="showcase-category">{project.category}</span>
            {project.status && (
              <span className="showcase-status">{project.status}</span>
            )}
          </div>
          <h3>{project.name}</h3>
          <ProjectDescription text={project.description} />
          <div className="showcase-tags">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          <div className="showcase-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer">
                <GitHubIcon /> GitHub
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="showcase-live"
              >
                <ExternalLink /> View live <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [distance, setDistance] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef<number | null>(null);

  const isCompact = useMediaQuery("(max-width: 900px)");
  const prefersReducedMotion = Boolean(useReducedMotion());
  const motionEnabled = !isCompact && !prefersReducedMotion;
  const interactiveScroll = !motionEnabled;

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );
  const total = visible.length;
  const steps = Math.max(total - 1, 0);
  const safeIndex = Math.min(activeIndex, Math.max(total - 1, 0));

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!motionEnabled) return;
    const next =
      steps === 0
        ? 0
        : Math.max(0, Math.min(steps, Math.round(progress * steps)));
    setActiveIndex((current) => (current === next ? current : next));
  });

  useEffect(() => {
    const rail = railRef.current;
    const viewport = viewportRef.current;
    if (!rail || !viewport) return;

    let frame = 0;
    const measure = () => {
      const slides = rail.querySelectorAll<HTMLElement>(".showcase-slide");
      const last = slides[slides.length - 1];
      if (!last) {
        setDistance(0);
        return;
      }

      const next = Math.max(
        0,
        last.offsetLeft +
          last.offsetWidth / 2 -
          viewport.clientWidth / 2,
      );
      setDistance((current) => (Math.abs(current - next) < 0.5 ? current : next));
    };

    measure();
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    observer.observe(rail);
    observer.observe(viewport);
    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [total, isCompact]);

  useEffect(
    () => () => {
      if (scrollFrame.current !== null) {
        cancelAnimationFrame(scrollFrame.current);
      }
    },
    [],
  );

  const goTo = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(steps, index));

      if (interactiveScroll) {
        const viewport = viewportRef.current;
        const slide =
          viewport?.querySelectorAll<HTMLElement>(".showcase-slide")[next];
        if (!viewport || !slide) return;

        const left =
          slide.offsetLeft - (viewport.clientWidth - slide.offsetWidth) / 2;
        viewport.scrollTo({
          left,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        setActiveIndex(next);
        return;
      }

      const track = trackRef.current;
      if (!track) return;

      const maxScroll = Math.max(0, track.offsetHeight - window.innerHeight);
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const progress = steps === 0 ? 0 : next / steps;

      window.scrollTo({
        top: trackTop + maxScroll * progress,
        behavior: "smooth",
      });
    },
    [interactiveScroll, prefersReducedMotion, steps],
  );

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a, button, input, textarea, select")) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(safeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(safeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(steps);
    }
  };

  const handleScroll = useCallback(() => {
    if (!interactiveScroll || scrollFrame.current !== null) return;

    scrollFrame.current = requestAnimationFrame(() => {
      scrollFrame.current = null;
      const viewport = viewportRef.current;
      if (!viewport) return;

      const slides = Array.from(
        viewport.querySelectorAll<HTMLElement>(".showcase-slide"),
      );
      const center = viewport.scrollLeft + viewport.clientWidth / 2;
      let closest = 0;
      let best = Number.POSITIVE_INFINITY;

      slides.forEach((slide, index) => {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const difference = Math.abs(slideCenter - center);
        if (difference < best) {
          best = difference;
          closest = index;
        }
      });

      setActiveIndex((current) => (current === closest ? current : closest));
    });
  }, [interactiveScroll]);

  const changeFilter = (category: string) => {
    setFilter(category);
    setActiveIndex(0);
    const viewport = viewportRef.current;
    if (viewport) viewport.scrollTo({ left: 0, behavior: "auto" });
  };

  const trackStyle = {
    "--showcase-steps": String(steps),
  } as CSSProperties;

  return (
    <section
      id="projects"
      className={`project-showcase${motionEnabled ? " is-3d" : " is-static"}`}
      aria-labelledby="projects-heading"
    >
      <div className="page-container project-showcase-heading">
        <div className="section-heading">
          <span>SELECTED WORK</span>
          <h2 id="projects-heading">
            MY FEATURED <em>PROJECTS</em>
          </h2>
        </div>
        <div
          className="filters project-filters"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => (
            <button
              type="button"
              className={filter === category ? "active" : ""}
              aria-pressed={filter === category}
              key={category}
              onClick={() => changeFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div
        className="project-showcase-track"
        ref={trackRef}
        style={trackStyle}
      >
        <div className="showcase-sticky">
          <div className="showcase-ambient" aria-hidden="true" />

          <div
            className={`showcase-viewport${interactiveScroll ? " is-scrollable" : ""}`}
            ref={viewportRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured projects"
            tabIndex={0}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
          >
            <motion.div
              className="showcase-rail"
              ref={railRef}
              style={motionEnabled ? { x } : undefined}
            >
              {visible.map((project, index) => (
                <ShowcaseSlide
                  key={project.name}
                  project={project}
                  index={index}
                  total={total}
                  active={safeIndex === index}
                  scrollYProgress={scrollYProgress}
                  motionEnabled={motionEnabled}
                  tiltEnabled={!isCompact && !prefersReducedMotion}
                />
              ))}
            </motion.div>
          </div>

          <div className="showcase-controls page-container">
            <div className="showcase-controls-left">
              <div className="showcase-nav">
                <button
                  type="button"
                  onClick={() => goTo(safeIndex - 1)}
                  disabled={safeIndex === 0}
                  aria-label="Previous project"
                >
                  <ArrowLeft />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(safeIndex + 1)}
                  disabled={safeIndex >= total - 1}
                  aria-label="Next project"
                >
                  <ArrowRight />
                </button>
              </div>
              <div className="showcase-count" aria-hidden="true">
                <em>{pad(safeIndex + 1)}</em>
                <span>/</span>
                {pad(total)}
              </div>
            </div>

            <div className="showcase-progress" aria-hidden="true">
              <span
                style={{
                  width: `${total <= 1 ? 100 : ((safeIndex + 1) / total) * 100}%`,
                }}
              />
            </div>

            <p className="showcase-hint">
              {isCompact ? "Swipe to explore" : "Scroll to explore"}
              <ArrowRight />
            </p>
          </div>

          <p className="sr-only" aria-live="polite">
            {visible[safeIndex] ? `Showing ${visible[safeIndex].name}` : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
