import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useStudio } from "../context/StudioContext";
import FlexCarousel from "../components/FlexCarousel/FlexCarousel";
import styles from "./WorkCarousel.module.css";

// Pin and scroll through the projects only where a mouse and room exist.
const SCROLL_QUERY = "(min-width: 900px) and (pointer: fine)";

function useMedia(query) {
  const [match, setMatch] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatch(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return match;
}

export default function WorkCarousel({ projects }) {
  const { triggerSound } = useStudio();
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const leaving = useRef(false);
  const trackRef = useRef(null);
  const scrollMode = useMedia(SCROLL_QUERY);
  const [scrollIndex, setScrollIndex] = useState(0);
  const project = projects[active] || projects[0];

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!scrollMode) return;
    const next = Math.min(
      projects.length - 1,
      Math.max(0, Math.floor(p * projects.length)),
    );
    setScrollIndex((prev) => (prev === next ? prev : next));
  });

  const items = projects.map((p) => ({
    src: p.cover,
    alt: p.coverAlt,
    title: p.title,
  }));

  const handleChange = useCallback((index) => {
    setActive(index);
  }, []);

  const handleSelect = useCallback(
    (index) => {
      if (leaving.current) return;
      leaving.current = true;
      triggerSound("pop");
      // the card grows into focus first, then the case study opens
      window.setTimeout(() => navigate(projects[index].to), 520);
    },
    [navigate, projects, triggerSound],
  );

  return (
    <div
      ref={trackRef}
      className={scrollMode ? styles.track : undefined}
      style={scrollMode ? { "--slides": projects.length } : undefined}
    >
      <div className={`${styles.wrap} ${scrollMode ? styles.pinned : ""}`}>
        <div className={styles.stage} data-cursor-hover="true">
          <FlexCarousel
            items={items}
            preset="liquid"
            intro="rise"
            cardHeight={0.66}
            gap={20}
            radius={18}
            fit="landscape"
            squeeze={0.12}
            captions={false}
            captureWheel={false}
            focusOnClick
            onChange={handleChange}
            onSelect={handleSelect}
            index={scrollMode ? scrollIndex : undefined}
          />
        </div>

        <div className={styles.controls}>
          <div className={styles.dots} aria-hidden="true">
            {projects.map((p, i) => (
              <span
                key={p.id}
                className={styles.dot}
                data-active={i === active || undefined}
              />
            ))}
          </div>
          <p className={styles.hint}>
            {scrollMode
              ? "Keep scrolling to move through the work · "
              : "Drag or use arrow keys · "}
            click the centre card to open
          </p>
        </div>

        <div className={styles.info}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.id}
              className={styles.text}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={styles.meta}>{project.meta}</span>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.desc}>{project.summary}</p>
            </motion.div>
          </AnimatePresence>
          <Link
            to={project.to}
            onClick={() => triggerSound("pop")}
            className={styles.cta}
            data-cursor-hover="true"
          >
            <span>Read case study</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

WorkCarousel.propTypes = {
  projects: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      meta: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      summary: PropTypes.string.isRequired,
      to: PropTypes.string.isRequired,
      cover: PropTypes.string.isRequired,
      coverAlt: PropTypes.string.isRequired,
    }),
  ).isRequired,
};
