import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import styles from './ByHand.module.css';

/* Do it the way people do it now: open each app, fill the same cart, look at the bill. Sample prices, the same as in the demo. */
const APPS = [
  { name: 'Instamart', each: 29, fees: 38, look: styles.instamart },
  { name: 'Zepto', each: 30, fees: 44, look: styles.zepto },
  { name: 'Blinkit', each: 31, fees: 47, look: styles.blinkit },
];
const total = (a) => a.each * 2 + a.fees;
const LOWEST = Math.min(...APPS.map(total));
const SPRING = { type: 'spring', stiffness: 420, damping: 30 };

const say = (app, at) =>
  [
    { big: app.name, small: '', next: 'Open' },
    { big: `₹${app.each}`, small: 'Toned milk, half a litre', next: 'Add two' },
    { big: `₹${app.each * 2}`, small: 'Two in the cart', next: 'See the bill' },
    { big: `₹${total(app)}`, small: `₹${app.each * 2} milk + ₹${app.fees} delivery and fees` },
  ][at];

export default function ByHand() {
  const reduce = useReducedMotion();
  const [at, setAt] = useState([0, 0, 0]);
  const [taps, setTaps] = useState(0);
  const [end, setEnd] = useState(null); // seconds, or 'skipped'
  const began = useRef(0);
  const done = at.every((a) => a === 3);

  const press = (i) => {
    if (!began.current) began.current = performance.now();
    const next = at.map((a, n) => (n === i ? Math.min(3, a + 1) : a));
    setAt(next);
    setTaps(taps + 1);
    if (next.every((a) => a === 3)) setEnd(Math.max(1, Math.round((performance.now() - began.current) / 1000)));
  };
  const skip = () => {
    setAt([3, 3, 3]);
    setEnd('skipped');
  };
  const again = () => {
    began.current = 0;
    setAt([0, 0, 0]);
    setTaps(0);
    setEnd(null);
  };

  return (
    <section className={styles.scene} aria-labelledby="by-hand">
      <div className={styles.head}>
        <h2 id="by-hand">You need milk.</h2>
        <p>One litre, three apps. Get it the way people do now.</p>
      </div>
      <div className={styles.apps}>
        {APPS.map((app, i) => {
          const { big, small, next } = say(app, at[i]);
          return (
            <div key={app.name} className={`${styles.app} ${app.look} ${done && total(app) !== LOWEST ? styles.lost : ''}`}>
              <p className={styles.name}>{at[i] > 0 ? app.name : ' '}</p>
              <div className={styles.price} aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.b
                    key={big}
                    initial={reduce ? false : { y: '70%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { y: '-70%', opacity: 0 }}
                    transition={SPRING}
                    className={at[i] === 0 ? styles.word : ''}
                  >
                    {big}
                  </motion.b>
                </AnimatePresence>
                <span>{small || ' '}</span>
              </div>
              {next ? (
                <button type="button" onClick={() => press(i)} aria-label={`${next}, ${app.name}`} data-cursor-hover="true">
                  {next}
                </button>
              ) : (
                <p className={styles.verdict}>{done && total(app) === LOWEST ? 'Lowest' : ' '}</p>
              )}
            </div>
          );
        })}
      </div>
      <div className={styles.end} role="status">
        {!done && (
          <>
            <p className={styles.count}>{taps === 0 ? 'Nine taps to go.' : `${taps} of 9 taps.`}</p>
            <button type="button" onClick={skip} data-cursor-hover="true">Skip this</button>
          </>
        )}
        {done && (
          <>
            <p className={styles.count}>
              {end === 'skipped' ? 'You skipped it. That’s the point.' : `${taps} taps and ${end} ${end === 1 ? 'second' : 'seconds'}, with the carts filled for you.`}{' '}
              <span>People put the real thing at 5 to 10 minutes, every time.</span>
            </p>
            <button type="button" onClick={again} data-cursor-hover="true">Do it again</button>
          </>
        )}
      </div>
    </section>
  );
}
