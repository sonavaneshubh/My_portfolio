import { useEffect, useRef, useState } from "react";
import type {
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import type { MotionValue } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

const storyStats = [
  {
    icon: BrainCircuit,
    title: "AI, Machine Learning & Data Science",
    description: "Core career focus",
  },
  {
    icon: BarChart3,
    title: "Data Science",
    description: "Analysis & visualization",
  },
  {
    icon: BriefcaseBusiness,
    title: "Practical Projects",
    description: "Learning through building",
  },
  {
    icon: GraduationCap,
    title: "Engineering Student",
    description: "AI & Data Science · CGPA 8.65",
  },
];

function useSectionProgress(targetRef: React.RefObject<HTMLElement | null>) {
  const progress = useMotionValue(0);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const target = targetRef.current;
      if (!target) return;

      const scrollDistance = target.offsetHeight - window.innerHeight;
      const nextProgress =
        scrollDistance > 0
          ? Math.min(
              Math.max(-target.getBoundingClientRect().top / scrollDistance, 0),
              1,
            )
          : 0;
      progress.set(nextProgress);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [progress, targetRef]);

  return progress;
}

function SectionHeading() {
  return (
    <div className="section-heading about-story-heading">
      <span>ABOUT ME</span>
      <h2 id="about-heading">
        PASSIONATE ABOUT AI,{" "}
        <br className="about-story-heading-break" />
        <em>DATA &amp; INNOVATION</em>
      </h2>
    </div>
  );
}

function StoryReveal({
  progress,
  start,
  end,
  reduced,
  className,
  children,
}: {
  progress: MotionValue<number>;
  start: number;
  end: number;
  reduced: boolean;
  className?: string;
  children: ReactNode;
}) {
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [16, 0]);

  return (
    <motion.div
      className={className}
      style={!reduced ? { opacity, y } : undefined}
    >
      {children}
    </motion.div>
  );
}

function StoryStat({
  progress,
  index,
  reduced,
  onPointerMove,
  onPointerLeave,
}: {
  progress: MotionValue<number>;
  index: number;
  reduced: boolean;
  onPointerMove?: (event: ReactPointerEvent<HTMLElement>) => void;
  onPointerLeave?: (event: ReactPointerEvent<HTMLElement>) => void;
}) {
  const start = 0.66 + index * 0.05;
  const opacity = useTransform(progress, [start, start + 0.1], [0, 1]);
  const y = useTransform(progress, [start, start + 0.16], [14, 0]);
  const stat = storyStats[index];
  const Icon = stat.icon;

  return (
    <motion.article
      className="stat-card"
      style={!reduced ? { opacity, y } : undefined}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <Icon />
      <h3>{stat.title}</h3>
      <p>{stat.description}</p>
    </motion.article>
  );
}

export default function AboutStory({
  summary,
  onCardPointerMove,
  onCardPointerLeave,
}: {
  summary: string;
  onCardPointerMove?: (event: ReactPointerEvent<HTMLElement>) => void;
  onCardPointerLeave?: (event: ReactPointerEvent<HTMLElement>) => void;
}) {
  const trackRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [compactLayout, setCompactLayout] = useState(() =>
    window.matchMedia("(max-width: 900px), (max-height: 760px)").matches,
  );
  const [viewportHeight, setViewportHeight] = useState(() => window.innerHeight);
  const scrollYProgress = useSectionProgress(trackRef);

  useEffect(() => {
    const compactQuery = window.matchMedia(
      "(max-width: 900px), (max-height: 760px)",
    );
    const updateCompactLayout = () => setCompactLayout(compactQuery.matches);
    const updateViewportHeight = () => setViewportHeight(window.innerHeight);

    compactQuery.addEventListener("change", updateCompactLayout);
    window.addEventListener("resize", updateViewportHeight);
    return () => {
      compactQuery.removeEventListener("change", updateCompactLayout);
      window.removeEventListener("resize", updateViewportHeight);
    };
  }, []);

  const headingOpacity = useTransform(scrollYProgress, [0.02, 0.12], [0, 1]);
  const headingRevealY = useTransform(scrollYProgress, [0.02, 0.12], [28, 0]);
  const headingScale = useTransform(scrollYProgress, [0.02, 0.12], [0.94, 1]);
  const headingTravelY = useTransform(
    scrollYProgress,
    [0.18, 0.36],
    [0, -Math.min(360, Math.max(210, viewportHeight * 0.28))],
  );
  const contentOpacity = useTransform(scrollYProgress, [0.37, 0.46], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.37, 0.46], [24, 0]);
  const glowOpacity = useTransform(
    scrollYProgress,
    [0.02, 0.3, 0.72, 0.98],
    [0.08, 0.62, 0.48, 0.12],
  );

  return (
    <section
      id="about"
      ref={trackRef}
      className="about-story-track"
      aria-labelledby="about-heading"
    >
      <div className="about-story-panel">
        <motion.div
          className="about-story-glow"
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { opacity: glowOpacity }}
        />
        <div className="about-story-inner page-container">
          <div className="about-story-heading-stage">
            <motion.div
              className="about-story-heading-travel"
              style={
                !prefersReducedMotion && !compactLayout
                  ? { y: headingTravelY }
                  : undefined
              }
            >
              <motion.div
                className="about-story-heading-reveal"
                style={
                  !prefersReducedMotion
                    ? {
                        opacity: headingOpacity,
                        y: headingRevealY,
                        scale: headingScale,
                      }
                    : undefined
                }
              >
                <SectionHeading />
              </motion.div>
            </motion.div>
          </div>

          <div className="about-story-content-viewport">
            <motion.div
              className="about-story-content"
              style={
                !prefersReducedMotion
                  ? { opacity: contentOpacity, y: contentY }
                  : undefined
              }
            >
              <div className="about-grid about-story-grid">
                <div className="about-story-copy">
                  <StoryReveal
                    progress={scrollYProgress}
                    start={0.42}
                    end={0.52}
                    reduced={prefersReducedMotion}
                  >
                    <p className="lead">
                      I&apos;m a third-year Artificial Intelligence and Data Science
                      engineering student at Zeal College of Engineering &amp;
                      Research, Pune, with a CGPA of 8.65/10.
                    </p>
                  </StoryReveal>
                  <StoryReveal
                    className="about-story-detail"
                    progress={scrollYProgress}
                    start={0.53}
                    end={0.65}
                    reduced={prefersReducedMotion}
                  >
                    <p>
                      {summary} I enjoy exploring Machine Learning, developing
                      AI-powered applications and working with data to solve
                      practical problems. I am also interested in hackathons,
                      practical engineering projects and learning new technologies.
                    </p>
                    <a className="button ghost small" href="#projects">
                      EXPLORE MY WORK <ArrowUpRight />
                    </a>
                  </StoryReveal>
                </div>

                <div className="stats-grid about-story-stats">
                  {storyStats.map((stat, index) => (
                    <StoryStat
                      key={stat.title}
                      progress={scrollYProgress}
                      index={index}
                      reduced={prefersReducedMotion}
                      onPointerMove={onCardPointerMove}
                      onPointerLeave={onCardPointerLeave}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
