import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./BringToTable.module.css";

// The real 3D table (three.js) loads only when this section is about to be seen.
const OakTableScene = lazy(() => import("./table/OakTableScene"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/*
 * The objects are open-source 3D renders from 3dicons by Vijay Verma
 * (https://3dicons.co, CC0). They stand on a table drawn in CSS perspective;
 * the one that matches the statement in view lifts off it.
 */

const POINTS = [
  {
    title: "Taste, when screens are infinite",
    line: "AI can make a hundred screens. I know which one to keep, and what to remove from it.",
    object: "Scissors, for what doesn’t belong",
    img: "/images/bring/taste.webp",
    spot: { x: 31, y: 49, s: 0.84 },
    pos3d: [-1.62, -0.28],
    size3d: 0.72,
  },
  {
    title: "Designing how AI behaves",
    line: "I design what an AI says, when it should admit it isn’t sure, and how people can correct it.",
    object: "A conversation, designed",
    img: "/images/bring/ai.webp",
    spot: { x: 68, y: 47, s: 0.84 },
    pos3d: [-0.54, 0.3],
    size3d: 0.72,
  },
  {
    title: "The problem behind the request",
    line: "I listen for the problem nobody wrote down, before designing the one that was asked for.",
    object: "A closer look",
    img: "/images/bring/problem.webp",
    spot: { x: 33, y: 69, s: 1 },
    pos3d: [0.54, -0.28],
    size3d: 0.72,
  },
  {
    title: "Built to be built",
    line: "I design in the same language engineers build in: components, states and edge cases.",
    object: "A piece that fits",
    img: "/images/bring/build.webp",
    spot: { x: 71, y: 67, s: 1 },
    pos3d: [1.62, 0.3],
    size3d: 0.72,
  },
];

export default function BringToTable() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [compact, setCompact] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [webgl] = useState(() => typeof window !== "undefined" && hasWebGL());
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Mount the 3D scene a screen early; run its render loop only while on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const nearObs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setNear(true),
      {
        rootMargin: "700px 0px",
      },
    );
    const visObs = new IntersectionObserver(([e]) =>
      setVisible(e.isIntersecting),
    );
    nearObs.observe(el);
    visObs.observe(el);
    return () => {
      nearObs.disconnect();
      visObs.disconnect();
    };
  }, []);

  // A gentle tilt toward the mouse, so the table feels like a real surface.
  useEffect(() => {
    const el = stageRef.current;
    if (
      !el ||
      webgl ||
      reduced ||
      !window.matchMedia("(pointer: fine)").matches
    )
      return undefined;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty(
        "--tilt-x",
        ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
      );
      el.style.setProperty(
        "--tilt-y",
        ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
      );
    };
    const onLeave = () => {
      el.style.setProperty("--tilt-x", "0");
      el.style.setProperty("--tilt-y", "0");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced, webgl]);

  // Whichever statement crosses the middle of the screen becomes active.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      { rootMargin: compact ? "-62% 0px -30% 0px" : "-45% 0px -45% 0px" },
    );
    itemRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [compact]);

  const select = (i) => {
    setActive(i);
    itemRefs.current[i]?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="bring-heading"
    >
      <div className={styles.inner}>
        <header className={styles.head}>
          <span className={styles.eyebrow}>What I bring</span>
          <h2 id="bring-heading" className={styles.heading}>
            Four things I bring <em>to the table.</em>
          </h2>
          <p className={styles.lead}>
            AI can draw the screens now. This is the part it can’t do for you.
          </p>
        </header>

        <div className={styles.layout}>
          <div className={styles.stage}>
            <div ref={stageRef} className={styles.stageInner}>
              {webgl ? (
                <div className={styles.canvasWrap} aria-hidden="true">
                  {near && (
                    <Suspense fallback={null}>
                      <OakTableScene
                        items={POINTS}
                        active={active}
                        onSelect={select}
                        reduced={Boolean(reduced)}
                        compact={compact}
                        running={visible}
                      />
                    </Suspense>
                  )}
                </div>
              ) : (
                <div className={styles.scene}>
                  {/* A real table: oak top, its edge, four legs and a floor shadow.
                    Wood texture: Oak Veneer 01, Poly Haven (CC0). */}
                  <div className={styles.table} aria-hidden="true">
                    <span className={styles.floorShadow} />
                    <span className={`${styles.leg} ${styles.legBackL}`} />
                    <span className={`${styles.leg} ${styles.legBackR}`} />
                    <span className={styles.tableTop} />
                    <span className={styles.tableEdge} />
                    <span className={`${styles.leg} ${styles.legFrontL}`} />
                    <span className={`${styles.leg} ${styles.legFrontR}`} />
                  </div>
                  {POINTS.map((p, i) => {
                    const on = active === i;
                    return (
                      <button
                        key={p.img}
                        type="button"
                        className={`${styles.object} ${on ? styles.objectOn : ""}`}
                        style={{
                          left: `${p.spot.x}%`,
                          top: `${p.spot.y}%`,
                          zIndex: Math.round(p.spot.y) + (on ? 100 : 0),
                        }}
                        onClick={() => select(i)}
                        aria-label={`${String(i + 1).padStart(2, "0")}: ${p.title}`}
                        aria-pressed={on}
                        data-cursor-hover="true"
                      >
                        <motion.span
                          className={styles.shadow}
                          aria-hidden="true"
                          animate={{
                            scale: on ? 0.72 : 1,
                            opacity: on ? 0.32 : 0.55,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 160,
                            damping: 18,
                          }}
                        />
                        <motion.img
                          src={p.img}
                          alt=""
                          className={styles.objectImg}
                          draggable="false"
                          loading="lazy"
                          decoding="async"
                          animate={{
                            y: on ? (compact ? -16 : -30) : 0,
                            scale: (on ? 1.14 : 0.94) * p.spot.s,
                            rotate: on ? 0 : i % 2 ? 4 : -4,
                            filter: on ? "saturate(1)" : "saturate(0.7)",
                          }}
                          transition={
                            reduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 160, damping: 16 }
                          }
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <p className={styles.caption} aria-live="polite">
              <span className={styles.captionNum}>
                {String(active + 1).padStart(2, "0")}
              </span>
              {POINTS[active].object}
            </p>
          </div>

          <ol className={styles.list}>
            {POINTS.map((p, i) => (
              <li
                key={p.title}
                ref={(el) => (itemRefs.current[i] = el)}
                data-index={i}
                className={`${styles.item} ${active === i ? styles.itemActive : ""}`}
              >
                <button
                  type="button"
                  className={styles.itemButton}
                  onClick={() => select(i)}
                  aria-current={active === i ? "true" : undefined}
                  data-cursor-hover="true"
                >
                  <span className={styles.num}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.itemTitle}>{p.title}</span>
                </button>
                <p className={styles.itemLine}>{p.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
