import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { useInView, useReducedMotion } from 'framer-motion';
import { Hand, Pause, Play, RotateCcw } from 'lucide-react';
import styles from './Phone.module.css';

const DEMO = '/nivo-demo/index.html';

/** The status bar and home bar from the Nivo drawings, with the Dynamic Island. An orange dot shows while Nivo listens. */
function Chrome({ time, mic }) {
  return (
    <div className={styles.chrome} aria-hidden="true">
      <span className={styles.time}>{time}</span>
      <span className={`${styles.island} ${mic ? styles.open : ''}`}>
        <i className={styles.lens} />
        <i className={styles.mic} />
      </span>
      <svg className={styles.signs} width="74" height="14" viewBox="0 0 74 14" fill="currentColor">
        <rect x="0" y="8.5" width="3.2" height="4" rx="1" />
        <rect x="5" y="6.2" width="3.2" height="6.3" rx="1" />
        <rect x="10" y="3.6" width="3.2" height="8.9" rx="1" />
        <rect x="15" y="1" width="3.2" height="11.5" rx="1" />
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M25.4 5.1a10.2 10.2 0 0 1 14.2 0" />
          <path d="M28.4 8.2a5.9 5.9 0 0 1 8.2 0" />
        </g>
        <circle cx="32.5" cy="11.2" r="1.5" />
        <rect x="47.5" y="1" width="22.5" height="11.5" rx="3.6" fill="none" stroke="currentColor" strokeOpacity="0.4" />
        <rect x="49.3" y="2.8" width="15.5" height="7.9" rx="2" />
        <path d="M71.5 4.9v3.8c.9-.3 1.5-1.1 1.5-1.9s-.6-1.6-1.5-1.9Z" fillOpacity="0.5" />
      </svg>
      <span className={styles.homebar} />
    </div>
  );
}
Chrome.propTypes = { time: PropTypes.string, mic: PropTypes.bool };

/*
 * A real copy of the Nivo demo, on sample data. It runs by itself while it is on screen, and anyone can take over.
 * Nothing loads until it is close. People who prefer reduced motion or save data start it themselves.
 * `still` opens one screen and waits for the visitor. ref.say('1 litre milk') asks for something out loud.
 */
const Phone = forwardRef(function Phone({ play, label, still = false }, ref) {
  const reduce = useReducedMotion();
  const box = useRef(null);
  const frame = useRef(null);
  const near = useInView(box, { once: true, margin: '900px 0px' });
  const onScreen = useInView(box, { amount: 0.3 });
  const [covered, setCovered] = useState(false); // the next scene has slid over it
  const visible = onScreen && !covered;
  const [ready, setReady] = useState(false);
  const [bar, setBar] = useState({ time: '7:55', mic: false });
  const [yours, setYours] = useState(still);
  const [wants, setWants] = useState(null); // null: the visitor has not chosen
  const running = wants ?? !(reduce || navigator.connection?.saveData);

  const tell = useCallback((what) => frame.current?.contentWindow?.postMessage(`nivo:${what}`, window.location.origin), []);
  useImperativeHandle(ref, () => ({ say: (text) => tell(`say:${text}`) }), [tell]);

  useEffect(() => {
    const hear = (e) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      const what = e.data?.nivo;
      if (what === 'here') setReady(true);
      const [, time, mic] = /^bar:(\d+:\d+):(mic)?$/.exec(what) ?? [];
      if (time) setBar({ time, mic: !!mic });
    };
    window.addEventListener('message', hear);
    return () => window.removeEventListener('message', hear);
  }, []);

  useEffect(() => {
    if (!onScreen) return undefined;
    const look = () => {
      if (!box.current) return;
      const r = box.current.getBoundingClientRect();
      const top = document.elementFromPoint(r.left + r.width / 2, Math.min(window.innerHeight - 2, Math.max(2, r.top + r.height / 2)));
      setCovered(!!top && !!top.closest('section') && !box.current.contains(top) && !top.contains(box.current));
    };
    const every = setInterval(look, 500);
    return () => clearInterval(every);
  }, [onScreen]);

  useEffect(() => {
    if (!ready) return;
    if (yours) tell('yours');
    else tell(running && visible ? 'go' : 'pause');
  }, [ready, yours, running, visible, tell]);

  const take = () => {
    setYours(true);
    frame.current?.focus({ preventScroll: true });
  };
  const loop = () => {
    setYours(false);
    setWants(true);
  };

  return (
    <figure className={styles.wrap} ref={box}>
      <div className={styles.device}>
        <div className={styles.body}>
          <div className={styles.glass}>
            {near && (
              <iframe
                ref={frame}
                className={styles.screen}
                src={`${DEMO}?play=${play}`}
                title={`Nivo demo: ${label}`}
                tabIndex={yours ? 0 : -1}
                aria-hidden={!yours}
              />
            )}
            <Chrome {...bar} />
          </div>
          {!yours && <div className={styles.cover} onClick={take} aria-hidden="true" />}
        </div>
      </div>
      {!still && (
        <figcaption className={styles.bar}>
          {yours ? (
            <button type="button" className={styles.btn} onClick={loop} data-cursor-hover="true">
              <RotateCcw size={16} aria-hidden="true" /> Play it for me
            </button>
          ) : (
            <>
              <button
                type="button"
                className={`${styles.btn} ${styles.icon}`}
                onClick={() => setWants(!running)}
                aria-label={`${running ? 'Pause' : 'Play'}: ${label}`}
                data-cursor-hover="true"
              >
                {running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              </button>
              <button type="button" className={styles.btn} onClick={take} aria-label={`Try it yourself: ${label}`} data-cursor-hover="true">
                <Hand size={16} aria-hidden="true" /> Try it yourself
              </button>
            </>
          )}
        </figcaption>
      )}
    </figure>
  );
});
Phone.propTypes = { play: PropTypes.string.isRequired, label: PropTypes.string.isRequired, still: PropTypes.bool };
export default Phone;
