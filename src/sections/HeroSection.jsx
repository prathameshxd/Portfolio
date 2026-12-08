import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, MousePointerClick, PenTool, Cpu } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import styles from './HeroSection.module.css';

const ROLES = [
  {
    id: 'product',
    label: 'Product Designer',
    color: '#84CC16',
    tint: '#F7FEE7',
    Icon: MousePointerClick,
    note: '0 → 1 product strategy, flows & outcomes',
  },
  {
    id: 'ux',
    label: 'UX Designer',
    color: '#D946EF',
    tint: '#FDF4FF',
    Icon: PenTool,
    note: 'Research, IA & human-centered clarity',
  },
  {
    id: 'ai',
    label: 'AI Design Engineer',
    color: '#6366F1',
    tint: '#EEF2FF',
    Icon: Cpu,
    note: 'React, motion physics & agentic interfaces',
  },
];

export default function HeroSection() {
  const { triggerSound } = useStudio();
  const [activeRole, setActiveRole] = useState(null);

  const handleRoleSelect = (role) => {
    triggerSound('pop');
    setActiveRole((prev) => (prev?.id === role.id ? null : role));
  };

  return (
    <section className={styles.hero}>
      {/* 1. CONTINUOUSLY ANIMATED TOPOGRAPHIC CONTOURS & RINGS */}
      <div className={styles.topoCanvas} aria-hidden="true">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className={styles.topoSvg}
        >
          {/* Flowing Elevation Contour Lines */}
          <path
            d="M-120 740 C160 580, 380 720, 620 560 C860 400, 1080 540, 1560 360"
            className={`${styles.contourLine} ${styles.flowSlow}`}
          />
          <path
            d="M-100 660 C180 500, 410 640, 650 480 C890 320, 1110 460, 1560 280"
            className={`${styles.contourLine} ${styles.flowReverse}`}
          />
          <path
            d="M-80 580 C200 420, 440 560, 680 400 C920 240, 1140 380, 1560 200"
            className={`${styles.contourLineAccent} ${styles.flowMedium}`}
          />
          <path
            d="M-60 500 C220 340, 470 480, 710 320 C950 160, 1170 300, 1560 120"
            className={`${styles.contourLine} ${styles.flowSlow}`}
          />
          <path
            d="M-40 420 C240 260, 500 400, 740 240 C980 80, 1200 220, 1560 40"
            className={`${styles.contourLine} ${styles.flowReverse}`}
          />

          {/* Top-Right Summit Concentric Circles (Continuous Pulse & Rotate Loop) */}
          <g className={styles.summitGroupTop}>
            <ellipse
              cx="1080"
              cy="230"
              rx="220"
              ry="95"
              transform="rotate(-12 1080 230)"
              className={`${styles.contourRing} ${styles.ringOuter}`}
            />
            <ellipse
              cx="1090"
              cy="225"
              rx="140"
              ry="56"
              transform="rotate(-12 1090 225)"
              className={`${styles.contourRingAccent} ${styles.ringMid}`}
            />
            <ellipse
              cx="1098"
              cy="222"
              rx="68"
              ry="26"
              transform="rotate(-12 1098 222)"
              className={`${styles.contourRing} ${styles.ringInner}`}
            />
          </g>

          {/* Bottom-Left Summit Concentric Circles */}
          <g className={styles.summitGroupBottom}>
            <ellipse
              cx="290"
              cy="690"
              rx="240"
              ry="100"
              transform="rotate(8 290 690)"
              className={`${styles.contourRing} ${styles.ringOuter}`}
            />
            <ellipse
              cx="285"
              cy="692"
              rx="145"
              ry="58"
              transform="rotate(8 285 692)"
              className={`${styles.contourRingAccent} ${styles.ringMid}`}
            />
          </g>
        </svg>

        <div className={styles.elevationStamp}>
          19°14&apos;N 73°08&apos;E · SAHYADRI → SYSTEMS
        </div>
      </div>

      {/* 2. FOREGROUND STUDIO LAYOUT */}
      <div className={styles.heroInner}>
        {/* Center Editorial Statement */}
        <div className={styles.statementZone}>
          <div className={styles.headlineStage}>
            {/* 3 Tactile Sticker Chips around the headline */}
            {ROLES.map((role) => {
              const isSelected = activeRole?.id === role.id;
              const RoleIcon = role.Icon;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleRoleSelect(role)}
                  onMouseEnter={() => triggerSound('tick')}
                  className={`${styles.floatingChip} ${styles[`chip_${role.id}`]} ${isSelected ? styles.floatingChipActive : ''}`}
                  data-cursor-hover="true"
                >
                  {/* Circular Colored Icon Badge overlapping top-left */}
                  <span
                    className={styles.chipIconCircle}
                    style={{ backgroundColor: role.color }}
                    aria-hidden="true"
                  >
                    <RoleIcon size={14} color="#FFFFFF" strokeWidth={2.3} />
                  </span>

                  {/* Rectangular Sticker Card with Folded Top-Right Corner */}
                  <span
                    className={styles.chipCard}
                    style={{
                      backgroundColor: isSelected ? '#111111' : role.tint,
                      '--chip-accent': role.color,
                    }}
                  >
                    <span className={styles.chipFold} aria-hidden="true" />
                    <span className={styles.chipLabel}>{role.label}</span>
                  </span>
                </button>
              );
            })}

            <motion.h1
              className={styles.heroHeadline}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.line}>DESIGNING EXPERIENCES</span>
              <span className={styles.line}>THAT SOLVE</span>
              <span className={styles.line}>
                HUMAN <span className={styles.accentWord}>PROBLEMS.</span>
              </span>
            </motion.h1>
          </div>

          {/* Expandable Micro-Insight when a role chip is clicked */}
          <div className={styles.roleInsightSlot}>
            {activeRole ? (
              <p className={styles.roleInsightText}>
                <span
                  className={styles.insightDot}
                  style={{ backgroundColor: activeRole.color }}
                />
                {activeRole.note}
              </p>
            ) : (
              <p className={styles.roleSubHint}>
                Click any floating tag to see how I approach product &amp; AI craft.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div className={styles.bottomStrip}>
          <div className={styles.philosophyNote}>
            <span className={styles.metaMono}>00 · STUDIO THESIS</span>
            <p>
              Bridging human-centered product craft with intelligent, tactile software.
            </p>
          </div>

          <a
            href="#featured-work"
            onClick={() => triggerSound('pop')}
            className={styles.scrollPrompt}
            data-cursor-hover="true"
          >
            <span>Selected Work</span>
            <ArrowDownRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
