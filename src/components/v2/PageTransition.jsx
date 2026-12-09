import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import styles from './PageTransition.module.css';

// Continuous S-curve velocity across the full sweep (never stops at midpoint).
const EASE_CONTINUOUS = [0.42, 0, 0.58, 1];

export default function DuskTideWave({ waveId, onComplete }) {
  if (!waveId) return null;

  return (
    <motion.div
      key={waveId}
      className={styles.waveBand}
      initial={{ y: '105vh' }}
      animate={{ y: '-180vh' }}
      transition={{ duration: 0.86, ease: EASE_CONTINUOUS }}
      onAnimationComplete={onComplete}
      aria-hidden="true"
    >
      {/* Top leading crest: cobalt swell riding ahead of midnight core */}
      <svg
        className={styles.waveCrestTop}
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          d="M 0 110 C 320 0, 560 200, 820 95 C 1080 0, 1280 175, 1440 80 L 1440 220 L 0 220 Z"
          fill="#2e5bff"
        />
        <path
          d="M 0 148 C 320 42, 560 220, 820 132 C 1080 42, 1280 205, 1440 116 L 1440 220 L 0 220 Z"
          fill="#141824"
        />
      </svg>

      {/* Opaque middle band covers 0..100vh cleanly at peak upward velocity */}
      <div className={styles.waveCore} />

      {/* Bottom trailing crest: midnight tide followed closely by cobalt tail */}
      <svg
        className={styles.waveCrestBottom}
        viewBox="0 0 1440 230"
        preserveAspectRatio="none"
      >
        <path
          d="M 0 0 L 1440 0 L 1440 135 C 1220 225, 980 55, 720 155 C 460 250, 220 65, 0 145 Z"
          fill="#2e5bff"
        />
        <path
          d="M 0 0 L 1440 0 L 1440 96 C 1220 186, 980 20, 720 116 C 460 212, 220 30, 0 110 Z"
          fill="#141824"
        />
      </svg>
    </motion.div>
  );
}

DuskTideWave.propTypes = {
  waveId: PropTypes.number.isRequired,
  onComplete: PropTypes.func,
};
