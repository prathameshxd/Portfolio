import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Smile, Meh, Frown, HelpCircle } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import styles from '../../pages/Session.module.css';

/* =========================================================================
   1. DESIGN PROCESS ASCENDING BEZIER CURVE
   ========================================================================= */
const PROCESS_STEPS = [
  { num: '01', label: 'Research', desc: 'Survey, interview and competitor analysis', leftPct: 10, dotY: 268 },
  { num: '02', label: 'Define', desc: 'Insights, primary persona and core needs', leftPct: 30, dotY: 222 },
  { num: '03', label: 'Structure', desc: 'Information architecture and user flows', leftPct: 50, dotY: 162 },
  { num: '04', label: 'Explore', desc: 'Sketches, wireframes and revisions', leftPct: 70, dotY: 88 },
  { num: '05', label: 'Design', desc: 'Design system, UI and key interactions', leftPct: 90, dotY: 42 },
];

export function ProcessCurveSection() {
  const { triggerSound } = useStudio();
  const [activeStep, setActiveStep] = useState('01');

  return (
    <section className={styles.ambientSection}>
      <div className={`${styles.glowBlob} ${styles.glowMidLeft}`} aria-hidden="true" />
      <div className={styles.sectionInner}>
        <span className={styles.eyebrow}>My Design Process</span>
        <h2 className={styles.processHeading}>
          From scattered references
          <br />
          to <strong>Session.</strong>
        </h2>
        <p className={styles.processSub}>
          How research shaped the structure, interactions and visual design.
        </p>

        <div className={styles.processDiagramWrap}>
          <div className={styles.processDesktopStage}>
            <svg
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              style={{ width: '100%', height: '320px', overflow: 'visible' }}
            >
              <defs>
                <linearGradient id="curveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(91,124,255,0.22)" />
                  <stop offset="100%" stopColor="rgba(43,63,178,0.45)" />
                </linearGradient>
              </defs>

              <motion.path
                d="M 0 285 C 120 278, 180 255, 300 222 C 410 192, 430 175, 500 162 C 600 144, 620 100, 700 88 C 800 72, 830 46, 1000 36"
                fill="none"
                stroke="url(#curveGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.3 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />

              {PROCESS_STEPS.map((step) => {
                const xPos = step.leftPct * 10;
                const isSelected = activeStep === step.num;
                return (
                  <g key={step.num}>
                    <line
                      x1={xPos}
                      y1={step.dotY}
                      x2={xPos}
                      y2={315}
                      stroke={isSelected ? '#2b3fb2' : 'rgba(91,124,255,0.35)'}
                      strokeWidth={isSelected ? 2 : 1.2}
                    />
                    <motion.circle
                      cx={xPos}
                      cy={step.dotY}
                      r={isSelected ? 8 : 5.5}
                      fill="#2b3fb2"
                      stroke="#ffffff"
                      strokeWidth={3}
                      animate={{ scale: isSelected ? 1.25 : 1 }}
                      style={{ filter: 'drop-shadow(0 0 8px rgba(43,63,178,0.55))' }}
                    />
                  </g>
                );
              })}
            </svg>

            {PROCESS_STEPS.map((step) => {
              const isSelected = activeStep === step.num;
              return (
                <div
                  key={step.num}
                  className={styles.processStepAnchor}
                  style={{ left: `${step.leftPct}%`, top: `${step.dotY - 52}px` }}
                >
                  <motion.span
                    animate={{ y: isSelected ? -4 : 0, scale: isSelected ? 1.12 : 1 }}
                    style={{
                      fontSize: '1.35rem',
                      fontWeight: 700,
                      color: isSelected ? '#2b3fb2' : '#5b7cff',
                      marginBottom: `${Math.max(300 - step.dotY + 34, 48)}px`,
                    }}
                  >
                    {step.num}
                  </motion.span>

                  <button
                    type="button"
                    className={`${styles.processPillBtn} ${
                      isSelected ? styles.processPillBtnActive : ''
                    }`}
                    onMouseEnter={() => {
                      triggerSound('tick');
                      setActiveStep(step.num);
                    }}
                    onClick={() => {
                      triggerSound('pop');
                      setActiveStep(step.num);
                    }}
                    data-cursor-hover="true"
                  >
                    {step.label}
                  </button>

                  <motion.p
                    animate={{ opacity: isSelected ? 1 : 0.7 }}
                    style={{
                      marginTop: '0.75rem',
                      fontSize: '0.84rem',
                      lineHeight: 1.45,
                      color: isSelected ? '#1b2230' : '#5b7cff',
                      fontWeight: isSelected ? 600 : 500,
                    }}
                  >
                    {step.desc}
                  </motion.p>
                </div>
              );
            })}
          </div>

          <div className={styles.processMobileGrid}>
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e4e9f2',
                  borderRadius: '16px',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#2b3fb2' }}>
                  {step.num}
                </span>
                <div>
                  <strong style={{ display: 'block', color: '#1b2230' }}>{step.label}</strong>
                  <span style={{ fontSize: '0.85rem', color: '#5c6270' }}>{step.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   2. USER JOURNEY MAP
   ========================================================================= */
const JOURNEY_STAGES = [
  {
    id: 'search',
    label: 'Search',
    emotion: 'Focused',
    Icon: Smile,
    iconBg: '#fef3c7',
    iconColor: '#d97706',
    topPct: 18,
    leftPct: 6,
    action: 'Searches on the phone and keeps useful pages open to avoid losing them.',
    thought: 'I need the useful part quickly.',
    opportunity: 'Give each short-term task a clear place to start.',
  },
  {
    id: 'save',
    label: 'Save',
    emotion: 'Rushed',
    Icon: Meh,
    iconBg: '#e0e7ff',
    iconColor: '#4338ca',
    topPct: 44,
    leftPct: 31,
    action: 'Takes screenshots, copies text and sends links to a personal chat.',
    thought: 'I only need this briefly. Filing it feels like extra work.',
    opportunity: 'Make collecting quick, with minimal naming or filing.',
  },
  {
    id: 'find',
    label: 'Find & use',
    emotion: 'Frustrated',
    Icon: Frown,
    iconBg: '#fee2e2',
    iconColor: '#dc2626',
    topPct: 69,
    leftPct: 56,
    action: 'Checks tabs, photos and messages to find references and use the information.',
    thought: 'Where did I save that detail?',
    opportunity: 'Keep related references together, with source links when available.',
  },
  {
    id: 'move',
    label: 'Move on',
    emotion: 'Uncertain',
    Icon: HelpCircle,
    iconBg: '#e2e8f0',
    iconColor: '#475569',
    topPct: 56,
    leftPct: 80,
    action: 'Finishes the task and moves on. Tabs, screenshots and saved messages remain.',
    thought: "I'll clear it later. I might still need it.",
    opportunity: 'Make it easy to keep useful items and clear the rest on a chosen date.',
  },
];

export function JourneyMapSection() {
  const { triggerSound } = useStudio();
  const [selectedStage, setSelectedStage] = useState(null);
  const [mobileStageIdx, setMobileStageIdx] = useState(0);

  const activeMobileStage = JOURNEY_STAGES[mobileStageIdx];
  const ActiveMobileIcon = activeMobileStage.Icon;

  return (
    <section className={styles.sectionInner} style={{ paddingTop: '2rem' }}>
      <div className={styles.journeyBoard}>
        <span className={styles.eyebrow}>Journey map</span>
        <h2 className={styles.journeyTitle}>How a quick research task becomes lasting clutter.</h2>
        <p className={styles.journeySub}>
          Four stages summarised from the research journey in FigJam.
        </p>

        <div className={styles.desktopOnly}>
          <div className={styles.journeyGrid}>
            <div />
            {JOURNEY_STAGES.map((stage) => {
              const isActive = selectedStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  className={`${styles.journeyStagePill} ${
                    isActive ? styles.journeyStagePillActive : ''
                  }`}
                  onMouseEnter={() => {
                    triggerSound('tick');
                    setSelectedStage(stage.id);
                  }}
                  onMouseLeave={() => setSelectedStage(null)}
                  onClick={() => setSelectedStage(isActive ? null : stage.id)}
                  data-cursor-hover="true"
                >
                  {stage.label}
                </button>
              );
            })}

            <div className={styles.journeyRowHeader}>Feelings &amp; emotions</div>
            <div className={styles.emotionGraphBand}>
              <svg
                viewBox="0 0 800 175"
                preserveAspectRatio="none"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              >
                <motion.path
                  d="M 40 120 C 70 85, 85 45, 130 45 C 210 45, 250 85, 320 88 C 420 92, 460 130, 540 130 C 630 130, 680 105, 760 108"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
              </svg>

              {JOURNEY_STAGES.map((stage) => {
                const IconComp = stage.Icon;
                const isSelected = selectedStage === stage.id;
                return (
                  <motion.div
                    key={stage.id}
                    className={styles.emotionNodePill}
                    style={{ top: `${stage.topPct}%`, left: `${stage.leftPct}%` }}
                    animate={{
                      scale: isSelected ? 1.12 : 1,
                      borderColor: isSelected ? '#2b3fb2' : '#94a3b8',
                    }}
                    onMouseEnter={() => setSelectedStage(stage.id)}
                    onMouseLeave={() => setSelectedStage(null)}
                  >
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: stage.iconBg,
                        color: stage.iconColor,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <IconComp size={14} />
                    </span>
                    <span>{stage.emotion}</span>
                  </motion.div>
                );
              })}
            </div>

            <div className={styles.journeyRowHeader}>Actions</div>
            {JOURNEY_STAGES.map((stage) => (
              <div
                key={`${stage.id}-action`}
                className={`${styles.journeyCell} ${
                  selectedStage === stage.id
                    ? styles.journeyCellActive
                    : selectedStage
                    ? styles.journeyCellDimmed
                    : ''
                }`}
              >
                {stage.action}
              </div>
            ))}

            <div className={styles.journeyRowHeader}>Thoughts</div>
            {JOURNEY_STAGES.map((stage) => (
              <div
                key={`${stage.id}-thought`}
                className={`${styles.journeyCell} ${
                  selectedStage === stage.id
                    ? styles.journeyCellActive
                    : selectedStage
                    ? styles.journeyCellDimmed
                    : ''
                }`}
              >
                {stage.thought}
              </div>
            ))}

            <div className={styles.journeyRowHeader}>Opportunities</div>
            {JOURNEY_STAGES.map((stage) => (
              <div
                key={`${stage.id}-opp`}
                className={`${styles.journeyCell} ${styles.journeyOppCell} ${
                  selectedStage === stage.id
                    ? styles.journeyCellActive
                    : selectedStage
                    ? styles.journeyCellDimmed
                    : ''
                }`}
              >
                {stage.opportunity}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.mobileOnly}>
          <div className={styles.mobilePillTabs} role="tablist" aria-label="Journey stages">
            {JOURNEY_STAGES.map((stage, idx) => (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={mobileStageIdx === idx}
                onClick={() => {
                  triggerSound('tick');
                  setMobileStageIdx(idx);
                }}
                className={`${styles.mobilePillBtn} ${
                  mobileStageIdx === idx ? styles.mobilePillBtnActive : ''
                }`}
              >
                {stage.label}
              </button>
            ))}
          </div>

          <div className={styles.mobileJourneyCard}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.45rem 0.85rem',
                borderRadius: '999px',
                background: '#f3f4f6',
                width: 'fit-content',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: '#111827',
              }}
            >
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: activeMobileStage.iconBg,
                  color: activeMobileStage.iconColor,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ActiveMobileIcon size={14} />
              </span>
              Feeling: {activeMobileStage.emotion}
            </div>

            <div className={styles.mobileJourneyBlock}>
              <strong>Actions</strong>
              <p>{activeMobileStage.action}</p>
            </div>
            <div className={styles.mobileJourneyBlock}>
              <strong>Thoughts</strong>
              <p>{activeMobileStage.thought}</p>
            </div>
            <div className={`${styles.mobileJourneyBlock} ${styles.mobileJourneyOpp}`}>
              <strong>Opportunity</strong>
              <p>{activeMobileStage.opportunity}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   3. NEEDS & DESIGN PRIORITIES
   ========================================================================= */
const PRIORITIES = [
  {
    num: '01',
    title: 'Make collecting easy',
    desc: 'Save references with minimal setup and interruption.',
    basis: 'Organising and switching apps can interrupt research.',
    variant: styles.priorityPink,
  },
  {
    num: '02',
    title: 'Keep the task together',
    desc: 'Bring screenshots, links, text and notes into one workspace to revisit.',
    basis: 'References become scattered across tabs, photos and messages.',
    variant: styles.priorityLavender,
  },
  {
    num: '03',
    title: 'Make cleanup manageable',
    desc: 'Give people clear choices about what stays and when content clears.',
    basis: 'Cleanup is often postponed until storage becomes a problem.',
    variant: `${styles.priorityPink} ${styles.priorityThird}`,
  },
];

export function NeedsPrioritiesSection() {
  const { triggerSound } = useStudio();
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section className={styles.ambientSection}>
      <div className={`${styles.glowBlob} ${styles.glowMidRight}`} aria-hidden="true" />
      <div className={styles.sectionInner}>
        <span className={styles.eyebrow}>From insights to direction</span>
        <h2 className={styles.prioritiesHeadline}>
          Keep the research.
          <br />
          Lose the clutter.
        </h2>
        <p className={styles.prioritiesIntro}>
          People need a quick way to keep related references together, find them when needed and
          clear what is no longer useful after the task ends.
        </p>

        <span className={styles.eyebrow} style={{ fontSize: '0.72rem', marginBottom: '0.5rem' }}>
          Three priorities that guided the design
        </span>

        <div className={styles.prioritiesStage}>
          <svg
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            className={styles.prioritySplinesSvg}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          >
            <motion.path
              d="M 160 280 C 260 390, 440 390, 560 330"
              fill="none"
              stroke={hoveredIdx === 0 || hoveredIdx === 1 ? '#2b3fb2' : '#5b7cff'}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            />
            <motion.path
              d="M 550 120 C 660 20, 880 70, 990 190"
              fill="none"
              stroke={hoveredIdx === 1 || hoveredIdx === 2 ? '#2b3fb2' : '#5b7cff'}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
            />
          </svg>

          {PRIORITIES.map((p, idx) => (
            <motion.div
              key={p.num}
              className={`${styles.priorityCard} ${p.variant}`}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              onMouseEnter={() => {
                triggerSound('tick');
                setHoveredIdx(idx);
              }}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className={styles.priorityNum}>{p.num}</div>
              <h3 className={styles.priorityTitle}>{p.title}</h3>
              <p className={styles.priorityDesc}>{p.desc}</p>
              <div className={styles.researchBasisLabel}>Research basis</div>
              <p className={styles.researchBasisText}>{p.basis}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   4. EXACT FIGMA INFORMATION ARCHITECTURE (1312x918 PROPORTIONAL CANVAS)
   ========================================================================= */
const IA_NODES = [
  // Onboarding top strip
  { label: 'Splash', x: 0, y: 28, w: 142, blue: true, branch: 'onboarding' },
  { label: 'Onboarding', x: 185, y: 28, w: 172, blue: true, branch: 'onboarding' },
  { label: 'Permission setup', x: 400, y: 28, w: 206, blue: true, branch: 'onboarding' },
  { label: 'Home', x: 650, y: 28, w: 150, blue: true, branch: 'onboarding' },

  // Root
  { label: 'Session', x: 0, y: 455, w: 130, blue: false, branch: 'root' },

  // Primary Hubs
  { label: 'Home', x: 180, y: 228, w: 160, blue: true, branch: 'home' },
  { label: 'Stash', x: 180, y: 548, w: 160, blue: true, branch: 'stash' },
  { label: 'Profile', x: 180, y: 787, w: 160, blue: true, branch: 'profile' },

  // Home children
  { label: 'Start research', x: 400, y: 150, w: 194, blue: false, branch: 'home' },
  { label: 'Active research', x: 400, y: 228, w: 194, blue: false, branch: 'home' },
  { label: 'Recent & favourites', x: 400, y: 306, w: 194, blue: false, branch: 'home' },
  { label: 'Research setup', x: 662, y: 150, w: 196, blue: false, branch: 'home' },
  { label: 'Name (optional) · Duration', x: 920, y: 150, w: 330, blue: false, branch: 'home' },
  { label: 'Workspace', x: 662, y: 260, w: 196, blue: true, branch: 'home' },
  { label: 'Screenshots · Links & text · Notes', x: 920, y: 260, w: 372, blue: false, branch: 'home' },
  { label: 'Pause / Resume · Stop research', x: 920, y: 318, w: 372, blue: false, branch: 'home' },
  { label: 'Keep items · Extend time', x: 920, y: 376, w: 372, blue: false, branch: 'home' },
  { label: 'Export · Clear workspace', x: 920, y: 434, w: 372, blue: false, branch: 'home' },

  // Stash children
  { label: 'All research', x: 400, y: 502, w: 194, blue: false, branch: 'stash' },
  { label: 'Kept items', x: 400, y: 560, w: 194, blue: false, branch: 'stash' },
  { label: 'Search & filters', x: 400, y: 618, w: 194, blue: false, branch: 'stash' },
  { label: 'Workspace', x: 662, y: 502, w: 196, blue: true, branch: 'stash' },
  { label: 'Item details', x: 662, y: 560, w: 196, blue: true, branch: 'stash' },
  { label: 'View source · Export · Remove', x: 920, y: 560, w: 372, blue: false, branch: 'stash' },

  // Profile children
  { label: 'Research defaults', x: 400, y: 700, w: 240, blue: true, branch: 'profile' },
  { label: 'Permissions & privacy', x: 400, y: 758, w: 240, blue: true, branch: 'profile' },
  { label: 'Storage', x: 400, y: 816, w: 240, blue: true, branch: 'profile' },
  { label: 'Help & feedback', x: 400, y: 874, w: 240, blue: true, branch: 'profile' },
  { label: 'Duration · Reminders', x: 720, y: 700, w: 320, blue: false, branch: 'profile' },
  { label: 'Storage used · Clear temporary data', x: 720, y: 816, w: 420, blue: false, branch: 'profile' },
];

const IA_PATHS = [
  { d: 'M12 0.75C33.5 0.75 33.5 0.75 55 0.75', branch: 'onboarding' },
  { d: 'M227 0.75C248.5 0.75 248.5 0.75 270 0.75', branch: 'onboarding' },
  { d: 'M476 0.75C498 0.75 498 0.75 520 0.75', branch: 'onboarding' },
  { d: 'M0 427.75C25 427.75 25 200.75 50 200.75', branch: 'home' },
  { d: 'M0 427.75C25 427.75 25 520.75 50 520.75', branch: 'stash' },
  { d: 'M0 427.75C25 427.75 25 759.75 50 759.75', branch: 'profile' },
  { d: 'M210 200.75C240 200.75 240 122.75 270 122.75', branch: 'home' },
  { d: 'M210 200.75C240 200.75 240 200.75 270 200.75', branch: 'home' },
  { d: 'M210 200.75C240 200.75 240 278.75 270 278.75', branch: 'home' },
  { d: 'M464 122.75C498 122.75 498 122.75 532 122.75', branch: 'home' },
  { d: 'M728 122.75C759 122.75 759 122.75 790 122.75', branch: 'home' },
  { d: 'M464 200.75C498 200.75 498 232.75 532 232.75', branch: 'home' },
  { d: 'M464 278.75C498 278.75 498 232.75 532 232.75', branch: 'home' },
  { d: 'M728 232.75C759 232.75 759 232.75 790 232.75', branch: 'home' },
  { d: 'M728 232.75C759 232.75 759 290.75 790 290.75', branch: 'home' },
  { d: 'M728 232.75C759 232.75 759 348.75 790 348.75', branch: 'home' },
  { d: 'M728 232.75C759 232.75 759 406.75 790 406.75', branch: 'home' },
  { d: 'M210 520.75C240 520.75 240 474.75 270 474.75', branch: 'stash' },
  { d: 'M210 520.75C240 520.75 240 532.75 270 532.75', branch: 'stash' },
  { d: 'M210 520.75C240 520.75 240 590.75 270 590.75', branch: 'stash' },
  { d: 'M464 474.75C498 474.75 498 474.75 532 474.75', branch: 'stash' },
  { d: 'M464 532.75C498 532.75 498 532.75 532 532.75', branch: 'stash' },
  { d: 'M728 532.75C759 532.75 759 532.75 790 532.75', branch: 'stash' },
  { d: 'M210 759.75C240 759.75 240 672.75 270 672.75', branch: 'profile' },
  { d: 'M210 759.75C240 759.75 240 730.75 270 730.75', branch: 'profile' },
  { d: 'M210 759.75C240 759.75 240 788.75 270 788.75', branch: 'profile' },
  { d: 'M210 759.75C240 759.75 240 846.75 270 846.75', branch: 'profile' },
  { d: 'M510 672.75C550 672.75 550 672.75 590 672.75', branch: 'profile' },
  { d: 'M510 788.75C550 788.75 550 788.75 590 788.75', branch: 'profile' },
];

const IA_MOBILE_BRANCHES = {
  home: {
    hub: 'Home',
    children: [
      { label: 'Start research', sub: ['Research setup', 'Name (optional) · Duration'] },
      {
        label: 'Active research',
        sub: [
          'Workspace',
          'Screenshots · Links & text · Notes',
          'Pause / Resume · Stop research',
          'Keep items · Extend time',
          'Export · Clear workspace',
        ],
      },
      { label: 'Recent & favourites', sub: ['Workspace'] },
    ],
  },
  stash: {
    hub: 'Stash',
    children: [
      { label: 'All research', sub: ['Workspace'] },
      { label: 'Kept items', sub: ['Item details', 'View source · Export · Remove'] },
      { label: 'Search & filters', sub: [] },
    ],
  },
  profile: {
    hub: 'Profile',
    children: [
      { label: 'Research defaults', sub: ['Duration · Reminders'] },
      { label: 'Permissions & privacy', sub: [] },
      { label: 'Storage', sub: ['Storage used · Clear temporary data'] },
      { label: 'Help & feedback', sub: [] },
    ],
  },
  onboarding: {
    hub: 'First Visit Flow',
    children: [
      { label: 'Splash', sub: [] },
      { label: 'Onboarding', sub: [] },
      { label: 'Permission setup', sub: ['Optional · set up now or later'] },
      { label: 'Home', sub: [] },
    ],
  },
};

export function InfoArchSection() {
  const { triggerSound } = useStudio();
  const [hoveredBranch, setHoveredBranch] = useState(null);
  const [mobileIaTab, setMobileIaTab] = useState('home');

  const activeIaBranch = IA_MOBILE_BRANCHES[mobileIaTab];

  return (
    <section className={styles.ambientSection}>
      <div className={`${styles.glowBlob} ${styles.glowTopLeft}`} aria-hidden="true" />
      <div className={`${styles.glowBlob} ${styles.glowMidRight}`} aria-hidden="true" />
      <div className={styles.sectionInner}>
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <span className={styles.eyebrow}>Information Architecture</span>
        </div>
        <h2 className={styles.pcHeading} style={{ marginBottom: '2rem' }}>
          A place for every part of the task.
        </h2>

        <div className={styles.desktopOnly}>
          <div className={styles.exactDiagramScroll}>
            <div className={styles.exactCanvasIA}>
              {/* SVG Cubic Bezier Tree Connectors positioned identically to Figma */}
              <svg
                viewBox="0 0 790 847.5"
                style={{
                  position: 'absolute',
                  left: `${(130 / 1312) * 100}%`,
                  top: `${(50 / 918) * 100}%`,
                  width: `${(790 / 1312) * 100}%`,
                  height: `${(847.5 / 918) * 100}%`,
                  overflow: 'visible',
                  pointerEvents: 'none',
                }}
              >
                {IA_PATHS.map((p, i) => {
                  const isActive = hoveredBranch === p.branch;
                  const isDimmed = hoveredBranch && hoveredBranch !== 'root' && !isActive;
                  return (
                    <motion.path
                      key={i}
                      d={p.d}
                      fill="none"
                      stroke={isActive ? '#2b3fb2' : '#C9D3EF'}
                      strokeWidth={isActive ? 2.2 : 1.5}
                      animate={{ opacity: isDimmed ? 0.22 : 1 }}
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: i * 0.015 }}
                    />
                  );
                })}
              </svg>

              {/* Caption beneath Permission setup */}
              <span
                style={{
                  position: 'absolute',
                  left: `${(421 / 1312) * 100}%`,
                  top: `${(81 / 918) * 100}%`,
                  fontSize: 'clamp(10px, 0.95vw, 13px)',
                  fontWeight: 500,
                  color: '#5c6270',
                  whiteSpace: 'nowrap',
                }}
              >
                Optional · set up now or later
              </span>

              {/* Interactive Positioned Pill Nodes */}
              {IA_NODES.map((node, i) => {
                const isHighlighted = hoveredBranch === node.branch;
                const isDimmed = hoveredBranch && hoveredBranch !== 'root' && node.branch !== 'root' && !isHighlighted;
                return (
                  <motion.button
                    key={`${node.label}-${i}`}
                    type="button"
                    onMouseEnter={() => {
                      triggerSound('tick');
                      setHoveredBranch(node.branch);
                    }}
                    onMouseLeave={() => setHoveredBranch(null)}
                    onClick={() => setHoveredBranch(hoveredBranch === node.branch ? null : node.branch)}
                    className={node.blue ? styles.exactNodeBlue : styles.exactNodeOutline}
                    animate={{
                      opacity: isDimmed ? 0.35 : 1,
                      scale: isHighlighted ? 1.03 : 1,
                    }}
                    style={{
                      left: `${(node.x / 1312) * 100}%`,
                      top: `${(node.y / 918) * 100}%`,
                      width: `${(node.w / 1312) * 100}%`,
                      height: `${(44 / 918) * 100}%`,
                    }}
                    data-cursor-hover="true"
                  >
                    {node.label}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.mobileOnly}>
          <div className={styles.mobilePillTabs} role="tablist" aria-label="Information architecture branches">
            {[
              { id: 'home', label: 'Home' },
              { id: 'stash', label: 'Stash' },
              { id: 'profile', label: 'Profile' },
              { id: 'onboarding', label: 'Onboarding' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={mobileIaTab === tab.id}
                onClick={() => {
                  triggerSound('tick');
                  setMobileIaTab(tab.id);
                }}
                className={`${styles.mobilePillBtn} ${
                  mobileIaTab === tab.id ? styles.mobilePillBtnActive : ''
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.mobileTreeWrap}>
            <div className={styles.mobileTreeRoot}>
              <span className={styles.nodePillBlue}>Session · {activeIaBranch.hub}</span>
            </div>
            <div className={styles.mobileTreeGrid}>
              {activeIaBranch.children.map((child) => (
                <div key={child.label} className={styles.mobileTreeBranch}>
                  <span className={styles.nodePillBlue} style={{ width: 'fit-content' }}>
                    {child.label}
                  </span>
                  {child.sub.length > 0 && (
                    <div className={styles.mobileTreeChildren}>
                      {child.sub.map((s) => (
                        <span
                          key={s}
                          className={styles.nodePillOutline}
                          style={{ fontSize: '0.8rem', padding: '0.42rem 0.78rem' }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   5. EXACT FIGMA USER FLOW (1440x740 NORMALIZED PROPORTIONAL CANVAS)
   ========================================================================= */
const FLOW_NODES = [
  // Spine
  { label: 'Start', x: 64, y: 286, w: 128, blue: false, group: 'spine' },
  { label: 'Onboarding', x: 236, y: 286, w: 166, blue: true, group: 'spine' },
  { label: 'Home', x: 450, y: 286, w: 156, blue: true, group: 'spine' },

  // Research Workspace Flow (top & middle)
  { label: 'Set up research', x: 672, y: 34, w: 196, blue: false, group: 'workspace' },
  { label: 'Choose saving mode', x: 912, y: 34, w: 220, blue: false, group: 'workspace' },
  { label: 'Workspace', x: 1176, y: 34, w: 200, blue: true, group: 'workspace' },
  { label: 'Collect references', x: 1176, y: 190, w: 200, blue: false, group: 'workspace' },
  { label: 'Review references', x: 912, y: 190, w: 220, blue: false, group: 'workspace' },
  { label: 'Stop research', x: 672, y: 190, w: 196, blue: false, group: 'workspace' },
  { label: 'Session ends', x: 672, y: 346, w: 196, blue: false, group: 'workspace' },
  { label: 'Start new research', x: 912, y: 346, w: 220, blue: false, group: 'workspace' },

  // Stash branch
  { label: 'Stash', x: 672, y: 536, w: 196, blue: true, group: 'stash' },
  { label: 'Open saved research', x: 912, y: 536, w: 220, blue: false, group: 'stash' },
  { label: 'Workspace', x: 1176, y: 536, w: 200, blue: true, group: 'stash' },

  // Profile branch
  { label: 'Profile', x: 672, y: 680, w: 196, blue: true, group: 'profile' },
  { label: 'Manage settings', x: 912, y: 680, w: 220, blue: false, group: 'profile' },
];

const FLOW_PATHS = [
  { d: 'M0.75 256.75C22.75 256.75 22.75 256.75 44.75 256.75', group: 'spine' },
  { d: 'M38.75 252.75L44.75 256.75L38.75 260.75', group: 'spine' },
  { d: 'M210.75 256.75C234.75 256.75 234.75 256.75 258.75 256.75', group: 'spine' },
  { d: 'M252.75 252.75L258.75 256.75L252.75 260.75', group: 'spine' },
  { d: 'M414.75 256.75C447.75 256.75 447.75 4.75008 480.75 4.75008', group: 'workspace' },
  { d: 'M474.75 0.75008L480.75 4.75008L474.75 8.75008', group: 'workspace' },
  { d: 'M676.75 4.75008C698.75 4.75008 698.75 4.75008 720.75 4.75008', group: 'workspace' },
  { d: 'M714.75 0.75008L720.75 4.75008L714.75 8.75008', group: 'workspace' },
  { d: 'M940.75 4.75008C962.75 4.75008 962.75 4.75008 984.75 4.75008', group: 'workspace' },
  { d: 'M978.75 0.75008L984.75 4.75008L978.75 8.75008', group: 'workspace' },
  { d: 'M1084.75 32.7501V132.75', group: 'workspace' },
  { d: 'M1080.75 126.75L1084.75 132.75L1088.75 126.75', group: 'workspace' },
  { d: 'M984.75 160.75H940.75', group: 'workspace' },
  { d: 'M946.75 156.75L940.75 160.75L946.75 164.75', group: 'workspace' },
  { d: 'M720.75 160.75H676.75', group: 'workspace' },
  { d: 'M682.75 156.75L676.75 160.75L682.75 164.75', group: 'workspace' },
  { d: 'M830.75 132.75V104.75H1084.75V132.75', group: 'workspace' },
  { d: 'M1080.75 126.75L1084.75 132.75L1088.75 126.75', group: 'workspace' },
  { d: 'M578.75 188.75V288.75', group: 'workspace' },
  { d: 'M574.75 282.75L578.75 288.75L582.75 282.75', group: 'workspace' },
  { d: 'M676.75 316.75C698.75 316.75 698.75 316.75 720.75 316.75', group: 'workspace' },
  { d: 'M714.75 312.75L720.75 316.75L714.75 320.75', group: 'workspace' },
  { d: 'M414.75 256.75C447.75 256.75 447.75 506.75 480.75 506.75', group: 'stash' },
  { d: 'M474.75 502.75L480.75 506.75L474.75 510.75', group: 'stash' },
  { d: 'M676.75 506.75C698.75 506.75 698.75 506.75 720.75 506.75', group: 'stash' },
  { d: 'M714.75 502.75L720.75 506.75L714.75 510.75', group: 'stash' },
  { d: 'M940.75 506.75C962.75 506.75 962.75 506.75 984.75 506.75', group: 'stash' },
  { d: 'M978.75 502.75L984.75 506.75L978.75 510.75', group: 'stash' },
  { d: 'M414.75 256.75C447.75 256.75 447.75 650.75 480.75 650.75', group: 'profile' },
  { d: 'M474.75 646.75L480.75 650.75L474.75 654.75', group: 'profile' },
  { d: 'M676.75 650.75C698.75 650.75 698.75 650.75 720.75 650.75', group: 'profile' },
  { d: 'M714.75 646.75L720.75 650.75L714.75 654.75', group: 'profile' },
];

const FLOW_MOBILE_PATHS = {
  workspace: [
    { label: 'Start', blue: false },
    { label: 'Onboarding · First visit', blue: true },
    { label: 'Home', blue: true },
    { label: 'Set up research', blue: false },
    { label: 'Choose saving mode', blue: false },
    { label: 'Workspace', blue: true },
    { label: 'Collect & review references (loop)', blue: false },
    { label: 'Stop research · When finished', blue: false },
    { label: 'Session ends → Start new research', blue: false },
  ],
  stash: [
    { label: 'Home', blue: true },
    { label: 'Stash', blue: true },
    { label: 'Open saved research', blue: false },
    { label: 'Workspace', blue: true },
  ],
  profile: [
    { label: 'Home', blue: true },
    { label: 'Profile', blue: true },
    { label: 'Manage settings', blue: false },
  ],
};

export function UserFlowSection() {
  const { triggerSound } = useStudio();
  const [hoveredGroup, setHoveredGroup] = useState(null);
  const [mobileFlowTab, setMobileFlowTab] = useState('workspace');

  const mobileSteps = FLOW_MOBILE_PATHS[mobileFlowTab];

  return (
    <section className={styles.ambientSection}>
      <div className={`${styles.glowBlob} ${styles.glowMidLeft}`} aria-hidden="true" />
      <div className={styles.sectionInner} style={{ paddingTop: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className={styles.eyebrow}>User Flow</span>
        </div>

        <div className={styles.desktopOnly}>
          <div className={styles.exactDiagramScroll}>
            <div className={styles.exactCanvasFlow}>
              {/* Exact SVG Directional Connectors & Loops */}
              <svg
                viewBox="0 0 1089.5 655.5"
                style={{
                  position: 'absolute',
                  left: `${(192 / 1440) * 100}%`,
                  top: `${(58 / 760) * 100}%`,
                  width: `${(1089.5 / 1440) * 100}%`,
                  height: `${(655.5 / 760) * 100}%`,
                  overflow: 'visible',
                  pointerEvents: 'none',
                }}
              >
                {FLOW_PATHS.map((p, i) => {
                  const isActive = hoveredGroup === p.group;
                  const isDimmed = hoveredGroup && hoveredGroup !== 'spine' && !isActive;
                  return (
                    <motion.path
                      key={i}
                      d={p.d}
                      fill="none"
                      stroke={isActive ? '#2b3fb2' : '#BBC8E9'}
                      strokeWidth={isActive ? 2.2 : 1.5}
                      strokeLinecap="round"
                      animate={{ opacity: isDimmed ? 0.25 : 1 }}
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, delay: i * 0.015 }}
                    />
                  );
                })}
              </svg>

              {/* Annotations matching exact Figma coordinates */}
              <span
                style={{
                  position: 'absolute',
                  left: `${(291 / 1440) * 100}%`,
                  top: `${(351 / 760) * 100}%`,
                  fontSize: 'clamp(10px, 0.9vw, 13px)',
                  fontWeight: 500,
                  color: '#5c6270',
                }}
              >
                First visit
              </span>
              <span
                style={{
                  position: 'absolute',
                  left: `${(784 / 1440) * 100}%`,
                  top: `${(159 / 760) * 100}%`,
                  fontSize: 'clamp(9.5px, 0.85vw, 12px)',
                  fontWeight: 500,
                  color: '#5c6270',
                }}
              >
                When finished
              </span>
              <span
                style={{
                  position: 'absolute',
                  left: `${(1050 / 1440) * 100}%`,
                  top: `${(141 / 760) * 100}%`,
                  fontSize: 'clamp(9.5px, 0.85vw, 12px)',
                  fontWeight: 500,
                  color: '#5c6270',
                }}
              >
                Keep collecting
              </span>

              {/* Exact Positioned Interactive Flow Nodes */}
              {FLOW_NODES.map((node, i) => {
                const isHighlighted = hoveredGroup === node.group;
                const isDimmed = hoveredGroup && hoveredGroup !== 'spine' && node.group !== 'spine' && !isHighlighted;
                return (
                  <motion.button
                    key={`${node.label}-${i}`}
                    type="button"
                    onMouseEnter={() => {
                      triggerSound('tick');
                      setHoveredGroup(node.group);
                    }}
                    onMouseLeave={() => setHoveredGroup(null)}
                    onClick={() => setHoveredGroup(hoveredGroup === node.group ? null : node.group)}
                    className={node.blue ? styles.exactNodeBlue : styles.exactNodeOutline}
                    animate={{
                      opacity: isDimmed ? 0.35 : 1,
                      scale: isHighlighted ? 1.03 : 1,
                    }}
                    style={{
                      left: `${(node.x / 1440) * 100}%`,
                      top: `${(node.y / 760) * 100}%`,
                      width: `${(node.w / 1440) * 100}%`,
                      height: `${(56 / 760) * 100}%`,
                    }}
                    data-cursor-hover="true"
                  >
                    {node.label}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.mobileOnly}>
          <div className={styles.mobilePillTabs} role="tablist" aria-label="User flow paths">
            {[
              { id: 'workspace', label: 'Research Loop' },
              { id: 'stash', label: 'Stash' },
              { id: 'profile', label: 'Profile' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={mobileFlowTab === tab.id}
                onClick={() => {
                  triggerSound('tick');
                  setMobileFlowTab(tab.id);
                }}
                className={`${styles.mobilePillBtn} ${
                  mobileFlowTab === tab.id ? styles.mobilePillBtnActive : ''
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.mobileTreeWrap}>
            <div className={styles.mobileFlowSteps}>
              {mobileSteps.map((step, idx) => (
                <div key={step.label}>
                  <div
                    className={step.blue ? styles.nodePillBlue : styles.nodePillOutline}
                    style={{ justifyContent: 'center', width: '100%' }}
                  >
                    {step.label}
                  </div>
                  {idx < mobileSteps.length - 1 && (
                    <div className={styles.mobileFlowArrow} aria-hidden="true">
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
