import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Laptop, MessageSquare, X, ZoomIn } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { useStudio } from '../context/StudioContext';
import {
  ProcessCurveSection,
  JourneyMapSection,
  NeedsPrioritiesSection,
  InfoArchSection,
  UserFlowSection,
} from '../components/session/SessionDiagrams';
import SessionUiKit from '../components/session/SessionUiKit';
import SessionHiFi from '../components/session/SessionHiFi';
import styles from './Session.module.css';

/* =========================================================================
   ANIMATED STAT COUNTER FOR SURVEY STICKY CARDS
   ========================================================================= */
function AnimatedPercent({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    let frameId;
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Number((value * eased).toFixed(1)));
      if (progress < 1) frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {inView ? display.toFixed(1) : '0.0'}%
    </span>
  );
}

const SURVEY_STICKY_CARDS = [
  {
    pct: 42.1,
    title: 'Tabs become storage',
    desc: 'Selected keeping browser tabs open indefinitely as their usual way to hold information for a near-term revisit.',
    colorClass: styles.stickyLavender,
    tilt: -3,
  },
  {
    pct: 26.3,
    title: 'Screenshots keep it quick',
    desc: 'Selected screenshots as their usual way to save information they wanted to revisit shortly.',
    colorClass: styles.stickyPink,
    tilt: 2.5,
  },
  {
    pct: 26.3,
    title: 'Organisation adds effort',
    desc: 'Selected formatting and organising taking longer than searching as a barrier to using note tools.',
    colorClass: styles.stickyLavender,
    tilt: -2,
  },
  {
    pct: 63.2,
    title: 'Cleanup gets postponed',
    desc: 'Selected cleaning up once a month or when their phone runs low on storage.',
    colorClass: styles.stickyPink,
    tilt: 3.5,
  },
];

const INTERVIEW_CARDS = [
  {
    title: 'Open tabs preserve progress',
    desc: 'Closing a tab can mean losing details and having to repeat the search.',
    dark: false,
    tilt: -2.5,
  },
  {
    title: 'Screenshots lose their source',
    desc: 'The information is captured, but returning to the original page is harder.',
    dark: true,
    tilt: 2.5,
  },
  {
    title: 'Organisation interrupts research',
    desc: 'Naming folders and formatting notes adds effort during a quick task.',
    dark: false,
    tilt: -3,
  },
  {
    title: "Saved doesn't mean findable",
    desc: 'Screenshots mix with personal photos, while links get buried in self-messages.',
    dark: true,
    tilt: 3,
  },
  {
    title: 'Cleanup gets postponed',
    desc: 'Once the task is finished, removing leftover references is easy to forget.',
    dark: false,
    tilt: -3.5,
  },
];

const COMPETITORS = [
  { id: 'raindrop', name: 'Raindrop.io', logo: '/images/comp-raindrop.png' },
  { id: 'mymind', name: 'mymind', logo: '/images/comp-mymind.svg' },
  { id: 'pocket', name: 'Pocket', logo: '/images/comp-pocket.png' },
  { id: 'fabric', name: 'Fabric', logo: '/images/comp-fabric.png' },
];

const COMP_ROWS = [
  {
    label: 'Capture effort',
    cells: [
      'Quick browser extension, but requires folder selection.',
      'One-click capture with no initial sorting needed.',
      'Very fast one-click saving specifically for articles.',
      'Easy capture across desktop and mobile devices.',
    ],
  },
  {
    label: 'Content supported',
    cells: [
      'Links, PDFs, images and videos.',
      'Images, text snippets, links and notes.',
      'Primarily articles and web pages.',
      'Documents, links, images and collaborative notes.',
    ],
  },
  {
    label: 'Organisation effort',
    cells: [
      'Relies heavily on manual folders and tags.',
      'Automatic AI tagging replaces manual folders.',
      'Uses basic tagging but lacks structural folders.',
      'Uses a spatial workspace and AI connections.',
    ],
  },
  {
    label: 'After the task ends',
    highlight: true,
    cells: [
      'Content remains indefinitely unless manually deleted.',
      'Everything is kept forever as a visual archive.',
      'Articles accumulate in a long reading queue.',
      'Items stay in the shared workspace permanently.',
    ],
  },
];

const EMPATHY_QUADS = [
  {
    title: 'Says',
    noteClass: styles.noteBlue,
    items: [
      { text: '“Notion feels like a sledgehammer for a 2-day lookup.', rot: -1.2 },
      { text: '“I leave tabs open so I don’t lose my information and research.', rot: 1 },
      { text: '“Organizing takes longer than the actual search.', rot: -0.8 },
    ],
  },
  {
    title: 'Thinks',
    noteClass: styles.noteYellow,
    items: [
      { text: '“Why create folders for stuff I’ll delete tomorrow?', rot: 1 },
      { text: '“I just want to see these 2 items side-by-side on one screen.', rot: -1.1 },
      { text: '“My gallery is a mess, but manual cleanup is too tedious.', rot: 0.9 },
    ],
  },
  {
    title: 'Does',
    noteClass: styles.noteBlue,
    items: [
      { text: 'Keeps 20–35+ tabs open indefinitely in mobile browsers.', rot: -1 },
      { text: 'Takes screenshots of specs and messages links to their own chat.', rot: 1.2 },
      { text: 'Forwards links to their own personal WhatsApp or Telegram “Saved Messages” chat.', rot: -1 },
    ],
  },
  {
    title: 'Feels',
    noteClass: styles.notePink,
    items: [
      { text: 'Overwhelmed by constant app switching.', rot: 1 },
      { text: 'Anxious about losing progress from browser reloads.', rot: -1.1 },
      { text: 'Annoyed by lingering screenshot clutter taking up storage.', rot: 1.3 },
    ],
  },
];

export default function Session() {
  const { triggerSound } = useStudio();
  const heroRef = useRef(null);
  const [hoveredComp, setHoveredComp] = useState(null);
  const [mobileCompIdx, setMobileCompIdx] = useState(0);
  const [wireframeZoom, setWireframeZoom] = useState(1);
  const [mobileNoticeDismissed, setMobileNoticeDismissed] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(max-width: 768px)');
    const update = (e) => setIsMobileViewport(e.matches);
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const showMobileTip = isMobileViewport && !mobileNoticeDismissed;

  const dismissMobileTip = () => {
    triggerSound('pop');
    setMobileNoticeDismissed(true);
  };

  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const skyY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const titleY = useTransform(heroScroll, [0, 1], [0, 70]);
  const centerPhoneY = useTransform(heroScroll, [0, 1], [0, -30]);
  const sidePhoneY = useTransform(heroScroll, [0, 1], [20, 90]);

  return (
    <div className={styles.sessionPage}>
      <SEO
        title="Session — Mobile Research Tool Case Study"
        description="Session is a mobile app concept built around one simple idea: give short-term research a place to stay, without letting it become long-term clutter."
      />

      <AnimatePresence>
        {showMobileTip && (
          <motion.div
            className={styles.mobileNoticeOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={dismissMobileTip}
            role="dialog"
            aria-modal="true"
            aria-labelledby="session-mobile-tip-title"
          >
            <motion.div
              className={styles.mobileNoticeCard}
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close notice"
                className={styles.mobileNoticeClose}
                onClick={dismissMobileTip}
              >
                <X size={16} />
              </button>

              <div className={styles.mobileNoticeIcon} aria-hidden="true">
                <Laptop size={26} />
              </div>

              <span className={styles.mobileNoticeEyebrow}>Better on desktop</span>
              <h2 id="session-mobile-tip-title" className={styles.mobileNoticeTitle}>
                View on a laptop for the best experience
              </h2>
              <p className={styles.mobileNoticeBody}>
                This case study features wide architecture boards, interactive prototypes, and
                detailed Hi-Fi annotations designed for larger screens.
              </p>

              <button
                type="button"
                className={styles.mobileNoticeBtn}
                onClick={dismissMobileTip}
              >
                Continue on mobile
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reading Progress Bar */}
      <motion.div className={styles.scrollProgressBar} style={{ scaleX: smoothScaleX }} />

      {/* =================================================================
          BOARD 01: SKY HERO STAGE WITH INTERACTIVE 3D PHONES
         ================================================================= */}
      <section ref={heroRef} className={styles.heroStage}>
        <motion.img
          src="/images/session-sky-raw.png"
          alt="Sky backdrop"
          className={styles.heroSkyImg}
          style={{ y: skyY }}
        />

        <div className={styles.heroTopBar}>
          <Link
            to="/projects"
            className={styles.backLink}
            onClick={() => triggerSound('tick')}
            data-cursor-hover="true"
          >
            <ArrowLeft size={15} />
            <span>Back to Projects</span>
          </Link>

          <span className={styles.heroPill}>CASE STUDY · UX RESEARCH &amp; PRODUCT DESIGN</span>
        </div>

        <motion.h1 className={styles.heroWordmark} style={{ y: titleY }}>
          SESSION
        </motion.h1>

        <div className={styles.phonesTrioStage}>
          <motion.div
            className={styles.phoneSideWrap}
            style={{ y: sidePhoneY }}
            initial={{ opacity: 0, x: -50, y: 60 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            whileHover={{ y: -16, scale: 1.03 }}
            onMouseEnter={() => triggerSound('tick')}
          >
            <img
              src="/images/session-mokker-left.png"
              alt="Session onboarding screen — Your Best Finds, Safe in Stash"
              className={styles.phoneRenderImg}
            />
          </motion.div>

          <motion.div
            className={styles.phoneCenterWrap}
            style={{ y: centerPhoneY }}
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -18, scale: 1.04 }}
            onMouseEnter={() => triggerSound('tick')}
          >
            <img
              src="/images/session-mokker-center.png"
              alt="Session active workspace screen — Capture Without Breaking Focus"
              className={styles.phoneRenderImg}
            />
          </motion.div>

          <motion.div
            className={styles.phoneSideWrap}
            style={{ y: sidePhoneY }}
            initial={{ opacity: 0, x: 50, y: 60 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            whileHover={{ y: -16, scale: 1.03 }}
            onMouseEnter={() => triggerSound('tick')}
          >
            <img
              src="/images/session-mokker-right.png"
              alt="Session onboarding screen — Research That Clears Itself"
              className={styles.phoneRenderImg}
            />
          </motion.div>
        </div>
      </section>

      {/* =================================================================
          BOARD 02: OVERVIEW
         ================================================================= */}
      <section className={styles.ambientSection}>
        <div className={`${styles.glowBlob} ${styles.glowTopLeft}`} aria-hidden="true" />
        <div className={`${styles.glowBlob} ${styles.glowMidRight}`} aria-hidden="true" />

        <div className={styles.sectionInner}>
          <motion.h2
            className={styles.overviewHook}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            Session <span className={styles.overviewHookMuted}>is a mobile app concept built around one simple idea:</span>{' '}
            give short-term research a place to stay,{' '}
            <span className={styles.overviewHookMuted}>without letting it become</span>{' '}
            long-term clutter.
          </motion.h2>

          <div className={styles.overviewSplit}>
            <div className={styles.metaGrid2x2}>
              {[
                { label: 'Project name', val: 'Session' },
                { label: 'My role', val: 'UX research & product design' },
                { label: 'Category', val: 'Mobile research & productivity' },
                { label: 'Project type', val: 'Independent concept' },
              ].map((item) => (
                <div key={item.label} className={styles.metaCard} data-cursor-hover="true">
                  <span className={styles.metaLabel}>{item.label}</span>
                  <strong className={styles.metaValue}>{item.val}</strong>
                </div>
              ))}
            </div>

            <motion.div
              className={styles.aboutCard}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className={styles.aboutCardTitle}>About</span>
              <p className={styles.aboutCardText}>
                A quick research task can leave useful references scattered across browser tabs,
                screenshots and messages. Finding them later takes effort, while clearing them is
                easy to postpone.
              </p>
              <p className={styles.aboutCardText}>
                Session explores a temporary workspace for professionals researching on their
                phones—bringing related information together and giving users control over how long
                it stays.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          BOARD 03: THE PROBLEM & THE CONCEPT
         ================================================================= */}
      <section className={styles.ambientSection}>
        <div className={`${styles.glowBlob} ${styles.glowMidLeft}`} aria-hidden="true" />
        <div className={styles.sectionInner} style={{ paddingTop: '2rem' }}>
          <div className={styles.pcStack}>
            {/* Row 1: Problem */}
            <div className={styles.pcRowProblem}>
              <div className={styles.pcCard}>
                <span className={styles.eyebrow}>The problem</span>
                <h2 className={styles.pcHeading}>Temporary research leaves a lasting mess.</h2>
                <p className={styles.pcBody}>
                  People doing short-term research on their phones struggle to find{' '}
                  <strong>references scattered across browser tabs, screenshots and messages</strong>,
                  while <strong>unused information accumulates</strong> after the task ends.
                </p>
              </div>

              <motion.div
                className={styles.reactionPhotoBox}
                whileHover={{ rotate: [-1, 1.5, -1, 0], scale: 1.03 }}
                transition={{ duration: 0.45 }}
                onMouseEnter={() => triggerSound('tick')}
              >
                <img
                  src="/images/session-confused.png"
                  alt="Overwhelmed by cluttered tabs and screenshots"
                  className={styles.reactionPhoto}
                />
              </motion.div>
            </div>

            {/* Row 2: Concept */}
            <div className={styles.pcRowConcept}>
              <motion.div
                className={styles.reactionPhotoBox}
                whileHover={{ scale: 1.05, rotate: -1.5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                onMouseEnter={() => triggerSound('pop')}
              >
                <img
                  src="/images/session-happy.png"
                  alt="Relieved and organized with Session workspace"
                  className={styles.reactionPhoto}
                />
              </motion.div>

              <div className={styles.pcCard}>
                <span className={styles.eyebrow}>The Concept</span>
                <h2 className={styles.pcHeading}>
                  One temporary workspace for the task at hand.
                </h2>
                <p className={styles.pcBody}>
                  Session brings screenshots, links, text and notes together in{' '}
                  <strong>one research workspace</strong>, with <strong>control over what stays</strong>{' '}
                  and when temporary content clears.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          BOARD 04: DESIGN PROCESS CURVE
         ================================================================= */}
      <ProcessCurveSection />

      {/* =================================================================
          BOARD 05: SURVEY INSIGHTS (PINNED STICKY CARDS)
         ================================================================= */}
      <section className={styles.ambientSection}>
        <div className={`${styles.glowBlob} ${styles.glowMidRight}`} aria-hidden="true" />
        <div className={styles.sectionInner}>
          <div className={styles.surveyHeader}>
            <span className={styles.eyebrow}>Survey Insights</span>
            <h2 className={styles.surveyTitle}>
              Saved for later.
              <br />
              Scattered everywhere.
            </h2>
          </div>

          <div className={styles.surveyIntroRow}>
            <p className={styles.surveyIntroText}>
              I explored how people save information during short-term mobile research—and what
              happens when they revisit it or finish the task. The responses highlighted quick saving
              habits, organisation effort and delayed cleanup.
            </p>

            {/* Hand-drawn curved ink arrow SVG */}
            <svg
              width="160"
              height="80"
              viewBox="0 0 180 90"
              fill="none"
              className={styles.surveyArrowSvg}
              style={{ flexShrink: 0 }}
            >
              <motion.path
                d="M 165 8 C 165 40, 100 22, 82 55 C 72 75, 42 75, 18 72 M 34 62 L 15 72 L 32 84"
                stroke="#334155"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
              />
            </svg>
          </div>

          <div className={styles.stickyNotesRow}>
            {SURVEY_STICKY_CARDS.map((card) => (
              <motion.div
                key={card.title}
                className={`${styles.stickyPinCard} ${card.colorClass}`}
                initial={{ rotate: card.tilt, opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ rotate: 0, y: -12, scale: 1.04, zIndex: 10 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                onMouseEnter={() => triggerSound('tick')}
              >
                <span className={styles.pushPin} aria-hidden="true" />
                <div className={styles.stickyStatNum}>
                  <AnimatedPercent value={card.pct} />
                </div>
                <h3 className={styles.stickyStatHeading}>{card.title}</h3>
                <p className={styles.stickyStatDesc}>{card.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className={styles.suggestBanner}>
            <span className={styles.suggestLabel}>What this suggests</span>
            <p className={styles.suggestCopy}>
              Saving needs to be quick, while organising and cleaning up are easy to postpone.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          BOARD 06: INTERVIEW INSIGHTS (TILTED CARDS)
         ================================================================= */}
      <section className={styles.sectionInner}>
        <div className={styles.interviewHeroRow}>
          <div>
            <span className={styles.eyebrow}>Interview Insights</span>
            <h2 className={styles.interviewHeadline}>
              Why “save it for later”
              <br />
              becomes clutter.
            </h2>
          </div>

          <svg
            width="240"
            height="70"
            viewBox="0 0 260 80"
            fill="none"
            className={styles.interviewArrowSvg}
            style={{ marginTop: '2.5rem' }}
          >
            <motion.path
              d="M 10 25 C 80 5, 160 35, 120 52 C 95 62, 110 22, 165 36 C 200 45, 225 58, 248 64 M 234 52 L 250 65 L 230 70"
              stroke="#334155"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            />
          </svg>

          <p className={styles.interviewIntro}>
            One interview helped me explore why references stay scattered across apps. I focused on
            how the participant saves useful information, finds it again and handles it after the
            task is finished.
          </p>
        </div>

        <span className={styles.eyebrow} style={{ fontSize: '0.75rem' }}>
          What the interview revealed
        </span>

        <div className={styles.interviewCardsRow}>
          {INTERVIEW_CARDS.map((card) => (
            <motion.div
              key={card.title}
              className={`${styles.interviewTiltCard} ${
                card.dark ? styles.interviewCardBlue : styles.interviewCardLight
              }`}
              initial={{ rotate: card.tilt, opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ rotate: 0, y: -10, scale: 1.04, zIndex: 10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              onMouseEnter={() => triggerSound('tick')}
            >
              <h4>{card.title}</h4>
              <p>{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =================================================================
          BOARD 07: COMPETITIVE ANALYSIS
         ================================================================= */}
      <section className={styles.sectionInner}>
        <div className={styles.compIntro}>
          <span className={styles.eyebrow}>Competitive Analysis</span>
          <p>
            I compared four tools to understand how they support quick capture, different content
            formats, organisation and what happens to information after a task ends. Hover a column
            to compare.
          </p>
        </div>

        <div className={styles.desktopOnly}>
          <div className={styles.compTableCard}>
            <table className={styles.compTable}>
              <thead>
                <tr>
                  <th className={styles.compRowLabel} />
                  {COMPETITORS.map((comp, idx) => (
                    <th
                      key={comp.id}
                      className={`${styles.compHeaderCell} ${
                        hoveredComp === idx ? styles.compColActive : ''
                      } ${hoveredComp !== null && hoveredComp !== idx ? styles.compColDimmed : ''}`}
                      onMouseEnter={() => {
                        triggerSound('tick');
                        setHoveredComp(idx);
                      }}
                      onMouseLeave={() => setHoveredComp(null)}
                    >
                      <div className={styles.compLogoBox}>
                        <img src={comp.logo} alt={comp.name} />
                      </div>
                      <span className={styles.compName}>{comp.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMP_ROWS.map((row) => (
                  <tr key={row.label} className={row.highlight ? styles.compRowHighlight : ''}>
                    <td className={styles.compRowLabel}>{row.label}</td>
                    {row.cells.map((cell, idx) => (
                      <td
                        key={`${row.label}-${idx}`}
                        className={`${hoveredComp === idx ? styles.compColActive : ''} ${
                          hoveredComp !== null && hoveredComp !== idx ? styles.compColDimmed : ''
                        }`}
                        style={{ fontSize: '0.92rem', lineHeight: 1.55, color: '#1b2230' }}
                        onMouseEnter={() => setHoveredComp(idx)}
                        onMouseLeave={() => setHoveredComp(null)}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.mobileOnly}>
          <div className={styles.mobilePillTabs} role="tablist" aria-label="Competitor selector">
            {COMPETITORS.map((comp, idx) => (
              <button
                key={comp.id}
                type="button"
                role="tab"
                aria-selected={mobileCompIdx === idx}
                onClick={() => {
                  triggerSound('tick');
                  setMobileCompIdx(idx);
                }}
                className={`${styles.mobilePillBtn} ${
                  mobileCompIdx === idx ? styles.mobilePillBtnActive : ''
                }`}
              >
                {comp.name}
              </button>
            ))}
          </div>

          <div className={styles.mobileCompCard}>
            <div className={styles.mobileCompHeader}>
              <div className={styles.compLogoBox} style={{ margin: 0, width: 42, height: 42 }}>
                <img
                  src={COMPETITORS[mobileCompIdx].logo}
                  alt={COMPETITORS[mobileCompIdx].name}
                />
              </div>
              <div>
                <div className={styles.compName} style={{ fontSize: '1.05rem' }}>
                  {COMPETITORS[mobileCompIdx].name}
                </div>
                <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>
                  Tap tabs above to compare tools
                </span>
              </div>
            </div>

            <div className={styles.mobileCompList}>
              {COMP_ROWS.map((row) => (
                <div
                  key={row.label}
                  className={`${styles.mobileCompRow} ${
                    row.highlight ? styles.mobileCompRowHighlight : ''
                  }`}
                >
                  <span className={styles.mobileCompRowLabel}>{row.label}</span>
                  <span className={styles.mobileCompRowValue}>{row.cells[mobileCompIdx]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.opportunityBoxWrap}>
          <span className={styles.eyebrow} style={{ fontSize: '0.72rem', marginBottom: '0.45rem' }}>
            Design opportunity
          </span>
          <p>
            This comparison led me to explore a workspace designed around the{' '}
            <span className={styles.opportunityHighlight}>lifespan of a research task</span> from
            collecting references to deciding what stays afterward.
          </p>
        </div>
      </section>

      {/* =================================================================
          BOARD 08: PRIMARY USER PERSONA (RAHUL VERMA)
         ================================================================= */}
      <section className={styles.ambientSection}>
        <div className={`${styles.glowBlob} ${styles.glowMidLeft}`} aria-hidden="true" />
        <div className={styles.sectionInner}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className={styles.eyebrow}>Primary user persona</span>
          </div>

          <div className={styles.personaTopRow}>
            <div className={styles.personaIdentity}>
              <img
                src="/images/session-persona-rahul.png"
                alt="Rahul Verma — Freelance visual designer"
                className={styles.personaAvatar}
              />
              <h2 className={styles.personaName}>Rahul Verma</h2>
              <p className={styles.personaSubtitle}>
                Freelance visual designer.
                <br />
                Professional doing short-term research on mobile.
              </p>
            </div>

            <div className={styles.personaCard}>
              <h3 className={styles.personaCardTitle}>Everyday behaviours</h3>
              <ul className={styles.personaBulletList}>
                <li>Researches tools and services on his phone.</li>
                <li>Keeps tabs open so he will not lose useful information.</li>
                <li>Takes screenshots as temporary references.</li>
                <li>Sends links to himself on WhatsApp or Telegram.</li>
              </ul>
            </div>

            <div className={styles.personaCard}>
              <h3 className={styles.personaCardTitle}>Goals</h3>
              <ul className={styles.personaBulletList}>
                <li>Save useful information without interrupting the task.</li>
                <li>Return to a reference and its original source quickly.</li>
                <li>Keep short-term work material together.</li>
                <li>Finish the task without leaving clutter behind.</li>
              </ul>
            </div>
          </div>

          <div className={styles.personaBottomRow}>
            <div className={styles.personaCard}>
              <h3 className={styles.personaCardTitle}>Frustrations</h3>
              <ul className={styles.personaBulletList}>
                <li>Switches between browser, gallery, notes and messaging to find saved material.</li>
                <li>Screenshots lose their source and context.</li>
                <li>Folder and title setup feels excessive for a brief task.</li>
                <li>Forgets to clear tabs and screenshots after finishing.</li>
              </ul>
            </div>

            <div className={styles.personaCard}>
              <h3 className={styles.personaCardTitle}>What he needs</h3>
              <ul className={styles.personaBulletList}>
                <li>A quick way to collect screenshots, links and text in one place.</li>
                <li>Minimal setup, with no required naming or filing.</li>
                <li>Clear context to recognise saved references later.</li>
                <li>Control over what stays and what clears.</li>
              </ul>
            </div>

            <div className={styles.personaCard}>
              <h3 className={styles.personaCardTitle}>
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    background: '#edf1fa',
                    color: '#2b3fb2',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MessageSquare size={15} />
                </span>
                Work scenario
              </h3>
              <strong style={{ display: 'block', marginBottom: '0.5rem', color: '#1b2230' }}>
                Illustrative scenario
              </strong>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: '#5c6270' }}>
                Rahul is looking for an AI writing tool for a client project. He saves a setup
                guide, a useful paragraph and a screenshot on his phone. Later, he needs those
                references together to continue the task without searching every app again.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          BOARD 09: EMPATHY MAP
         ================================================================= */}
      <section className={styles.sectionInner}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className={styles.eyebrow}>Empathy map</span>
        </div>

        <div className={styles.mobileEmpathyAvatarRow}>
          <img src="/images/session-persona-rahul.png" alt="Rahul Verma" />
          <div>
            <strong>Rahul Verma</strong>
            <span>Empathy Map</span>
          </div>
        </div>

        <div className={styles.empathyContainer}>
          <img
            src="/images/session-persona-rahul.png"
            alt="Rahul Verma"
            className={styles.empathyCenterAvatar}
          />

          {EMPATHY_QUADS.map((quad) => (
            <div key={quad.title} className={styles.empathyQuad}>
              <h3 className={styles.empathyQuadTitle}>{quad.title}</h3>
              {quad.items.map((item) => (
                <motion.div
                  key={item.text}
                  className={`${styles.empathyNote} ${quad.noteClass}`}
                  initial={{ rotate: item.rot }}
                  whileHover={{ rotate: 0, scale: 1.03, y: -3 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  onMouseEnter={() => triggerSound('tick')}
                >
                  <span className={styles.pushPin} aria-hidden="true" />
                  {item.text}
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        <div className={styles.painsBar}>
          <div className={styles.painsBadgeCol}>
            <div className={styles.painsIconCircle}>
              <AlertTriangle size={20} />
            </div>
            <strong style={{ color: '#1b2230', fontSize: '1rem' }}>Pains</strong>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#2b3fb2', letterSpacing: '0.08em' }}>
              FRICTIONS
            </span>
          </div>

          <div className={styles.painTile}>
            Fragmented data across tabs, chats, and photo gallery.
          </div>
          <div className={styles.painTile}>
            Screenshots lose original source URLs.
          </div>
          <div className={styles.painTile}>
            Telegram/WhatsApp saved chats turn into unorganized, linear text dumps that are hard to search.
          </div>
        </div>
      </section>

      {/* =================================================================
          BOARD 10: JOURNEY MAP
         ================================================================= */}
      <JourneyMapSection />

      {/* =================================================================
          BOARD 11: NEEDS & DESIGN PRIORITIES
         ================================================================= */}
      <NeedsPrioritiesSection />

      {/* =================================================================
          BOARD 12: INFORMATION ARCHITECTURE
         ================================================================= */}
      <InfoArchSection />

      {/* =================================================================
          BOARD 13: USER FLOW
         ================================================================= */}
      <UserFlowSection />

      {/* =================================================================
          BOARD 14: WIREFRAMES EXPLORATION (INTERACTIVE ZOOM INSPECTOR)
         ================================================================= */}
      <section className={styles.sectionInner}>
        <div className={styles.wireframeInspectorCard}>
          <div className={styles.wireframeToolbar}>
            <div>
              <span className={styles.eyebrow} style={{ marginBottom: '0.25rem' }}>
                Explore
              </span>
              <h2 className={styles.pcHeading} style={{ fontSize: '1.75rem' }}>
                Wireframes &amp; Flow Iterations
              </h2>
            </div>

            <div className={styles.zoomControlGroup}>
              {[
                { label: 'Overview (1x)', scale: 1 },
                { label: 'Inspect (1.45x)', scale: 1.45 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    triggerSound('tick');
                    setWireframeZoom(opt.scale);
                  }}
                  className={`${styles.zoomBtn} ${
                    wireframeZoom === opt.scale ? styles.zoomBtnActive : ''
                  }`}
                >
                  <ZoomIn size={13} style={{ display: 'inline', marginRight: 5 }} />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.wireframeViewport}>
            <img
              src="/images/session-wireframes.png"
              alt="Session mobile wireframes and early explorations"
              className={styles.wireframeImg}
              style={{ transform: `scale(${wireframeZoom})` }}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* =================================================================
          BOARDS 15, 16, 17: DARK VISUAL FOUNDATIONS + LIVE UI KIT
         ================================================================= */}
      <SessionUiKit />

      {/* =================================================================
          BOARDS 18–24: HI-FIDELITY EXPLANATIONS (01–06) & THANK YOU CLOSING
         ================================================================= */}
      <SessionHiFi />

      <div style={{ backgroundColor: '#1a45c7' }}>
        <Footer />
      </div>
    </div>
  );
}
