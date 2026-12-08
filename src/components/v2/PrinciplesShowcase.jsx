import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, RotateCcw } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import styles from './V2Sections.module.css';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Clarity under pressure',
    desc: 'Remove upfront setup friction so people keep moving instead of organizing folders before they even start.',
  },
  {
    num: '02',
    title: 'Honest micro-feedback',
    desc: 'Every action deserves a calm, unmistakable response that confirms what happened without interrupting flow.',
  },
  {
    num: '03',
    title: 'Guided focus',
    desc: 'Reveal secondary controls progressively so primary intent always feels light and effortless.',
  },
];

function ClarityProof() {
  const { triggerSound } = useStudio();
  const [simplified, setSimplified] = useState(true);
  const [days, setDays] = useState(3);

  return (
    <div className={styles.proofFrame}>
      <div className={styles.proofHeader}>
        <span className={styles.proofLabel}>
          {simplified ? 'Calm single choice' : 'Before · Overloaded setup'}
        </span>
        <button
          type="button"
          onClick={() => {
            triggerSound('pop');
            setSimplified((v) => !v);
          }}
          className={`${styles.proofActionLink} ${simplified ? styles.proofActionLinkActive : ''}`}
        >
          {simplified ? 'View cluttered' : 'Simplify'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {simplified ? (
          <motion.div
            key="clean"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#141413', marginBottom: '0.85rem' }}>
              Keep this workspace for…
            </div>
            <div className={styles.proofDaysRow}>
              {[1, 3, 7].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    triggerSound('tick');
                    setDays(d);
                  }}
                  className={`${styles.proofDayBtn} ${days === d ? styles.proofDayBtnActive : ''}`}
                >
                  {d}d
                </button>
              ))}
            </div>
            <div style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: '#7c7972' }}>
              Clears automatically in {days} {days === 1 ? 'day' : 'days'}.
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="noisy"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#7c7972', marginBottom: '0.75rem' }}>
              Create New Folder *
            </div>
            <div className={styles.proofNoiseGrid}>
              <div className={styles.proofNoiseField}>Required name *</div>
              <div className={styles.proofNoiseField}>Parent collection ▾</div>
              <div className={styles.proofNoiseField}>Add tags…</div>
              <div className={styles.proofNoiseField}>Retention policy ▾</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FeedbackProof() {
  const { triggerSound } = useStudio();
  const [status, setStatus] = useState('idle');

  const handleSave = () => {
    triggerSound('tick');
    setStatus('saving');
    window.setTimeout(() => {
      triggerSound('pop');
      setStatus('saved');
    }, 450);
  };

  return (
    <div className={styles.proofFrame}>
      <div className={styles.proofHeader}>
        <span className={styles.proofLabel}>Tactile state response</span>
        {status === 'saved' && (
          <button
            type="button"
            className={styles.proofActionLink}
            onClick={() => {
              triggerSound('tick');
              setStatus('idle');
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <RotateCcw size={11} /> Undo
            </span>
          </button>
        )}
      </div>

      <div>
        <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#141413', marginBottom: '0.9rem' }}>
          Captured reference from Safari
        </div>
        <button
          type="button"
          disabled={status === 'saving'}
          onClick={status === 'saved' ? () => setStatus('idle') : handleSave}
          style={{
            border: 'none',
            borderRadius: '999px',
            padding: '0.62rem 1.2rem',
            fontFamily: 'inherit',
            fontSize: '0.84rem',
            fontWeight: 600,
            cursor: 'pointer',
            background: status === 'saved' ? '#1f6e4d' : '#141413',
            color: '#ffffff',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
          {status === 'saved' && <Check size={14} />}
          {status === 'idle' && 'Save reference'}
          {status === 'saving' && 'Saving silently…'}
          {status === 'saved' && 'Saved to Session'}
        </button>
      </div>

      <span style={{ fontSize: '0.78rem', color: '#7c7972' }}>
        {status === 'idle' && 'Tap to feel state reassurance'}
        {status === 'saving' && 'Zero app switching required'}
        {status === 'saved' && 'Quiet confirmation, reversible anytime'}
      </span>
    </div>
  );
}

function FocusProof() {
  const { triggerSound } = useStudio();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={styles.proofFrame}>
      <div className={styles.proofHeader}>
        <span className={styles.proofLabel}>Progressive disclosure</span>
        <button
          type="button"
          onClick={() => {
            triggerSound('tick');
            setExpanded((v) => !v);
          }}
          className={`${styles.proofActionLink} ${expanded ? styles.proofActionLinkActive : ''}`}
        >
          {expanded ? 'Hide details' : 'Show more controls'}
        </button>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '0.95rem', color: '#141413' }}>AI Writing Research</strong>
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#2e5bff' }}>3 days left</span>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                overflow: 'hidden',
                marginTop: '0.9rem',
                paddingTop: '0.85rem',
                borderTop: '1px solid #ece8de',
                fontSize: '0.8rem',
                color: '#65635d',
              }}
            >
              9 captures · Export note · Extend +3 days · Move to Stash
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <span style={{ fontSize: '0.78rem', color: '#7c7972' }}>
        Secondary controls stay tucked away until asked for.
      </span>
    </div>
  );
}

export default function PrinciplesShowcase() {
  const { triggerSound } = useStudio();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className={styles.v2Section} aria-labelledby="v2-principles-heading">
      <div className={styles.v2Inner}>
        <div className={styles.v2Header}>
          <span className={styles.v2Eyebrow}>How I design</span>
          <h2 id="v2-principles-heading" className={styles.v2Heading}>
            Three things I <em>care about.</em>
          </h2>
          <p className={styles.v2Lead}>
            Click through each principle to test the interaction detail behind it.
          </p>
        </div>

        <div className={styles.principlesGrid}>
          <div className={styles.principleList} role="tablist" aria-label="Three design principles">
            {PRINCIPLES.map((p, idx) => {
              const isActive = activeIdx === idx;
              return (
                <div key={p.num} className={styles.principleItem}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      triggerSound('tick');
                      setActiveIdx(idx);
                    }}
                    className={`${styles.principleBtn} ${isActive ? styles.principleBtnActive : ''}`}
                    data-cursor-hover="true"
                  >
                    <span className={styles.principleNum}>{p.num}</span>
                    <span className={styles.principleTitle}>{p.title}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className={styles.principleDesc}
                        style={{ overflow: 'hidden' }}
                      >
                        {p.desc}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div>
            {activeIdx === 0 && <ClarityProof />}
            {activeIdx === 1 && <FeedbackProof />}
            {activeIdx === 2 && <FocusProof />}
          </div>
        </div>
      </div>
    </section>
  );
}
