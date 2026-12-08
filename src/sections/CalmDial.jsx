import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Loader2,
  AlertTriangle,
  Crop,
  Type,
  Image as ImageIcon,
  Link2,
  Tag,
  Share2,
  Folder,
  Camera,
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import styles from './CalmDial.module.css';

/*
 * One dial, three principles. Every product starts noisy; dragging toward
 * "calm" removes friction from three tiny interfaces at once.
 * Each noisy element carries the dial value at which it disappears.
 */

const SETUP_FIELDS = [
  { id: 'name', label: 'Folder name *', until: 22, tilt: -2.5 },
  { id: 'parent', label: 'Parent collection ▾', until: 40, tilt: 2 },
  { id: 'tags', label: 'Add tags…', until: 55, tilt: -1.5 },
  { id: 'retention', label: 'Retention policy ▾', until: 70, tilt: 3 },
];

const FEEDBACK_NOISE = [
  { id: 'spin', label: 'Processing…', Icon: Loader2, until: 28, tone: 'muted', tilt: 2 },
  { id: 'warn', label: 'Something may have failed', Icon: AlertTriangle, until: 48, tone: 'warn', tilt: -3 },
  { id: 'sync', label: 'Sync status: unknown', Icon: null, until: 66, tone: 'muted', tilt: 1.5 },
];

const TOOLBAR = [
  { id: 'crop', Icon: Crop, until: 20 },
  { id: 'type', Icon: Type, until: 30 },
  { id: 'img', Icon: ImageIcon, until: 40 },
  { id: 'link', Icon: Link2, until: 50 },
  { id: 'tag', Icon: Tag, until: 58 },
  { id: 'share', Icon: Share2, until: 66 },
  { id: 'folder', Icon: Folder, until: 74 },
];

const CALM_AT = 78;

const pop = {
  initial: { opacity: 0, scale: 0.92 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.85, filter: 'blur(4px)' },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
};

function jitter(t, tilt) {
  return tilt * Math.max(0, 1 - t / CALM_AT);
}

/* A reviewer's pen note on the screen: what is wrong, then what got fixed. */
function Critique({ calm, noisy, fixed }) {
  const text = calm ? fixed : noisy;
  return (
    <div className={`${styles.critique} ${calm ? styles.critiqueCalm : ''}`} aria-hidden="true">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={text}
          className={styles.critiqueText}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22 }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
      <svg className={styles.critiqueLine} viewBox="0 0 100 8" preserveAspectRatio="none">
        <motion.path
          key={calm ? 'calm' : 'noisy'}
          d={calm ? 'M2 5 Q 30 2, 55 4 T 98 3' : 'M2 4 Q 12 1, 22 5 T 42 4 T 62 5 T 82 3 T 98 5'}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </svg>
    </div>
  );
}

function ClarityScreen({ t }) {
  const calm = t >= CALM_AT;
  return (
    <div className={styles.screen}>
      <span className={styles.screenLabel}>{calm ? 'New session' : 'Create new folder'}</span>
      <div className={styles.stack}>
        <AnimatePresence mode="popLayout" initial={false}>
          {!calm &&
            SETUP_FIELDS.filter((f) => t < f.until).map((f) => (
              <motion.div
                key={f.id}
                layout
                {...pop}
                className={styles.noiseField}
                style={{ rotate: jitter(t, f.tilt) }}
              >
                {f.label}
              </motion.div>
            ))}
          {calm && (
            <motion.div key="calm" layout {...pop} className={styles.calmBlock}>
              <span className={styles.calmQuestion}>Keep this for…</span>
              <div className={styles.dayRow}>
                {['1d', '3d', '7d'].map((d) => (
                  <span key={d} className={`${styles.dayChip} ${d === '3d' ? styles.dayChipOn : ''}`}>
                    {d}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Critique
        calm={calm}
        noisy={(() => {
          const n = SETUP_FIELDS.filter((f) => t < f.until).length;
          return n > 1 ? `${n} decisions before they start` : 'still a form…';
        })()}
        fixed="one question. ship it."
      />
    </div>
  );
}

function FeedbackScreen({ t }) {
  const calm = t >= CALM_AT;
  return (
    <div className={styles.screen}>
      <span className={styles.screenLabel}>Save reference</span>
      <div className={styles.stack}>
        <AnimatePresence mode="popLayout" initial={false}>
          {!calm &&
            FEEDBACK_NOISE.filter((n) => t < n.until).map(({ id, label, Icon, tone, tilt }) => (
              <motion.div
                key={id}
                layout
                {...pop}
                className={`${styles.toast} ${tone === 'warn' ? styles.toastWarn : ''}`}
                style={{ rotate: jitter(t, tilt) }}
              >
                {Icon && <Icon size={13} className={id === 'spin' ? styles.spin : undefined} />}
                {label}
              </motion.div>
            ))}
          {calm && (
            <motion.div key="calm" layout {...pop} className={styles.savedPill}>
              <Check size={14} strokeWidth={2.5} />
              Saved to Session
              <span className={styles.undo}>Undo</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Critique
        calm={calm}
        noisy={FEEDBACK_NOISE.filter((n) => t < n.until).length > 1 ? 'so… which one is true?' : 'still vague'}
        fixed="clear, and undoable."
      />
    </div>
  );
}

function FocusScreen({ t }) {
  const calm = t >= CALM_AT;
  const left = TOOLBAR.filter((b) => t < b.until);
  return (
    <div className={styles.screen}>
      <span className={styles.screenLabel}>Capture toolbar</span>
      <div className={styles.toolbar}>
        <AnimatePresence mode="popLayout" initial={false}>
          {left.map(({ id, Icon }, i) => (
            <motion.span
              key={id}
              layout
              {...pop}
              className={styles.toolBtn}
              style={{ rotate: jitter(t, i % 2 ? 4 : -4) }}
            >
              <Icon size={14} />
            </motion.span>
          ))}
          <motion.span
            key="primary"
            layout
            className={`${styles.primaryTool} ${calm ? styles.primaryToolCalm : ''}`}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Camera size={15} />
            {calm && <span>Capture</span>}
          </motion.span>
        </AnimatePresence>
      </div>
      <Critique
        calm={calm}
        noisy={`${left.length + 1} buttons, zero hierarchy`}
        fixed="intent first."
      />
    </div>
  );
}

const PRINCIPLES = [
  {
    num: '01',
    title: 'Clarity under pressure',
    desc: 'Ask for one decision, not a form. Setup should never stand between someone and their work.',
    Screen: ClarityScreen,
  },
  {
    num: '02',
    title: 'Honest micro-feedback',
    desc: 'Every action gets one calm, unmistakable answer and a way back.',
    Screen: FeedbackScreen,
  },
  {
    num: '03',
    title: 'Guided focus',
    desc: 'Lead with the primary intent. Secondary controls wait until they are asked for.',
    Screen: FocusScreen,
  },
];

export default function CalmDial() {
  const { triggerSound } = useStudio();
  const [t, setT] = useState(8);
  const [touched, setTouched] = useState(false);
  const wasCalm = useRef(false);

  const handleChange = (e) => {
    const next = Number(e.target.value);
    setT(next);
    if (!touched) setTouched(true);
    const calm = next >= CALM_AT;
    if (calm !== wasCalm.current) {
      wasCalm.current = calm;
      triggerSound(calm ? 'pop' : 'tick');
    }
  };

  const calm = t >= CALM_AT;

  return (
    <section
      className={`${styles.section} ${calm ? styles.isCalm : ''}`}
      style={{ '--calm': t / 100 }}
      aria-labelledby="calm-dial-heading"
    >
      <div className={styles.inner}>
        <header className={styles.head}>
          <span className={styles.eyebrow}>How I design</span>
          <h2 id="calm-dial-heading" className={styles.heading}>
            Three things I <em>care about.</em>
          </h2>
          <p className={styles.lead}>
            Every product starts noisy. Drag the dial and watch three principles quiet it down.
          </p>
        </header>

        <div className={styles.dial}>
          <span className={styles.dialEnd}>Noisy</span>
          <div className={styles.trackWrap}>
            <div className={styles.ticks} aria-hidden="true">
              {Array.from({ length: 41 }).map((_, i) => (
                <span key={i} className={i % 10 === 0 ? styles.tickMajor : styles.tick} />
              ))}
            </div>
            <div className={styles.fill} style={{ width: `${t}%` }} aria-hidden="true" />
            <input
              type="range"
              min="0"
              max="100"
              value={t}
              onChange={handleChange}
              className={`${styles.range} ${touched ? '' : styles.rangeHint}`}
              aria-label="Calm level"
              aria-valuetext={calm ? 'Calm' : `${t}% calm`}
              data-cursor-hover="true"
            />
          </div>
          <span className={`${styles.dialEnd} ${calm ? styles.dialEndOn : ''}`}>Calm</span>
        </div>

        <div className={styles.grid}>
          {PRINCIPLES.map(({ num, title, desc, Screen }) => (
            <article key={num} className={styles.card}>
              <Screen t={t} />
              <div className={styles.cardText}>
                <span className={styles.num}>{num}</span>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
