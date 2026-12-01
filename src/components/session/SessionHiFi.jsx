import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useStudio } from '../../context/StudioContext';
import styles from '../../pages/Session.module.css';

const STAGE_W = 1440;
const STAGE_H = 915;
const pctX = (px) => `${(px / STAGE_W) * 100}%`;
const pctY = (px) => `${(px / STAGE_H) * 100}%`;

/* Helper: Interactive L-shaped callout dot + leader aligned to exact Figma coordinates */
function HiFiCallout({
  id,
  activeId,
  setActiveId,
  title,
  desc,
  side, // 'left' | 'right'
  textTop,
  dotX,
  dotY,
  elbowX,
  textLeft,
  textWidth = 290,
}) {
  const { triggerSound } = useStudio();
  const isHovered = activeId === id;
  const resolvedTextLeft = textLeft ?? (side === 'left' ? 64 : 1086);
  const lineStartX = side === 'left' ? resolvedTextLeft + textWidth + 10 : resolvedTextLeft - 10;
  const lineStartY = textTop + 11;

  return (
    <>
      {/* Callout Copy Card */}
      <div
        className={styles.hifiCalloutBox}
        style={{
          left: pctX(resolvedTextLeft),
          top: pctY(textTop),
          width: pctX(textWidth),
          borderColor: isHovered ? '#3b82f6' : 'transparent',
          background: isHovered ? 'rgba(255,255,255,0.92)' : 'transparent',
        }}
        onMouseEnter={() => {
          triggerSound('tick');
          setActiveId(id);
        }}
        onMouseLeave={() => setActiveId(null)}
      >
        <h4>{title}</h4>
        <p>{desc}</p>
      </div>

      {/* Exact Orthogonal Leader Line SVG */}
      <svg
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 12,
        }}
      >
        <path
          d={`M ${lineStartX} ${lineStartY} L ${elbowX} ${lineStartY} L ${elbowX} ${dotY} L ${dotX} ${dotY}`}
          fill="none"
          stroke={isHovered ? '#3b82f6' : '#98a2b3'}
          strokeWidth={isHovered ? 2.2 : 1.3}
          style={{ transition: 'stroke 0.2s ease, stroke-width 0.2s ease' }}
        />
      </svg>

      {/* Outer button keeps CSS translate(-50%, -50%) untouched so Framer scale never shifts center! */}
      <button
        type="button"
        aria-label={title}
        className={styles.hifiDotBtn}
        style={{
          left: pctX(dotX),
          top: pctY(dotY),
        }}
        onMouseEnter={() => {
          triggerSound('tick');
          setActiveId(id);
        }}
        onMouseLeave={() => setActiveId(null)}
        onClick={() => {
          triggerSound('pop');
          setActiveId(isHovered ? null : id);
        }}
      >
        <motion.span
          className={styles.hifiDotInner}
          animate={{ scale: isHovered ? 1.35 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        >
          <span className={styles.hifiDotHalo} />
          <span className={styles.hifiDotCore} />
        </motion.span>
      </button>
    </>
  );
}

/* Header shared across Hi-Fi boards */
function HiFiBoardHeader({ eyebrow, title, description }) {
  return (
    <div className={styles.hifiTopSection}>
      <div className={styles.hifiHeaderGrid}>
        <div>
          <span className={styles.hifiEyebrow}>{eyebrow}</span>
          <h2 className={styles.hifiTitle}>{title}</h2>
        </div>
        <p className={styles.hifiDesc}>{description}</p>
      </div>
    </div>
  );
}

/* Mobile-first interactive switcher + callout stack for each Hi-Fi board */
function HiFiMobileShowcase({ screens, callouts = [], extra = null }) {
  const { triggerSound } = useStudio();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = screens[activeIdx] || screens[0];

  return (
    <div className={styles.mobileHifiStage}>
      {screens.length > 1 && (
        <div className={styles.mobileHifiTabs} role="tablist" aria-label="Screen state selector">
          {screens.map((scr, idx) => (
            <button
              key={scr.tabLabel}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              onClick={() => {
                triggerSound('tick');
                setActiveIdx(idx);
              }}
              className={`${styles.mobileHifiTab} ${
                activeIdx === idx ? styles.mobileHifiTabActive : ''
              }`}
            >
              {scr.tabLabel}
            </button>
          ))}
        </div>
      )}

      <div className={styles.mobileHifiPhoneWrap}>
        <img src={current.src} alt={current.alt} className={styles.mobileHifiPhoneImg} />
        {(current.tag || current.title) && (
          <div className={styles.mobileHifiCaption}>
            {current.tag && <span>{current.tag}</span>}
            {current.title && <h4>{current.title}</h4>}
            {current.desc && <p>{current.desc}</p>}
          </div>
        )}
      </div>

      {extra}

      {callouts.length > 0 && (
        <div className={styles.mobileCalloutList}>
          {callouts.map((c) => (
            <div key={c.title} className={styles.mobileCalloutItem}>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SessionHiFi() {
  const { triggerSound } = useStudio();
  const [homeHoverState, setHomeHoverState] = useState(null);
  const [activeHomeCallout, setActiveHomeCallout] = useState(null);
  const [activeSetupCallout, setActiveSetupCallout] = useState(null);
  const [selectedDayTile, setSelectedDayTile] = useState(3);
  const [activeCaptureCallout, setActiveCaptureCallout] = useState(null);
  const [activeWorkspaceCallout, setActiveWorkspaceCallout] = useState(null);
  const [activeStashCallout, setActiveStashCallout] = useState(null);

  return (
    <div className={styles.hifiMasterWrap}>
      {/* =================================================================
          HIFI 01 / ONBOARDING  (y0 = 215)
         ================================================================= */}
      <section id="hifi-01" className={styles.hifiBoard}>
        <HiFiBoardHeader
          index={1}
          eyebrow="01 / ONBOARDING"
          title="Lead with the promise, not the setup."
          description="Three screens explain what Session does before asking for anything: capture without breaking focus, research that clears itself, and a deliberate place to keep the best finds."
        />

        <div className={styles.hifiStage1200} style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
          <span className={styles.hifiWatermark} style={{ top: pctY(85) }}>
            ONBOARDING
          </span>
          <div
            className={styles.hifiArch}
            style={{ left: pctX(220), top: pctY(115), width: pctX(1000), height: pctY(670) }}
          />

          <motion.img
            src="/images/hifi-ob1.png"
            alt="Onboarding screen 1 — Collect without stopping"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(194.39), top: pctY(175), width: pctX(271.219) }}
            whileHover={{ y: -12, scale: 1.03 }}
            onMouseEnter={() => triggerSound('tick')}
          />

          <motion.img
            src="/images/hifi-ob2.png"
            alt="Onboarding screen 2 — A window you can see"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(550.49), top: pctY(35), width: pctX(339.023), zIndex: 5 }}
            whileHover={{ y: -14, scale: 1.03 }}
            onMouseEnter={() => triggerSound('tick')}
          />

          <motion.img
            src="/images/hifi-ob3.png"
            alt="Onboarding screen 3 — Stash is a choice"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(974.39), top: pctY(175), width: pctX(271.219) }}
            whileHover={{ y: -12, scale: 1.03 }}
            onMouseEnter={() => triggerSound('tick')}
          />

          {/* Three Explanatory Columns Below Phones aligned at center x = 330, 720, 1110 */}
          {[
            { cx: 330, tag: '01 · CAPTURE', title: 'Collect without stopping', desc: 'Save references while researching, without pausing to organize them.' },
            { cx: 720, tag: '02 · CLEAR', title: 'A window you can see', desc: 'The 7-day tile makes retention concrete. Choose 1, 3, 7 days or custom.' },
            { cx: 1110, tag: '03 · KEEP', title: 'Stash is a choice', desc: 'Everything clears on its own. Only what the user saves to Stash stays.' },
          ].map((cap) => (
            <div
              key={cap.tag}
              className={styles.hifiExactCaption}
              style={{ left: pctX(cap.cx - 150), top: pctY(760), width: pctX(300) }}
            >
              <span className={styles.hifiCaptionEyebrow}>{cap.tag}</span>
              <h4>{cap.title}</h4>
              <p>{cap.desc}</p>
            </div>
          ))}
        </div>

        <HiFiMobileShowcase
          screens={[
            {
              tabLabel: '01 · Capture',
              src: '/images/hifi-ob1.png',
              alt: 'Onboarding screen 1 — Collect without stopping',
              tag: '01 · CAPTURE',
              title: 'Collect without stopping',
              desc: 'Save references while researching, without pausing to organize them.',
            },
            {
              tabLabel: '02 · Clear',
              src: '/images/hifi-ob2.png',
              alt: 'Onboarding screen 2 — A window you can see',
              tag: '02 · CLEAR',
              title: 'A window you can see',
              desc: 'The 7-day tile makes retention concrete. Choose 1, 3, 7 days or custom.',
            },
            {
              tabLabel: '03 · Keep',
              src: '/images/hifi-ob3.png',
              alt: 'Onboarding screen 3 — Stash is a choice',
              tag: '03 · KEEP',
              title: 'Stash is a choice',
              desc: 'Everything clears on its own. Only what the user saves to Stash stays.',
            },
          ]}
        />
      </section>

      {/* =================================================================
          HIFI 02 / ADAPTIVE HOME  (y0 = 215)
         ================================================================= */}
      <section id="hifi-02" className={styles.hifiBoard}>
        <HiFiBoardHeader
          index={2}
          eyebrow="02 / ADAPTIVE HOME"
          title="One home screen that adapts to where you are."
          description="The home screen changes with the user's state: a single prompt when nothing is running, recent and favourite workspaces once research exists, and live controls the moment a session is active."
        />

        <div className={styles.hifiStage1200} style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
          <span className={styles.hifiWatermark} style={{ top: pctY(85) }}>
            HOME
          </span>
          <div
            className={styles.hifiArch}
            style={{ left: pctX(200), top: pctY(115), width: pctX(1040), height: pctY(700) }}
          />

          <motion.img
            src="/images/hifi-empty.png"
            alt="State 01 — Empty home"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(204.05), top: pctY(295), width: pctX(251.898) }}
            animate={{ y: homeHoverState === 'empty' ? -14 : 0, scale: homeHoverState === 'empty' ? 1.04 : 1 }}
            whileHover={{ y: -14, scale: 1.04 }}
            onMouseEnter={() => {
              triggerSound('tick');
              setHomeHoverState('empty');
            }}
            onMouseLeave={() => setHomeHoverState(null)}
          />

          <motion.img
            src="/images/hifi-active.png"
            alt="State 03 — Active session running"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(535.96), top: pctY(55), width: pctX(368.082), zIndex: 5 }}
            animate={{ y: homeHoverState === 'active' ? -14 : 0, scale: homeHoverState === 'active' ? 1.03 : 1 }}
            whileHover={{ y: -14, scale: 1.03 }}
            onMouseEnter={() => {
              triggerSound('tick');
              setHomeHoverState('active');
            }}
            onMouseLeave={() => setHomeHoverState(null)}
          />

          <motion.img
            src="/images/hifi-home.png"
            alt="State 02 — Workspaces ready"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(984.08), top: pctY(295), width: pctX(251.846) }}
            animate={{ y: homeHoverState === 'home' ? -14 : 0, scale: homeHoverState === 'home' ? 1.04 : 1 }}
            whileHover={{ y: -14, scale: 1.04 }}
            onMouseEnter={() => {
              triggerSound('tick');
              setHomeHoverState('home');
            }}
            onMouseLeave={() => setHomeHoverState(null)}
          />

          {/* Exact Figma Callouts (y - 215): Dot centers match 562+11=573, 464+11-215=260; 761+11=772, 533+11-215=329 */}
          <HiFiCallout
            id="live-card"
            activeId={activeHomeCallout}
            setActiveId={setActiveHomeCallout}
            title="A live session card"
            desc="The active workspace rises to the top with its clear-time and a status badge."
            side="left"
            textTop={85}
            dotX={573}
            dotY={260}
            elbowX={508}
          />

          <HiFiCallout
            id="continue-stop"
            activeId={activeHomeCallout}
            setActiveId={setActiveHomeCallout}
            title="Continue or stop, one tap"
            desc="A primary action to resume and a secondary one to end. No menu to dig through."
            side="right"
            textTop={85}
            dotX={772}
            dotY={329}
            elbowX={932}
          />

          {[
            { cx: 330, stateKey: 'empty', tag: 'STATE 01', title: 'No research yet', desc: 'One question, one button.' },
            { cx: 720, stateKey: 'active', tag: 'STATE 03', title: 'Session running', desc: 'Live controls appear in place.' },
            { cx: 1110, stateKey: 'home', tag: 'STATE 02', title: 'Workspaces ready', desc: 'Recents show exactly when they clear.' },
          ].map((cap) => (
            <div
              key={cap.tag}
              className={styles.hifiExactCaption}
              style={{ left: pctX(cap.cx - 130), top: pctY(831), width: pctX(260), cursor: 'pointer' }}
              onMouseEnter={() => setHomeHoverState(cap.stateKey)}
              onMouseLeave={() => setHomeHoverState(null)}
            >
              <span className={styles.hifiCaptionEyebrow}>{cap.tag}</span>
              <h4>{cap.title}</h4>
              <p>{cap.desc}</p>
            </div>
          ))}
        </div>

        <HiFiMobileShowcase
          screens={[
            {
              tabLabel: 'Active Session',
              src: '/images/hifi-active.png',
              alt: 'State 03 — Active session running',
              tag: 'STATE 03',
              title: 'Session running',
              desc: 'Live controls appear in place.',
            },
            {
              tabLabel: 'Empty Home',
              src: '/images/hifi-empty.png',
              alt: 'State 01 — Empty home',
              tag: 'STATE 01',
              title: 'No research yet',
              desc: 'One question, one button.',
            },
            {
              tabLabel: 'Workspaces Ready',
              src: '/images/hifi-home.png',
              alt: 'State 02 — Workspaces ready',
              tag: 'STATE 02',
              title: 'Workspaces ready',
              desc: 'Recents show exactly when they clear.',
            },
          ]}
          callouts={[
            {
              title: 'A live session card',
              desc: 'The active workspace rises to the top with its clear-time and a status badge.',
            },
            {
              title: 'Continue or stop, one tap',
              desc: 'A primary action to resume and a secondary one to end. No menu to dig through.',
            },
          ]}
        />
      </section>

      {/* =================================================================
          HIFI 03 / EPHEMERAL SETUP  (y0 = 215)
         ================================================================= */}
      <section id="hifi-03" className={styles.hifiBoard}>
        <HiFiBoardHeader
          index={3}
          eyebrow="03 / EPHEMERAL SETUP"
          title="One sheet decides how long research lives."
          description="Cleanup gets postponed until storage becomes a problem. Session moves that decision to the start: an optional name, a clear-time and one button."
        />

        <div className={styles.hifiStage1200} style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
          <span className={styles.hifiWatermark} style={{ top: pctY(85) }}>
            SETUP
          </span>
          <div
            className={styles.hifiArch}
            style={{ left: pctX(200), top: pctY(115), width: pctX(1040), height: pctY(700) }}
          />

          <motion.img
            src="/images/hifi-setup.png"
            alt="New research setup modal sheet"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(536), top: pctY(65), width: pctX(368), zIndex: 5 }}
            whileHover={{ y: -12 }}
          />

          {/* Interactive Duration Day Tiles placed identically at x=1086, top=330-215=115 */}
          <div className={styles.setupDaysWidget} style={{ left: pctX(1086), top: pctY(115), width: pctX(290) }}>
            <div className={styles.setupDaysRow}>
              {[1, 3, 7].map((day) => {
                const isSel = selectedDayTile === day;
                return (
                  <motion.button
                    key={day}
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      triggerSound('pop');
                      setSelectedDayTile(day);
                    }}
                    className={`${styles.setupDayTile} ${
                      isSel ? styles.setupDayTileActive : ''
                    }`}
                  >
                    {day}
                  </motion.button>
                );
              })}
            </div>
            <span className={styles.hifiCaptionEyebrow} style={{ textAlign: 'left', marginTop: 12 }}>
              {selectedDayTile === 1
                ? '1 DAY — QUICK SPRINT'
                : selectedDayTile === 3
                ? 'DAYS — OR A CUSTOM WINDOW'
                : '7 DAYS — DEEP DISCOVERY'}
            </span>
          </div>

          <HiFiCallout
            id="name-opt"
            activeId={activeSetupCallout}
            setActiveId={setActiveSetupCallout}
            title="Name it, or don't"
            desc="The research name is optional, so starting is never blocked by a blank field."
            side="left"
            textTop={85}
            dotX={570}
            dotY={439}
            elbowX={470}
          />

          <HiFiCallout
            id="clear-time"
            activeId={activeSetupCallout}
            setActiveId={setActiveSetupCallout}
            title="Clear-time, chosen up front"
            desc="Presets for 1, 3 or 7 days plus a custom window. Three days is preselected."
            side="left"
            textTop={485}
            dotX={672}
            dotY={577}
            elbowX={500}
          />

          <HiFiCallout
            id="one-tap"
            activeId={activeSetupCallout}
            setActiveId={setActiveSetupCallout}
            title="One tap to begin"
            desc="Collection starts the moment you tap. One workspace at a time, and you can stop anytime."
            side="right"
            textTop={605}
            dotX={854}
            dotY={702}
            elbowX={960}
          />

          <div
            className={styles.hifiExactCaption}
            style={{ left: pctX(530), top: pctY(831), width: pctX(380) }}
          >
            <span className={styles.hifiCaptionEyebrow}>THE WHOLE SETUP</span>
            <h4>One sheet, one button</h4>
            <p>Nothing stands between the user and collecting.</p>
          </div>
        </div>

        <HiFiMobileShowcase
          screens={[
            {
              tabLabel: 'Ephemeral Setup',
              src: '/images/hifi-setup.png',
              alt: 'New research setup modal sheet',
              tag: 'THE WHOLE SETUP',
              title: 'One sheet, one button',
              desc: 'Nothing stands between the user and collecting.',
            },
          ]}
          extra={
            <div className={styles.mobileCompCard} style={{ padding: '1rem' }}>
              <div className={styles.setupDaysRow} style={{ justifyContent: 'flex-start' }}>
                {[1, 3, 7].map((day) => {
                  const isSel = selectedDayTile === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => {
                        triggerSound('pop');
                        setSelectedDayTile(day);
                      }}
                      className={`${styles.setupDayTile} ${
                        isSel ? styles.setupDayTileActive : ''
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              <span
                className={styles.hifiCaptionEyebrow}
                style={{ textAlign: 'left', marginTop: 10, display: 'block' }}
              >
                {selectedDayTile === 1
                  ? '1 DAY — QUICK SPRINT'
                  : selectedDayTile === 3
                  ? 'DAYS — OR A CUSTOM WINDOW'
                  : '7 DAYS — DEEP DISCOVERY'}
              </span>
            </div>
          }
          callouts={[
            {
              title: "Name it, or don't",
              desc: 'The research name is optional, so starting is never blocked by a blank field.',
            },
            {
              title: 'Clear-time, chosen up front',
              desc: 'Presets for 1, 3 or 7 days plus a custom window. Three days is preselected.',
            },
            {
              title: 'One tap to begin',
              desc: 'Collection starts the moment you tap. One workspace at a time, and you can stop anytime.',
            },
          ]}
        />
      </section>

      {/* =================================================================
          HIFI 04 / LIVE CAPTURE  (y0 = 215)
         ================================================================= */}
      <section id="hifi-04" className={styles.hifiBoard}>
        <HiFiBoardHeader
          index={4}
          eyebrow="04 / LIVE CAPTURE"
          title="Capture without ever leaving the page you're reading."
          description="Organising interrupts research, so capture has to be passive. Copy text or take a screenshot and Session files it away while the page stays in view."
        />

        <div className={styles.hifiStage1200} style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
          <span className={styles.hifiWatermark} style={{ top: pctY(85) }}>
            CAPTURE
          </span>
          <div
            className={styles.hifiArch}
            style={{ left: pctX(200), top: pctY(115), width: pctX(1040), height: pctY(700) }}
          />

          <motion.img
            src="/images/hifi-text-capture.png"
            alt="Passive text copy capture with confirmation toast"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(360), top: pctY(165), width: pctX(300), zIndex: 5 }}
            whileHover={{ y: -12, scale: 1.03 }}
          />

          <motion.img
            src="/images/hifi-screenshot-capture.png"
            alt="Passive screenshot capture with confirmation toast"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(780), top: pctY(165), width: pctX(300), zIndex: 5 }}
            whileHover={{ y: -12, scale: 1.03 }}
          />

          {/* Central Workspace Connector Pill (left=665.5..774.5 -> centered without Framer overwrite) */}
          <div
            className={styles.hifiSameWorkspacePill}
            style={{ left: pctX(620), top: pctY(413), width: pctX(200) }}
          >
            <motion.div whileHover={{ scale: 1.08 }}>
              <span className={styles.hifiCaptionEyebrow}>SAME WORKSPACE</span>
              <div className={styles.workspaceChip}>AI Writing Suite</div>
            </motion.div>
          </div>

          {/* Zero Switches Stat Counter */}
          <div className={styles.noSwitchStat} style={{ left: pctX(1126), top: pctY(485), width: pctX(250) }}>
            <span className={styles.hifiCaptionEyebrow} style={{ textAlign: 'left' }}>
              NO APP SWITCH
            </span>
            <div className={styles.noSwitchBig}>0</div>
            <p>Switches between apps to capture a reference.</p>
          </div>

          <HiFiCallout
            id="copy-kept"
            activeId={activeCaptureCallout}
            setActiveId={setActiveCaptureCallout}
            title="Copy, and it's kept"
            desc="Select text on any page and copy it. Session adds it to the active workspace without a context switch."
            side="left"
            textTop={115}
            textWidth={250}
            dotX={436}
            dotY={243}
            elbowX={340}
          />

          <HiFiCallout
            id="passive-design"
            activeId={activeCaptureCallout}
            setActiveId={setActiveCaptureCallout}
            title="Passive by design"
            desc="Capture runs while the browser stays in front. No folder to pick and nothing to name."
            side="left"
            textTop={465}
            textWidth={250}
            dotX={389}
            dotY={476}
            elbowX={358}
          />

          <HiFiCallout
            id="confirm-toast"
            activeId={activeCaptureCallout}
            setActiveId={setActiveCaptureCallout}
            title="Confirmation, not interruption"
            desc="A compact toast says what was saved and where, so the page stays readable underneath."
            side="right"
            textTop={115}
            textLeft={1126}
            textWidth={250}
            dotX={1003}
            dotY={242}
            elbowX={1100}
          />

          {[
            { cx: 510, tag: 'TEXT', title: 'Copy text', desc: 'A toast confirms it.' },
            { cx: 930, tag: 'SCREENSHOT', title: 'Take a screenshot', desc: 'A toast confirms it too.' },
          ].map((cap) => (
            <div
              key={cap.tag}
              className={styles.hifiExactCaption}
              style={{ left: pctX(cap.cx - 150), top: pctY(784), width: pctX(300) }}
            >
              <span className={styles.hifiCaptionEyebrow}>{cap.tag}</span>
              <h4>{cap.title}</h4>
              <p>{cap.desc}</p>
            </div>
          ))}
        </div>

        <HiFiMobileShowcase
          screens={[
            {
              tabLabel: 'Copy Text',
              src: '/images/hifi-text-capture.png',
              alt: 'Passive text copy capture with confirmation toast',
              tag: 'TEXT',
              title: 'Copy text',
              desc: 'A toast confirms it.',
            },
            {
              tabLabel: 'Screenshot',
              src: '/images/hifi-screenshot-capture.png',
              alt: 'Passive screenshot capture with confirmation toast',
              tag: 'SCREENSHOT',
              title: 'Take a screenshot',
              desc: 'A toast confirms it too.',
            },
          ]}
          extra={
            <div
              className={styles.mobileCompCard}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                padding: '0.9rem 1.1rem',
              }}
            >
              <div>
                <span className={styles.hifiCaptionEyebrow} style={{ textAlign: 'left', marginBottom: 4 }}>
                  SAME WORKSPACE
                </span>
                <div className={styles.workspaceChip}>AI Writing Suite</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className={styles.noSwitchBig} style={{ fontSize: '1.75rem', lineHeight: 1 }}>
                  0
                </div>
                <span style={{ fontSize: '0.72rem', color: '#6b7280' }}>App switches</span>
              </div>
            </div>
          }
          callouts={[
            {
              title: "Copy, and it's kept",
              desc: 'Select text on any page and copy it. Session adds it to the active workspace without a context switch.',
            },
            {
              title: 'Passive by design',
              desc: 'Capture runs while the browser stays in front. No folder to pick and nothing to name.',
            },
            {
              title: 'Confirmation, not interruption',
              desc: 'A compact toast says what was saved and where, so the page stays readable underneath.',
            },
          ]}
        />
      </section>

      {/* =================================================================
          HIFI 05 / WORKSPACE  (y0 = 215)
         ================================================================= */}
      <section id="hifi-05" className={styles.hifiBoard}>
        <HiFiBoardHeader
          index={5}
          eyebrow="05 / WORKSPACE"
          title="Everything you collected, ready to think with."
          description="References scatter across tabs, photos and messages. The workspace gathers captured text, screenshots and notes into one note you can edit in place."
        />

        <div className={styles.hifiStage1200} style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
          <span
            className={styles.hifiWatermark}
            style={{ top: pctY(115), fontSize: 'clamp(4rem, 12.5vw, 11.5rem)' }}
          >
            WORKSPACE
          </span>
          <div
            className={styles.hifiArch}
            style={{ left: pctX(200), top: pctY(115), width: pctX(1040), height: pctY(700) }}
          />

          <motion.img
            src="/images/hifi-workspace.png"
            alt="Session workspace editor with captures and compact toolbar"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(534), top: pctY(75), width: pctX(372), zIndex: 5 }}
            whileHover={{ y: -12 }}
          />

          <HiFiCallout
            id="know-state"
            activeId={activeWorkspaceCallout}
            setActiveId={setActiveWorkspaceCallout}
            title="Always know the state"
            desc="A banner shows Collecting, All changes saved and days left, with Stop one tap away."
            side="left"
            textTop={85}
            dotX={569}
            dotY={211}
            elbowX={470}
          />

          <HiFiCallout
            id="captures-note"
            activeId={activeWorkspaceCallout}
            setActiveId={setActiveWorkspaceCallout}
            title="Captures arrive in the note"
            desc="Screenshots land inside the workspace as blocks, right next to your own text."
            side="left"
            textTop={435}
            dotX={582}
            dotY={503}
            elbowX={470}
          />

          <HiFiCallout
            id="stop-tap"
            activeId={activeWorkspaceCallout}
            setActiveId={setActiveWorkspaceCallout}
            title="Stop is one tap away"
            desc="End the session from the same banner, then review what you collected before it clears."
            side="right"
            textTop={85}
            dotX={864}
            dotY={220}
            elbowX={960}
          />

          <HiFiCallout
            id="edit-place"
            activeId={activeWorkspaceCallout}
            setActiveId={setActiveWorkspaceCallout}
            title="Edit in place"
            desc="A compact toolbar covers undo, redo, text style, links and lists without leaving the note."
            side="right"
            textTop={485}
            dotX={792}
            dotY={305}
            elbowX={980}
          />
        </div>

        <HiFiMobileShowcase
          screens={[
            {
              tabLabel: 'Workspace',
              src: '/images/hifi-workspace.png',
              alt: 'Session workspace editor with captures and compact toolbar',
              tag: 'WORKSPACE',
              title: 'One living research note',
              desc: 'Captured screenshots, snippets, and your notes side by side.',
            },
          ]}
          callouts={[
            {
              title: 'Always know the state',
              desc: 'A banner shows Collecting, All changes saved and days left, with Stop one tap away.',
            },
            {
              title: 'Captures arrive in the note',
              desc: 'Screenshots land inside the workspace as blocks, right next to your own text.',
            },
            {
              title: 'Stop is one tap away',
              desc: 'End the session from the same banner, then review what you collected before it clears.',
            },
            {
              title: 'Edit in place',
              desc: 'A compact toolbar covers undo, redo, text style, links and lists without leaving the note.',
            },
          ]}
        />
      </section>

      {/* =================================================================
          HIFI 06 / STASH & PROFILE  (y0 = 215)
         ================================================================= */}
      <section id="hifi-06" className={styles.hifiBoard}>
        <HiFiBoardHeader
          index={6}
          eyebrow="06 / STASH & PROFILE"
          title="Keep what matters. Control what clears."
          description="What people keep should be a choice, and what clears should be predictable. Stash holds the saved work; Profile holds the cleanup rules."
        />

        <div className={styles.hifiStage1200} style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
          <span className={styles.hifiWatermark} style={{ top: pctY(85) }}>
            STASH
          </span>
          <div
            className={styles.hifiArch}
            style={{ left: pctX(200), top: pctY(115), width: pctX(1040), height: pctY(700) }}
          />

          <motion.img
            src="/images/hifi-stash.png"
            alt="Stash library screen with color-coded countdowns"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(372), top: pctY(130), width: pctX(336), zIndex: 5 }}
            whileHover={{ y: -12, scale: 1.03 }}
          />

          <motion.img
            src="/images/hifi-profile.png"
            alt="Profile defaults and cleanup privacy controls"
            className={styles.hifiPhoneAbs}
            style={{ left: pctX(732), top: pctY(130), width: pctX(336), zIndex: 5 }}
            whileHover={{ y: -12, scale: 1.03 }}
          />

          <HiFiCallout
            id="find-state"
            activeId={activeStashCallout}
            setActiveId={setActiveStashCallout}
            title="Find it by state"
            desc="Search plus All, Recent and Favourites. Every workspace shows its days left, colour-coded by urgency."
            side="left"
            textTop={85}
            dotX={403}
            dotY={299}
            elbowX={360}
          />

          <HiFiCallout
            id="days-left"
            activeId={activeStashCallout}
            setActiveId={setActiveStashCallout}
            title="Days left, always visible"
            desc="Nothing is kept by accident: each workspace says exactly when it clears."
            side="left"
            textTop={485}
            dotX={402}
            dotY={543}
            elbowX={360}
          />

          <HiFiCallout
            id="cleanup-rules"
            activeId={activeStashCallout}
            setActiveId={setActiveStashCallout}
            title="Cleanup rules live in Profile"
            desc="Auto-cleanup sets the default window, with reminders before research expires."
            side="right"
            textTop={85}
            textLeft={1100}
            textWidth={276}
            dotX={1019}
            dotY={301}
            elbowX={1082}
          />

          <HiFiCallout
            id="privacy-plain"
            activeId={activeStashCallout}
            setActiveId={setActiveStashCallout}
            title="Privacy, stated plainly"
            desc="Permissions and temporary storage sit one tap away, so users see what Session holds."
            side="right"
            textTop={425}
            textLeft={1100}
            textWidth={276}
            dotX={1019}
            dotY={501}
            elbowX={1082}
          />

          {[
            { cx: 540, tag: 'STASH', title: 'Keep what matters', desc: 'Search, filter, favourite.' },
            { cx: 900, tag: 'PROFILE', title: 'Control what clears', desc: 'Defaults, reminders, privacy.' },
          ].map((cap) => (
            <div
              key={cap.tag}
              className={styles.hifiExactCaption}
              style={{ left: pctX(cap.cx - 150), top: pctY(831), width: pctX(300) }}
            >
              <span className={styles.hifiCaptionEyebrow}>{cap.tag}</span>
              <h4>{cap.title}</h4>
              <p>{cap.desc}</p>
            </div>
          ))}
        </div>

        <HiFiMobileShowcase
          screens={[
            {
              tabLabel: 'Stash',
              src: '/images/hifi-stash.png',
              alt: 'Stash library screen with color-coded countdowns',
              tag: 'STASH',
              title: 'Keep what matters',
              desc: 'Search, filter, favourite.',
            },
            {
              tabLabel: 'Profile',
              src: '/images/hifi-profile.png',
              alt: 'Profile defaults and cleanup privacy controls',
              tag: 'PROFILE',
              title: 'Control what clears',
              desc: 'Defaults, reminders, privacy.',
            },
          ]}
          callouts={[
            {
              title: 'Find it by state',
              desc: 'Search plus All, Recent and Favourites. Every workspace shows its days left, colour-coded by urgency.',
            },
            {
              title: 'Days left, always visible',
              desc: 'Nothing is kept by accident: each workspace says exactly when it clears.',
            },
            {
              title: 'Cleanup rules live in Profile',
              desc: 'Auto-cleanup sets the default window, with reminders before research expires.',
            },
            {
              title: 'Privacy, stated plainly',
              desc: 'Permissions and temporary storage sit one tap away, so users see what Session holds.',
            },
          ]}
        />
      </section>

      {/* =================================================================
          CASE STUDY / CLOSING ("Thank you.")
         ================================================================= */}
      <section id="hifi-closing" className={styles.closingStage}>
        <div className={styles.closingGlow} aria-hidden="true" />
        <div className={styles.closingInner}>
          <div className={styles.closingTopHairline}>
            <span>SESSION · UX CASE STUDY</span>
            <span>PRATHMESH</span>
          </div>

          <div className={styles.closingGrid}>
            <div className={styles.closingLeft}>
              <motion.h2
                className={styles.closingThankYou}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                Thank <span>you.</span>
              </motion.h2>

              <p className={styles.closingCopy}>
                Session began with a small, familiar frustration: research that leaves a mess behind.
                Thank you for taking the time to follow how I approached it, from the first
                interview to the final screen.
              </p>

              <div className={styles.closingSignoff}>
                <strong>Prathmesh</strong>
                <span>UX designer who also builds in React</span>
              </div>

              <span className={styles.closingConnectEyebrow}>LET&apos;S CONNECT</span>
              <div className={styles.closingLinksRow}>
                <Link
                  to="/"
                  className={styles.closingLinkPill}
                  onClick={() => triggerSound('pop')}
                  data-cursor-hover="true"
                >
                  <span>prathameshxd.vercel.app</span>
                  <span className={styles.closingArrow}>→</span>
                </Link>
                <a
                  href="https://www.behance.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.closingLinkPill}
                  onClick={() => triggerSound('pop')}
                  data-cursor-hover="true"
                >
                  <span>Behance</span>
                  <span className={styles.closingArrow}>→</span>
                </a>
              </div>
            </div>

            <div className={styles.closingPhonesStage}>
              <motion.img
                src="/images/hifi-workspace.png"
                alt="Session workspace"
                className={styles.closingPhoneLeft}
                whileHover={{ y: -14, rotate: -2 }}
              />
              <motion.img
                src="/images/hifi-active.png"
                alt="Session active home"
                className={styles.closingPhoneCenter}
                whileHover={{ y: -18, scale: 1.03 }}
              />
              <motion.img
                src="/images/hifi-stash.png"
                alt="Session stash library"
                className={styles.closingPhoneRight}
                whileHover={{ y: -14, rotate: 2 }}
              />
            </div>

            <div className={styles.mobileClosingPhone}>
              <img src="/images/hifi-active.png" alt="Session active home" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
