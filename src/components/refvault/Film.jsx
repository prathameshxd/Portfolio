import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import styles from './Film.module.css';

/*
 * Product film. Plays while it is on screen and pauses when it leaves: silently, or with its sound when it is `spoken`.
 * Browsers may refuse sound until the visitor has clicked once on the site. Then the play button waits on the poster.
 * Nothing downloads until it first plays; people who prefer reduced motion or
 * have data saver on start it themselves.
 */
export default function Film({ src, poster, label, description, spoken = false }) {
  const reduce = useReducedMotion();
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const heldRef = useRef(false); // the viewer paused it (or it ended): don't restart on scroll
  const [status, setStatus] = useState('idle'); // idle | playing | paused | ended
  const [muted, setMuted] = useState(!spoken);

  const play = () => {
    // Autoplay can be refused (e.g. low power mode); the play button stays available.
    videoRef.current?.play().catch(() => {});
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const autoplay = !reduce && !navigator.connection?.saveData;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (autoplay && !heldRef.current) play();
      },
      { threshold: 0.4 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  const toggle = () => {
    const video = videoRef.current;
    if (video.paused) {
      heldRef.current = false;
      play();
    } else {
      heldRef.current = true;
      video.pause();
    }
  };

  const toggleSound = () => {
    const turningOn = muted;
    videoRef.current.muted = !turningOn;
    setMuted(!turningOn);
    // asking for sound means wanting to watch
    if (turningOn && videoRef.current.paused) {
      heldRef.current = false;
      play();
    }
  };

  const playing = status === 'playing';
  const playLabel = playing ? 'Pause film' : status === 'ended' ? 'Replay film' : 'Play film';
  const PlayIcon = playing ? Pause : status === 'ended' ? RotateCcw : Play;

  return (
    <figure className={styles.film}>
      <div className={styles.frame}>
        <video
          ref={videoRef}
          className={styles.video}
          src={src}
          poster={poster}
          width={1920}
          height={1080}
          preload="none"
          muted={muted}
          playsInline
          aria-label={description}
          onClick={toggle}
          onPlay={() => setStatus('playing')}
          onPause={() => setStatus('paused')}
          onEnded={() => {
            heldRef.current = true;
            setStatus('ended');
          }}
          onTimeUpdate={(e) => {
            const { currentTime, duration } = e.currentTarget;
            if (barRef.current && duration) barRef.current.style.transform = `scaleX(${currentTime / duration})`;
          }}
        />
        {status === 'idle' && (
          <button type="button" className={styles.bigPlay} onClick={toggle} aria-label="Play film" data-cursor-hover="true">
            <Play size={26} fill="currentColor" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className={styles.progress} aria-hidden="true">
        <span ref={barRef} />
      </div>
      <figcaption className={styles.bar}>
        <span className={styles.label}>{label}</span>
        <span className={styles.controls}>
          <button type="button" className={styles.btn} onClick={toggle} aria-label={playLabel} data-cursor-hover="true">
            <PlayIcon size={17} aria-hidden="true" />
          </button>
          <button type="button" className={`${styles.btn} ${styles.sound}`} onClick={toggleSound} data-cursor-hover="true">
            {muted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}
            {muted ? 'Turn sound on' : 'Turn sound off'}
          </button>
        </span>
      </figcaption>
    </figure>
  );
}

Film.propTypes = {
  src: PropTypes.string.isRequired,
  poster: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  /** It has a voice-over: it starts with the sound on. */
  spoken: PropTypes.bool,
};
