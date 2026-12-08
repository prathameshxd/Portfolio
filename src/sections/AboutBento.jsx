import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Sparkles,
  Camera,
  Layers,
  Code2,
  RotateCw,
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import styles from './AboutBento.module.css';

const HOBBIES_IMAGES = [
  { src: '/images/20250108_173040.webp', label: 'Sahyadri Ridge', alt: 'Sahyadri mountain trek ridge' },
  { src: '/images/20250109_071622.webp', label: 'Morning Mist', alt: 'Misty mountain sunrise' },
  { src: '/images/20251125_071838.webp', label: 'Golden Valley', alt: 'Golden hour mountain valley' },
  { src: '/images/20260202_123630.webp', label: 'Highland Trail', alt: 'Highland rugged trail' },
];

const WORK_MILESTONES = [
  {
    id: 'intelgrader',
    period: 'Sep – Nov 2026',
    role: 'Product Design Intern',
    company: 'Intelgrader',
    spec: '01 // SCALABLE DESIGN SYSTEM',
    detail: 'Architecting end-to-end design systems & intuitive workflows for grading and intelligence platforms.',
    active: true,
  },
  {
    id: 'yupe',
    period: 'Aug – Sep 2026',
    role: 'UX/UI Design Intern',
    company: 'YuPe',
    spec: '02 // AI FINANCIAL AGENT',
    detail: 'Spearheaded Yufi AI financial guidance and Finboard interaction flows (500+ active users).',
    active: false,
  },
  {
    id: 'education',
    period: '2023 – 2026',
    role: 'B.Sc. Computer Science',
    company: 'Mumbai University',
    spec: '03 // CORE CS & HCI',
    detail: 'Studied algorithms, human-computer interaction, and modern full-stack web engineering.',
    active: false,
  },
];

const STICKER_CHIPS = [
  { id: 'ui', label: 'UI/UX Design', sub: 'Systems & Micro-copy', type: 'tagUi', rotate: -3 },
  { id: 'motion', label: 'Motion Choreography', sub: 'Framer & CSS', type: 'tagMotion', rotate: 4 },
  { id: 'code', label: 'Creative Engineering', sub: 'React / Node', type: 'tagCode', rotate: -5 },
  { id: 'trek', label: '1,200m+ Climber', sub: 'Sahyadri Range', type: 'tagTrek', rotate: 3 },
];

export default function AboutBento() {
  const { triggerSound } = useStudio();
  const [designMode, setDesignMode] = useState('pixel'); // 'pixel' | 'wireframe'
  const [isPolaroidFlipped, setIsPolaroidFlipped] = useState(false);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [activeMilestoneId, setActiveMilestoneId] = useState(WORK_MILESTONES[0].id);

  const deskContainerRef = useRef(null);

  const toggleDesignMode = () => {
    triggerSound('pop');
    setDesignMode((prev) => (prev === 'pixel' ? 'wireframe' : 'pixel'));
  };

  const handlePolaroidClick = () => {
    triggerSound('tick');
    setIsPolaroidFlipped((prev) => !prev);
  };

  const handleMilestoneClick = (id) => {
    triggerSound('tick');
    setActiveMilestoneId(id);
  };

  const currentPhoto = HOBBIES_IMAGES[selectedPhotoIdx];
  const activeMilestone = WORK_MILESTONES.find((m) => m.id === activeMilestoneId);

  return (
    <section
      id="about"
      className={`${styles.spatialSection} ${
        designMode === 'wireframe' ? styles.modeWireframe : styles.modePixel
      }`}
    >
      <div ref={deskContainerRef} className={styles.deskSurface}>
        {/* Physical Tape Ruler Notches */}
        <div className={styles.tapeRuler} aria-hidden="true" />

        {/* ================= DESK TOP CONTROLS & STATUS ================= */}
        <header className={styles.deskHeader}>
          <div className={styles.deskTitleGroup}>
            <div className={styles.liveIndicator}>
              <span className={styles.pulseDot} />
            </div>
            <div>
              <div className={styles.deskLabel}>Designer&apos;s Infinite Desk // SPEC V3</div>
              <div className={styles.deskSubLabel}>
                Spatial Blueprint · Coordinate 19.0760° N, 72.8777° E
              </div>
            </div>
          </div>

          <div className={styles.modeSwitchContainer}>
            <button
              type="button"
              onClick={toggleDesignMode}
              className={styles.modeToggleBtn}
              data-cursor-hover="true"
              title="Toggle between Pixel-Perfect Render and Blueprint Wireframe"
            >
              <Code2 size={14} />
              <span>Mode:</span>
              <span className={styles.modeActiveTag}>
                {designMode === 'pixel' ? 'Pixel Perfect ✨' : 'Blueprint Wireframe 📐'}
              </span>
            </button>
          </div>
        </header>

        {/* ================= MAIN SPATIAL STAGE ================= */}
        <div className={styles.spatialStage}>
          {/* ================= LEFT WING: THE MANIFESTO & CAREER SPEC ================= */}
          <div className={styles.storyDeck}>
            {/* Story Card */}
            <article className={styles.manifestoCard}>
              <span className={styles.blueprintCoords}>FIGMA // 02_ABOUT_DESK</span>
              <span className={styles.specBadge}>
                <Sparkles size={12} /> THE PHILOSOPHY
              </span>

              <h2 className={styles.hugeStatement}>
                Crafting software where <em>messy systems</em> feel calm and tactile.
              </h2>

              <div className={styles.manifestoParagraphs}>
                <p>
                  I&apos;m a product designer and creative technologist with roots in{' '}
                  <span className={styles.highlightCode}>Computer Science</span>. I don&apos;t just
                  draw rectangle wireframes; I obsess over how components react, damp, and feel in
                  real production.
                </p>
                <p>
                  Whether architecting design systems at <strong>Intelgrader</strong>, building
                  AI-first fintech at <strong>YuPe</strong>, or navigating uncharted Sahyadri mountain
                  ridges, my focus is always clarity, intention, and irresistible micro-interactions.
                </p>
              </div>
            </article>

            {/* Career Timeline Schematic */}
            <div className={styles.schematicCard}>
              <div className={styles.schematicHeader}>
                <h3 className={styles.schematicTitle}>
                  <Layers size={18} /> Career Schematics
                </h3>
                <a
                  href="/Prathamesh_UXDesign.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.resumeBtn}
                  onClick={() => triggerSound('pop')}
                  data-cursor-hover="true"
                >
                  <span>Open Full PDF CV</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <div className={styles.timelineSchematicList}>
                {WORK_MILESTONES.map((item) => {
                  const isSelected = item.id === activeMilestoneId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleMilestoneClick(item.id)}
                      className={`${styles.timelineRow} ${
                        isSelected ? styles.timelineRowActive : ''
                      }`}
                      data-cursor-hover="true"
                    >
                      <span className={styles.timeDate}>{item.period}</span>
                      <div className={styles.timeRoleGroup}>
                        <span className={styles.timeRole}>{item.role}</span>
                        <span className={styles.timeCompany}>{item.company}</span>
                      </div>
                      <span className={styles.highlightCode}>{item.spec}</span>
                    </button>
                  );
                })}
              </div>

              {/* Live Spec Readout */}
              <AnimatePresence mode="wait">
                {activeMilestone && (
                  <motion.div
                    key={activeMilestone.id}
                    className={styles.timeDetailDrawer}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    💡 {activeMilestone.detail}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ================= RIGHT WING: THE PHYSICAL DESK PLAYGROUND ================= */}
          <div className={styles.deskPlayground}>
            {/* 3D Flippable Polaroid */}
            <div
              className={styles.polaroidFrame}
              onClick={handlePolaroidClick}
              data-cursor-hover="true"
              title="Click to flip Polaroid"
            >
              <div
                className={`${styles.polaroidInner} ${
                  isPolaroidFlipped ? styles.isFlipped : ''
                }`}
              >
                {/* FRONT: Authentic Polaroid Photo */}
                <div className={styles.polaroidFront}>
                  <div className={styles.polaroidTape} />
                  <div className={styles.polaroidPhotoContainer}>
                    <img
                      src="/avatar.webp"
                      alt="Prathamesh Patil"
                      className={styles.polaroidImg}
                    />
                  </div>
                  <div className={styles.polaroidBottomLabel}>
                    <span className={styles.handwrittenTitle}>Prathamesh Patil</span>
                    <span className={styles.flipHintBadge}>
                      <RotateCw size={11} /> Click to flip
                    </span>
                  </div>
                </div>

                {/* BACK: Index Card Field Notes */}
                <div className={styles.polaroidBack}>
                  <div className={styles.backHeader}>
                    <span className={styles.backTitle}>// FIELD_LOG_2026.TXT</span>
                    <span className={styles.backStamp}>VERIFIED PRODUCT DESIGNER</span>
                  </div>

                  <p className={styles.backNotes}>
                    &ldquo;Obsessed with tactile micro-interactions, clean design tokens, and
                    trekking remote Sahyadri summits with 35mm cameras.&rdquo;
                  </p>

                  <div className={styles.backMetaGrid}>
                    <div className={styles.backMetaItem}>
                      <span className={styles.backMetaLabel}>BASE LOCATION</span>
                      <span className={styles.backMetaVal}>Maharashtra, IN</span>
                    </div>
                    <div className={styles.backMetaItem}>
                      <span className={styles.backMetaLabel}>FAVORITE STACK</span>
                      <span className={styles.backMetaVal}>Figma + React + Motion</span>
                    </div>
                    <div className={styles.backMetaItem}>
                      <span className={styles.backMetaLabel}>HIGHEST SUMMIT</span>
                      <span className={styles.backMetaVal}>Kalsubai (1,646m)</span>
                    </div>
                    <div className={styles.backMetaItem}>
                      <span className={styles.backMetaLabel}>AVAILABILITY</span>
                      <span className={styles.backMetaVal}>Product &amp; AI Roles</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Draggable Role Stickers Tray */}
            <div className={styles.stickerTray}>
              {STICKER_CHIPS.map((chip) => (
                <motion.div
                  key={chip.id}
                  drag
                  dragConstraints={deskContainerRef}
                  dragElastic={0.2}
                  whileHover={{ scale: 1.08, zIndex: 40 }}
                  whileDrag={{ scale: 1.15, zIndex: 50 }}
                  onDragStart={() => triggerSound('pop')}
                  className={styles.draggableTag}
                  style={{ rotate: chip.rotate }}
                >
                  <div className={`${styles.tagPill} ${styles[chip.type]}`}>
                    <span>{chip.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 35mm Photography Viewfinder Selector */}
            <div className={styles.viewfinderCard}>
              <div className={styles.viewfinderTop}>
                <span className={styles.viewfinderTitle}>
                  <Camera size={13} /> 35mm FILM VIEWFINDER // {currentPhoto.label}
                </span>
              </div>

              <div className={styles.filmThumbGrid}>
                {HOBBIES_IMAGES.map((img, idx) => {
                  const isSelected = idx === selectedPhotoIdx;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => {
                        triggerSound('tick');
                        setSelectedPhotoIdx(idx);
                      }}
                      className={`${styles.thumbBtn} ${
                        isSelected ? styles.thumbBtnActive : ''
                      }`}
                      data-cursor-hover="true"
                    >
                      <img src={img.src} alt={img.alt} className={styles.thumbImg} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
