import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './MeadowScene.module.css';

const SHEEP_THOUGHTS = [
  "🐑 Grazing peacefully...",
  "🌾 Fresh hillside grass",
  "☁️ 100% organic wool",
  "✨ Living, breathing pasture",
  "⚡ Real-time solar lighting",
];

const STARS = [
  { x: '12%', y: '10%', size: 2, delay: '0s' },
  { x: '24%', y: '16%', size: 1.5, delay: '1.1s' },
  { x: '38%', y: '8%', size: 2, delay: '0.4s' },
  { x: '52%', y: '14%', size: 1.5, delay: '1.8s' },
  { x: '68%', y: '9%', size: 2, delay: '0.7s' },
  { x: '81%', y: '15%', size: 1.5, delay: '1.4s' },
  { x: '91%', y: '11%', size: 2, delay: '0.3s' },
];

const FIREFLIES = [
  { left: '16%', bottom: '18%', delay: '0s', duration: '6.5s' },
  { left: '34%', bottom: '14%', delay: '1.4s', duration: '7.2s' },
  { left: '58%', bottom: '20%', delay: '0.7s', duration: '5.8s' },
  { left: '76%', bottom: '16%', delay: '2.1s', duration: '6.8s' },
];

const PHOTOS = [
  { mode: 'day', src: '/images/meadow-real-day.jpg' },
  { mode: 'dusk', src: '/images/meadow-real-dusk.jpg' },
  { mode: 'night', src: '/images/meadow-real-night.jpg' },
];

const SHEEP_HOTSPOTS = [
  { id: 1, className: styles.sheep1 },
  { id: 2, className: styles.sheep2 },
  { id: 3, className: styles.sheep3 },
  { id: 4, className: styles.sheep4 },
];

export default function MeadowScene({ mode = 'day', mouseOffset = { x: 0, y: 0 } }) {
  const [activeSheep, setActiveSheep] = useState(null);
  const [thought, setThought] = useState('');
  // Only fetch a photo once its mode has been shown (each is ~1MB).
  const [seenModes, setSeenModes] = useState(() => new Set([mode]));

  useEffect(() => {
    setSeenModes((prev) => (prev.has(mode) ? prev : new Set(prev).add(mode)));
  }, [mode]);

  const handleSheepInteract = (id) => {
    if (id === null) {
      setActiveSheep(null);
      return;
    }
    setActiveSheep(id);
    setThought(SHEEP_THOUGHTS[Math.floor(Math.random() * SHEEP_THOUGHTS.length)]);
  };

  return (
    <div className={`${styles.scene} ${styles[mode]}`} aria-hidden="true">
      {/* 1. PHOTOREALISTIC DAY / DUSK / NIGHT LAYERS */}
      <div
        className={styles.photoStack}
        style={{
          transform: `translate3d(${-mouseOffset.x * 0.6}px, ${-mouseOffset.y * 0.45}px, 0)`,
        }}
      >
        {PHOTOS.filter((p) => seenModes.has(p.mode)).map((p) => (
          <img
            key={p.mode}
            src={p.src}
            alt=""
            className={styles.photoLayer}
            style={{ opacity: mode === p.mode ? 1 : 0 }}
            fetchPriority={p.mode === mode ? 'high' : 'auto'}
            decoding="async"
          />
        ))}
      </div>

      {/* 2. SUBTLE ATMOSPHERIC LIFE (Drifting Mist, Stars, Fireflies) */}
      <div className={styles.mistLayer}>
        <div className={`${styles.mistWisp} ${styles.mist1}`} />
        <div className={`${styles.mistWisp} ${styles.mist2}`} />
      </div>

      {/* Twinkling stars enhancement in Night mode */}
      <div className={styles.starsContainer}>
        {STARS.map((star, idx) => (
          <span
            key={idx}
            className={styles.star}
            style={{
              left: star.x,
              top: star.y,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Soft Fireflies in Night mode */}
      <div className={styles.firefliesLayer}>
        {FIREFLIES.map((fly, idx) => (
          <span
            key={idx}
            className={styles.firefly}
            style={{
              left: fly.left,
              bottom: fly.bottom,
              animationDelay: fly.delay,
              animationDuration: fly.duration,
            }}
          />
        ))}
      </div>

      {/* 3. INTERACTIVE REAL SHEEP HOTSPOTS */}
      <div className={styles.sheepHotspotContainer}>
        {SHEEP_HOTSPOTS.map((spot) => (
          <div
            key={spot.id}
            className={`${styles.sheepHotspot} ${spot.className}`}
            onClick={() => handleSheepInteract(spot.id)}
            onMouseEnter={() => handleSheepInteract(spot.id)}
            onMouseLeave={() => handleSheepInteract(null)}
            data-cursor-hover="true"
          >
            {activeSheep === spot.id && (
              <div className={styles.sheepBubble}>
                <span>{thought}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Subtle Contrast Vignette & Bottom Fade */}
      <div className={styles.contrastVignette} />
      <div className={styles.bottomFade} />
    </div>
  );
}

MeadowScene.propTypes = {
  mode: PropTypes.oneOf(['day', 'dusk', 'night']),
  mouseOffset: PropTypes.shape({
    x: PropTypes.number,
    y: PropTypes.number,
  }),
};
