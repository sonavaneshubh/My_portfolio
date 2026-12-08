import { useCallback, useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const cinematicEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

type WelcomeIntroProps = {
  onEnter: () => void;
};

export default function WelcomeIntro({ onEnter }: WelcomeIntroProps) {
  const reduceMotion = useReducedMotion();
  const entering = useRef(false);

  const requestEnter = useCallback(() => {
    if (entering.current) return;
    entering.current = true;
    onEnter();
  }, [onEnter]);

  useLayoutEffect(() => {
    const body = document.body;
    const root = document.documentElement;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const previousScrollRestoration = history.scrollRestoration;
    const scrollbarWidth = window.innerWidth - root.clientWidth;

    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      if (Math.abs(event.deltaY) > 1 || Math.abs(event.deltaX) > 1) {
        requestEnter();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        ["ArrowDown", "PageDown", "End", " ", "Enter", "Escape"].includes(
          event.key,
        )
      ) {
        event.preventDefault();
        requestEnter();
      }
    };

    let startY = 0;
    let startX = 0;

    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      startY = touch.clientY;
      startX = touch.clientX;
    };

    const onTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      const touch = event.touches[0];
      if (!touch) return;
      if (
        Math.abs(startY - touch.clientY) > 18 ||
        Math.abs(startX - touch.clientX) > 18
      ) {
        requestEnter();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      history.scrollRestoration = previousScrollRestoration;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [requestEnter]);

  const headingInitial = reduceMotion
    ? { opacity: 0, y: 0 }
    : { opacity: 0, y: "72vh" };

  const headingTransition = reduceMotion
    ? { duration: 0.25 }
    : { delay: 0.22, duration: 1.18, ease: cinematicEase };

  const headingExit = reduceMotion
    ? { opacity: 0, transition: { duration: 0.15 } }
    : {
        opacity: 0,
        y: "-42vh",
        transition: { duration: 0.85, ease: cinematicEase },
      };

  return (
    <motion.section
      className="intro-screen"
      aria-label="Welcome intro"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={
        reduceMotion
          ? { opacity: 0, transition: { duration: 0.2 } }
          : { opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }
      }
    >
      <div className="intro-ambient" aria-hidden="true">
        <span className="intro-glow" />
        <span className="intro-ring intro-ring-one" />
        <span className="intro-ring intro-ring-two" />
        <span className="intro-grid" />
        <span className="intro-dot intro-dot-one" />
        <span className="intro-dot intro-dot-two" />
        <span className="intro-dot intro-dot-three" />
      </div>

      <div className="intro-content">
        <motion.h1
          className="intro-heading"
          initial={headingInitial}
          animate={{ opacity: 1, y: 0 }}
          exit={headingExit}
          transition={headingTransition}
        >
          STEP INTO THE <span className="intro-highlight">WORLD</span> OF MY{" "}
          <em className="intro-highlight intro-highlight-serif">JOURNEY</em>{" "}
          <span className="intro-sparkle" aria-hidden="true">
            ✨
          </span>
        </motion.h1>

        <motion.button
          type="button"
          className="intro-scroll"
          onClick={requestEnter}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={
            reduceMotion
              ? { opacity: 0, transition: { duration: 0.15 } }
              : { opacity: 0, transition: { duration: 0.35 } }
          }
          transition={
            reduceMotion
              ? { duration: 0.2 }
              : { delay: 0.8, duration: 0.75, ease: cinematicEase }
          }
          aria-label="Scroll to explore the portfolio"
        >
          <span className="intro-scroll-text">Scroll to explore</span>
          <span className="intro-scroll-arrow" aria-hidden="true">
            <ChevronDown />
          </span>
        </motion.button>
      </div>

      <p className="sr-only">
        Press Enter, Space, or scroll to enter the portfolio.
      </p>
    </motion.section>
  );
}
