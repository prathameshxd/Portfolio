import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import styles from './GameTitleScreen.module.css';

/*
 * A game's title screen, recreated per favourite: each one gets its own
 * atmosphere (leaves, fireflies, dust, glints) and cycles like attract mode.
 * Logos are public-domain marks from Wikimedia Commons.
 */
const GAMES = [
  {
    id: 'tsushima',
    title: 'Ghost of Tsushima',
    logo: '/images/games/ghost-of-tsushima.svg',
    whiten: true,
    weather: 'leaves',
  },
  {
    id: 'tlou',
    title: 'The Last of Us',
    logo: '/images/games/the-last-of-us.svg',
    whiten: true,
    weather: 'fireflies',
  },
  {
    id: 'rdr',
    title: 'Red Dead Redemption 2',
    logo: '/images/games/red-dead-redemption-2.png',
    weather: 'dust',
  },
  {
    id: 'uncharted',
    title: 'Uncharted 4',
    logo: '/images/games/uncharted.png',
    weather: 'glints',
  },
];

const CYCLE_MS = 5200;

// Deterministic scatter so particles don't jump between renders.
const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 100,
  delay: ((i * 7) % 22) * 0.45,
  dur: 7 + ((i * 5) % 7),
  size: 0.6 + ((i * 3) % 5) * 0.18,
}));

export default function GameTitleScreen() {
  const { triggerSound } = useStudio();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const go = useCallback(
    (next, withSound = true) => {
      setIndex((next + GAMES.length) % GAMES.length);
      if (withSound) triggerSound('tick');
    },
    [triggerSound]
  );

  useEffect(() => {
    if (paused || reduced) return undefined;
    const id = window.setTimeout(() => go(index + 1, false), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, reduced, go]);

  const game = GAMES[index];
  const running = !paused && !reduced;

  return (
    <div
      className={styles.wrap}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className={`${styles.screen} ${styles[game.id]}`}
        role="region"
        aria-roledescription="carousel"
        aria-label="Favourite story games"
      >
        <div className={styles.glow} aria-hidden="true" />

        <div className={`${styles.weather} ${styles[game.weather]}`} aria-hidden="true">
          {!reduced &&
            PARTICLES.map((p, i) => (
              <span
                key={`${game.id}-${i}`}
                className={styles.particle}
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  animationDelay: `-${p.delay}s`,
                  animationDuration: `${p.dur}s`,
                  '--s': p.size,
                }}
              />
            ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={game.id}
            className={styles.logoWrap}
            initial={{ opacity: 0, scale: 1.06, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.97, filter: 'blur(8px)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={game.logo}
              alt={game.title}
              className={`${styles.logo} ${game.whiten ? styles.logoWhite : ''}`}
            />
          </motion.div>
        </AnimatePresence>
        <span className={styles.srOnly} aria-live="polite">
          {game.title}
        </span>

        <button
          type="button"
          className={styles.pressStart}
          onClick={() => go(index + 1)}
          data-cursor-hover="true"
        >
          Press <span className={styles.key}>▶</span> for the next one
        </button>

        <span className={styles.counter} aria-hidden="true">
          {String(index + 1).padStart(2, '0')} / {String(GAMES.length).padStart(2, '0')}
        </span>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => go(index - 1)}
          aria-label="Previous game"
          data-cursor-hover="true"
        >
          <ChevronLeft size={18} />
        </button>

        <ol className={styles.tracks}>
          {GAMES.map((g, i) => (
            <li key={g.id}>
              <button
                type="button"
                className={`${styles.track} ${i === index ? styles.trackOn : ''}`}
                onClick={() => go(i)}
                aria-current={i === index}
                data-cursor-hover="true"
              >
                <span className={styles.trackTitle}>{g.title}</span>
                <span className={styles.bar}>
                  <span
                    key={`${index}-${running}`}
                    className={`${styles.barFill} ${i === index && running ? styles.barRun : ''} ${
                      i === index && !running ? styles.barFull : ''
                    }`}
                    style={{ animationDuration: `${CYCLE_MS}ms` }}
                  />
                </span>
              </button>
            </li>
          ))}
        </ol>

        <button
          type="button"
          className={styles.arrow}
          onClick={() => go(index + 1)}
          aria-label="Next game"
          data-cursor-hover="true"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
