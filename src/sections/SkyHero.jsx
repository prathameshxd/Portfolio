import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import styles from './SkyHero.module.css';

const ease = [0.22, 1, 0.36, 1];

const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export default function SkyHero() {
  const { triggerSound } = useStudio();
  const skyRef = useRef(null);
  const frame = useRef(0);

  // Clouds drift a few pixels against the pointer: depth without distraction.
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return undefined;

    const onMove = (e) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * -14;
        const y = (e.clientY / window.innerHeight - 0.5) * -8;
        skyRef.current?.style.setProperty('--sky-x', `${x}px`);
        skyRef.current?.style.setProperty('--sky-y', `${y}px`);
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <section className={styles.hero}>
      <div ref={skyRef} className={styles.sky} aria-hidden="true">
        <div className={styles.skyImage} />
      </div>

      <div className={styles.content}>
        <motion.p className={styles.hello} {...rise(0.05)}>
          Hey, I&apos;m Prathamesh <span className={styles.wave}>👋</span>
        </motion.p>

        <motion.h1 className={styles.title} {...rise(0.15)}>
          Designing calm products where <em>complex ideas</em> feel effortless.
        </motion.h1>

        <motion.p className={styles.copy} {...rise(0.25)}>
          Product &amp; UI/UX designer from India. I focus on user research, clear information
          architecture, and tactile interactions, turning messy everyday workflows into quiet,
          intuitive experiences.
        </motion.p>

        <motion.div className={styles.actions} {...rise(0.35)}>
          <a
            href="#selected-work"
            onClick={() => triggerSound('pop')}
            className={styles.primaryBtn}
            data-cursor-hover="true"
          >
            <span>View Selected Work</span>
            <ArrowRight size={15} />
          </a>
          <a
            href="/Prathamesh_UXDesign.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerSound('tick')}
            className={styles.secondaryBtn}
            data-cursor-hover="true"
          >
            <span>Resume</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
