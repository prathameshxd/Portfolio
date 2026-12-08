import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { useStudio } from '../../context/StudioContext';
import GameAtmosphereCanvas from './GameAtmosphereCanvas';
import { GAME_ATMOSPHERES } from './atmospheres/gameAtmospheres';
import styles from './HobbiesShowcase.module.css';

/* Prints scattered on the page: each has its own tilt and nudge. */
const TREK_PRINTS = [
  { src: '/images/20250108_173040.webp', caption: 'last light', tilt: -7, lift: 18 },
  { src: '/images/IMG-20250716-WA0049.webp', caption: 'monsoon ridges', tilt: 4, lift: -6, wide: true },
  { src: '/images/20251125_071838.webp', caption: 'up the fort steps', tilt: -3, lift: 10 },
  { src: '/images/20250109_071622.webp', caption: 'sunrise, worth it', tilt: 6, lift: -14, wide: true },
  { src: '/images/20260202_123630.webp', caption: 'snow line', tilt: -5, lift: 6 },
  { src: '/images/20260202_144804.webp', caption: 'trail buddy', tilt: 3, lift: -4, wide: true },
];

const STORY_GAMES = [
  { id: 'tsushima', title: 'Ghost of Tsushima', src: '/images/games/ghost-of-tsushima.jpg', tilt: -6, lift: 10 },
  { id: 'tlou', title: 'The Last of Us', src: '/images/games/the-last-of-us.jpg', tilt: 4, lift: -8 },
  { id: 'uncharted', title: 'Uncharted', src: '/images/games/uncharted.jpg', tilt: -3, lift: 12 },
  { id: 'gow', title: 'God of War', src: '/images/games/god-of-war.jpg', tilt: 5, lift: -6 },
  { id: 'mgsv', title: 'Metal Gear Solid V', src: '/images/games/metal-gear-solid-v.jpg', tilt: -5, lift: 8 },
  { id: 'mafia', title: 'Mafia: The Old Country', src: '/images/games/mafia-the-old-country.jpg', tilt: 4, lift: -10 },
  { id: 'sanandreas', title: 'GTA: San Andreas', src: '/images/games/gta-san-andreas.jpg', tilt: -4, lift: 6 },
  { id: 'dyinglight', title: 'Dying Light', src: '/images/games/dying-light.jpg', tilt: 6, lift: -8 },
  { id: 'cod', title: 'Call of Duty', src: '/images/games/call-of-duty.jpg', tilt: -3, lift: 10 },
];

export default function HobbiesShowcase() {
  const { triggerSound } = useStudio();
  const prefersReduced = useReducedMotion();
  const boardRef = useRef(null);
  const gamesSectionRef = useRef(null);
  const gamesBoardRef = useRef(null);
  const isGamesInView = useInView(gamesSectionRef, { amount: 0.08 });

  const [topTrek, setTopTrek] = useState(null);
  const [topGame, setTopGame] = useState(null);
  const [activeGameId, setActiveGameId] = useState(null);

  const didDragRef = useRef(false);

  // Dragging prints/tiles is a mouse nicety; on touch it would hijack page scrolling.
  const [canDrag] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
  );
  const [isMobileView, setIsMobileView] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(max-width: 768px)');
    const update = (e) => setIsMobileView(e.matches);
    setIsMobileView(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!activeGameId) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveGameId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeGameId]);

  const toggleGame = (id, index) => {
    setTopGame(index);
    setActiveGameId((prev) => (prev === id ? null : id));
  };

  const activeCfg = activeGameId ? GAME_ATMOSPHERES[activeGameId] : null;
  const isDarkTheme = Boolean(activeCfg?.dark);

  return (
    <div className={styles.wrapper} aria-label="Outside Figma">
      {/* ================= TREKS ================= */}
      <section className={styles.section}>
        <div className={styles.inner}>
          <header className={styles.head}>
            <div>
              <span className={styles.eyebrow}>Outside Figma</span>
              <h2 className={styles.title}>
                Weekend trails <em>&amp; summits.</em>
              </h2>
            </div>
            <p className={styles.note}>
              I spend weekends trekking the Sahyadris: early fog, steep climbs and quiet views away
              from screens.{canDrag && ' Pick up a print and move it around.'}
            </p>
          </header>

          <div ref={boardRef} className={styles.board}>
            {TREK_PRINTS.map((p, i) => (
              <motion.figure
                key={p.src}
                className={`${styles.print} ${p.wide ? styles.printWide : ''}`}
                style={{ zIndex: topTrek === i ? 20 : i + 1 }}
                initial={{ opacity: 0, y: 40, rotate: 0 }}
                whileInView={{ opacity: 1, y: p.lift, rotate: p.tilt }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 120, damping: 16, delay: i * 0.07 }}
                whileHover={{ rotate: 0, scale: 1.06, y: p.lift - 10 }}
                whileDrag={{ scale: 1.1, rotate: 0, cursor: 'grabbing' }}
                drag={canDrag}
                dragConstraints={boardRef}
                dragElastic={0.15}
                onPointerDown={() => setTopTrek(i)}
                onDragStart={() => triggerSound('pop')}
                data-cursor-hover="true"
              >
                <div className={styles.printPhoto}>
                  <img src={p.src} alt={p.caption} loading="lazy" draggable="false" />
                </div>
                <figcaption className={styles.printCaption}>{p.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STORY-MODE GAMES (BEHIND-CONTENT CANVAS SECTION) ================= */}
      <section
        ref={gamesSectionRef}
        className={`${styles.gamesSection} ${isDarkTheme ? styles.gamesSectionDark : ''}`}
        aria-labelledby="story-games-heading"
      >
        {/* The active game's tint and canvas live in an inset, rounded stage */}
        <div className={styles.gamesBackdropStage} aria-hidden="true">
          <AnimatePresence>
            {activeCfg && (
              <motion.div
                key={activeGameId}
                className={styles.gamesTintLayer}
                style={{
                  backgroundColor: activeCfg.bgHex,
                  backgroundImage: activeCfg.tintCss,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </AnimatePresence>

          <GameAtmosphereCanvas
            activeGameId={activeGameId}
            sectionRef={gamesSectionRef}
            isInView={isGamesInView}
            reducedMotion={Boolean(prefersReduced)}
            className={styles.gamesCanvas}
          />
        </div>

        <div className={styles.gamesContent}>
          <header className={styles.head}>
            <div>
              <span className={styles.eyebrow}>Single-Player Worlds</span>
              <h2 id="story-games-heading" className={styles.title}>
                I play for <em>the story.</em>
              </h2>
            </div>

            <div className={styles.headRight}>
              <p className={styles.note}>
                Give me a gripping narrative campaign over endless leaderboards any day: samurai
                epics, tactical stealth, survival tension, and classics I still replay. Select any
                card to shift the atmosphere.
              </p>

            </div>
          </header>

          <div className={styles.gamesStageWrap}>
            <div className={styles.gamesHandNote} aria-hidden="true">
              <svg width="56" height="44" viewBox="0 0 64 50" fill="none">
                <path
                  d="M 8 42 C 12 18, 32 10, 56 14 M 48 7 L 58 14 L 47 21"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>select one to feel its world</span>
            </div>

            <div ref={gamesBoardRef} className={styles.gamesBoard}>
              {STORY_GAMES.map((game, i) => {
                const isActive = activeGameId === game.id;
                const cfg = GAME_ATMOSPHERES[game.id];
                const restLift = isMobileView ? 0 : game.lift;
                const restTilt = isMobileView ? 0 : game.tilt;
                return (
                  <motion.figure
                    key={game.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    aria-label={`${game.title}${isActive ? ' (atmosphere active, activate to turn off)' : ''}`}
                    className={`${styles.gameTileCard} ${isActive ? styles.gameTileActive : ''}`}
                    style={{
                      zIndex: topGame === i ? 25 : i + 1,
                      '--tile-accent': cfg?.accent || '#2e5bff',
                    }}
                    initial={{ opacity: 0, y: 24, rotate: 0 }}
                    whileInView={{ opacity: 1, y: restLift, rotate: restTilt }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ type: 'spring', stiffness: 130, damping: 16, delay: i * 0.04 }}
                    whileHover={isMobileView ? undefined : { rotate: 0, scale: 1.07, y: restLift - 10, zIndex: 30 }}
                    whileDrag={{ scale: 1.12, rotate: 0, cursor: 'grabbing' }}
                    drag={canDrag && !isMobileView}
                    dragConstraints={gamesBoardRef}
                    dragElastic={0.14}
                    onPointerDown={() => {
                      setTopGame(i);
                      didDragRef.current = false;
                    }}
                    onDragStart={() => {
                      didDragRef.current = true;
                    }}
                    onDragEnd={() => {
                      window.setTimeout(() => {
                        didDragRef.current = false;
                      }, 80);
                    }}
                    onClick={() => {
                      if (didDragRef.current) return;
                      toggleGame(game.id, i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleGame(game.id, i);
                      }
                    }}
                    title={game.title}
                  >
                    <div className={styles.gameArtWrap}>
                      <img src={game.src} alt={game.title} loading="lazy" draggable="false" />
                    </div>
                    <figcaption className={styles.gameLabelCaption}>{game.title}</figcaption>
                  </motion.figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
