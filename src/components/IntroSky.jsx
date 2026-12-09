import { useEffect, useRef, useState } from 'react';
import { SEEN_KEY } from './introState';
import { startClouds } from './introClouds';
import styles from './IntroSky.module.css';

/*
 * Intro: the page opens inside a cloud while the signature writes itself.
 * Then the cloud thins from the middle outwards, revealing the real page
 * (already rendered underneath), and the signature dissolves into the mist.
 * Skipped for reduced motion. Without WebGL, soft CSS clouds stand in.
 */

const NAME = 'Prathamesh';
const CLEAR_MS = 2200;

// CSS fallback clouds: [left%, top%, size(vmax), side]
const CLOUDS = [
  [8, 12, 46, -1],
  [-6, 52, 52, -1],
  [22, 78, 40, -1],
  [30, 26, 36, -1],
  [62, 8, 44, 1],
  [78, 46, 54, 1],
  [56, 74, 42, 1],
  [44, 42, 34, 1],
];

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export default function IntroSky({ onDone }) {
  const svgRef = useRef(null);
  const canvasRef = useRef(null);
  const clearRef = useRef(0);
  const [phase, setPhase] = useState('write'); // write -> draw -> reveal
  const [fallback, setFallback] = useState(false);

  // shader clouds
  useEffect(() => {
    const stop = startClouds(canvasRef.current, () => clearRef.current);
    if (!stop) setFallback(true);
    return () => stop?.();
  }, []);

  useEffect(() => {
    document.body.classList.add('intro-playing');
    document.body.style.overflow = 'hidden';
    // The hero waits slightly zoomed in and soft, as if seen from inside the cloud.
    // (Only the first screen: a filter on the whole tall page paints blank.)
    const main = document.querySelector('main section');
    const FROM = { transform: 'scale(1.07)', filter: 'blur(6px)' };
    if (main) Object.assign(main.style, FROM);
    let zoom;
    let cancelled = false;
    let raf = 0;
    const timers = [];

    const finish = () => {
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        /* private mode */
      }
      onDone();
    };

    const run = async () => {
      // Wait (briefly) for the script font, so letters don't draw in a fallback face.
      try {
        await Promise.race([document.fonts.load('40px Sacramento'), new Promise((r) => setTimeout(r, 700))]);
      } catch {
        /* draw anyway */
      }
      if (cancelled) return;
      // Crop the drawing area to the name itself, so it sits truly centred.
      const svg = svgRef.current;
      const bb = svg?.querySelector('text')?.getBBox();
      if (bb && bb.width) svg.setAttribute('viewBox', `${bb.x - 1} 0 ${bb.width + 2} 40`);
      setPhase('draw');

      timers.push(
        setTimeout(() => {
          if (cancelled) return;
          setPhase('reveal');
          // let the nav write itself in as the sky opens
          document.body.classList.remove('intro-playing');
          if (main) {
            zoom = main.animate([FROM, { transform: 'scale(1)', filter: 'blur(0px)' }], {
              duration: CLEAR_MS,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            });
            main.style.transform = '';
            main.style.filter = '';
          }
          // safety net: a background tab pauses animation frames, never leave the intro stuck
          timers.push(setTimeout(() => !cancelled && finish(), CLEAR_MS + 1500));
          let finished = false;
          const t0 = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - t0) / CLEAR_MS);
            clearRef.current = easeInOut(t);
            if (t < 1) raf = requestAnimationFrame(tick);
            else if (!cancelled && !finished) {
              finished = true;
              finish();
            }
          };
          raf = requestAnimationFrame(tick);
        }, 1150)
      );
    };
    run();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      zoom?.cancel();
      if (main) {
        main.style.transform = '';
        main.style.filter = '';
      }
      document.body.classList.remove('intro-playing');
      document.body.style.overflow = '';
    };
  }, [onDone]);

  const revealing = phase === 'reveal';

  return (
    <div className={`${styles.intro} ${revealing ? styles.revealing : ''}`} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.clouds} />

      {fallback && (
        <>
          <div className={styles.wash} />
          {CLOUDS.map(([l, t, s, side], i) => (
            <span
              key={i}
              className={styles.cloud}
              style={{
                left: `${l}%`,
                top: `${t}%`,
                width: `${s}vmax`,
                height: `${s * 0.62}vmax`,
                '--drift': `${side * (60 + i * 6)}vw`,
                '--delay': `${(i % 4) * 0.04}s`,
              }}
            />
          ))}
        </>
      )}

      <div className={styles.signature}>
        <svg ref={svgRef} viewBox="0 0 200 40" className={`${styles.sigSvg} ${phase !== 'write' ? styles.drawing : ''}`}>
          <text x="0" y="26" className={styles.sigText}>
            {NAME.split('').map((ch, i) => (
              <tspan key={i} className={styles.char} style={{ '--i': i }}>
                {ch}
              </tspan>
            ))}
          </text>
        </svg>
      </div>
    </div>
  );
}
