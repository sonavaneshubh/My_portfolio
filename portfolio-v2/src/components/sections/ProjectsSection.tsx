import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  ExternalLink,
} from "lucide-react";
import { projects, type Project } from "../../data/projects";

const categories = ["All", "AI / ML", "Data", "Machine Learning", "Web"];

const pad = (value: number) => String(value).padStart(2, "0");

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function ProjectDetails({
  text,
  interactive,
  expanded,
  onToggle,
  children,
}: {
  text: string;
  interactive: boolean;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <>
      <p className="showcase-desc">{text}</p>
      {expanded && <div className="showcase-details">{children}</div>}
      <button
        type="button"
        className="showcase-readmore"
        tabIndex={interactive ? undefined : -1}
        onClick={onToggle}
        aria-expanded={expanded}
      >
        {expanded ? "Read less" : "Read more"}
      </button>
    </>
  );
}

type ShowcaseSlideProps = {
  project: Project;
  index: number;
  active: boolean;
  tiltEnabled: boolean;
  interactive: boolean;
};

function ShowcaseSlide({
  project,
  index,
  active,
  tiltEnabled,
  interactive,
}: ShowcaseSlideProps) {
  const [detailsExpanded, setDetailsExpanded] = useState(false);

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
    <div
      className={`showcase-slide${active ? " is-active" : ""}`}
      aria-roledescription="slide"
      aria-label={`${index + 1}: ${project.name}`}
    >
      <article
        className={`showcase-card${detailsExpanded ? " is-expanded" : ""}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
      >
        <div className="showcase-media">
          {project.image ? (
            <img
              src={project.image}
              alt={interactive ? `${project.name} preview` : ""}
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
          <h3>{project.name}</h3>
          <ProjectDetails
            text={project.description}
            interactive={interactive}
            expanded={detailsExpanded}
            onToggle={() => setDetailsExpanded((value) => !value)}
          >
            <div className="showcase-meta">
              <span className="showcase-category">{project.category}</span>
              {project.status && (
                <span className="showcase-status">{project.status}</span>
              )}
            </div>
            <p className="showcase-full-desc">{project.description}</p>
            <div className="showcase-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
            <div className="showcase-links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={interactive ? undefined : -1}
                >
                  <GitHubIcon /> GitHub
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="showcase-live"
                  tabIndex={interactive ? undefined : -1}
                >
                  <ExternalLink /> View live <ArrowUpRight />
                </a>
              )}
            </div>
          </ProjectDetails>
        </div>
      </article>
    </div>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef<number | null>(null);
  const resumeTimer = useRef<number | null>(null);
  const autoIndexRef = useRef(0);

  const prefersReducedMotion = Boolean(useReducedMotion());

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );
  const total = visible.length;
  const safeIndex = Math.min(activeIndex, Math.max(total - 1, 0));
  const pauseGallery = () => {
    if (resumeTimer.current !== null) {
      window.clearTimeout(resumeTimer.current);
      resumeTimer.current = null;
    }
    setGalleryPaused(true);
  };
  const resumeGallery = (delay = 0) => {
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    if (!delay) {
      resumeTimer.current = null;
      setGalleryPaused(false);
      return;
    }
    resumeTimer.current = window.setTimeout(() => {
      resumeTimer.current = null;
      setGalleryPaused(false);
    }, delay);
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    const firstGroup = firstGroupRef.current;
    if (!viewport || !firstGroup || prefersReducedMotion || galleryPaused || total <= 1) return;

    let timer = 0;
    let frame: number | null = null;
    let cancelled = false;
    autoIndexRef.current = Math.min(autoIndexRef.current, total - 1);

    const scheduleNext = () => {
      timer = window.setTimeout(advance, 3000);
    };

    const advance = () => {
      if (cancelled) return;

      const nextIndex = (autoIndexRef.current + 1) % total;
      const groups = railRef.current?.querySelectorAll<HTMLElement>(".showcase-group");
      const targetGroup = nextIndex === 0 ? groups?.[1] : firstGroup;
      const targetSlide = targetGroup?.querySelectorAll<HTMLElement>(".showcase-slide")[nextIndex];
      if (!targetSlide) {
        scheduleNext();
        return;
      }

      const viewportRect = viewport.getBoundingClientRect();
      const slideRect = targetSlide.getBoundingClientRect();
      const start = viewport.scrollLeft;
      const target =
        start +
        slideRect.left -
        viewportRect.left -
        (viewport.clientWidth - slideRect.width) / 2;
      const loopWidth = firstGroup.getBoundingClientRect().width;
      let startTime: number | null = null;

      const animate = (time: number) => {
        if (cancelled) return;
        if (startTime === null) startTime = time;
        const progress = Math.min((time - startTime) / 700, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        viewport.scrollLeft = start + (target - start) * eased;

        if (progress < 1) {
          frame = window.requestAnimationFrame(animate);
          return;
        }

        if (nextIndex === 0) {
          viewport.scrollLeft -= loopWidth;
        }
        autoIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
        scheduleNext();
      };

      frame = window.requestAnimationFrame(animate);
    };

    scheduleNext();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [galleryPaused, prefersReducedMotion, total]);

  useEffect(
    () => () => {
      if (scrollFrame.current !== null) {
        cancelAnimationFrame(scrollFrame.current);
      }
      if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    },
    [],
  );

  const goTo = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(total - 1, index));
      const viewport = viewportRef.current;
      const slides =
        firstGroupRef.current?.querySelectorAll<HTMLElement>(".showcase-slide");
      const slide = slides?.[next];
      if (!viewport || !slide) return;

      const viewportRect = viewport.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const left =
        viewport.scrollLeft +
        slideRect.left -
        viewportRect.left -
        (viewport.clientWidth - slideRect.width) / 2;
      viewport.scrollTo({
        left,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      autoIndexRef.current = next;
      setActiveIndex(next);
    },
    [prefersReducedMotion, total],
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
      goTo(total - 1);
    }
  };

  const handleScroll = useCallback(() => {
    if (scrollFrame.current !== null) return;

    scrollFrame.current = requestAnimationFrame(() => {
      scrollFrame.current = null;
      const viewport = viewportRef.current;
      const firstGroup = firstGroupRef.current;
      if (!viewport || !firstGroup || total === 0) return;

      const slides = Array.from(
        railRef.current?.querySelectorAll<HTMLElement>(".showcase-slide") ?? [],
      );
      const center = viewport.clientWidth / 2;
      let closest = 0;
      let best = Number.POSITIVE_INFINITY;

      slides.forEach((slide, index) => {
        const rect = slide.getBoundingClientRect();
        const slideCenter = rect.left - viewport.getBoundingClientRect().left + rect.width / 2;
        const difference = Math.abs(slideCenter - center);
        if (difference < best) {
          best = difference;
          closest = index % total;
        }
      });

      autoIndexRef.current = closest;
      setActiveIndex((current) => (current === closest ? current : closest));
    });
  }, [total]);

  const changeFilter = (category: string) => {
    setFilter(category);
    setActiveIndex(0);
    autoIndexRef.current = 0;
    const viewport = viewportRef.current;
    if (viewport) viewport.scrollTo({ left: 0, behavior: "auto" });
  };

  return (
    <section
      id="projects"
      className={`project-showcase${prefersReducedMotion ? " is-static" : " is-3d"}`}
      aria-labelledby="projects-heading"
    >
      <div className="page-container project-showcase-heading">
        <div className="section-heading project-showcase-title">
          <span>SELECTED WORK</span>
          <h2 id="projects-heading">
            MY FEATURED <em>PROJECTS</em>
          </h2>
        </div>
        <div
          className="project-filters-marquee"
          role="group"
          aria-label="Filter projects by category"
        >
          <div className="project-filters-track">
            {[0, 1].map((copy) => (
              <div
                className="filters project-filters project-filter-group"
                role={copy === 0 ? "group" : undefined}
                aria-label={copy === 0 ? "Project categories" : undefined}
                aria-hidden={copy === 1 ? true : undefined}
                key={copy}
              >
                {categories.map((category) => (
                  <button
                    type="button"
                    className={filter === category ? "active" : ""}
                    aria-pressed={filter === category}
                    tabIndex={copy === 1 ? -1 : undefined}
                    key={`${category}-${copy}`}
                    onClick={() => changeFilter(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="project-showcase-track">
        <div className="showcase-sticky">
          <div className="showcase-ambient" aria-hidden="true" />

          <div
            className={`showcase-viewport is-scrollable${!prefersReducedMotion && !galleryPaused ? " is-autoplaying" : ""}`}
            ref={viewportRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured projects"
            tabIndex={0}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            onMouseEnter={pauseGallery}
            onMouseLeave={() => resumeGallery()}
            onFocus={pauseGallery}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                resumeGallery();
              }
            }}
            onTouchStart={pauseGallery}
            onTouchEnd={() => resumeGallery(900)}
            onTouchCancel={() => resumeGallery(900)}
          >
            <div className="showcase-rail" ref={railRef}>
              {[0, 1].map((copy) => (
                <div
                  className="showcase-group"
                  aria-hidden={copy === 1 ? true : undefined}
                  key={copy}
                  ref={copy === 0 ? firstGroupRef : undefined}
                >
                  {visible.map((project, index) => (
                    <ShowcaseSlide
                      key={`${project.name}-${copy}`}
                      project={project}
                      index={index}
                      active={safeIndex === index}
                      tiltEnabled={!prefersReducedMotion}
                      interactive={copy === 0}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="showcase-controls page-container">
            <p className="showcase-hint">
              Hover or focus to pause · swipe to explore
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
