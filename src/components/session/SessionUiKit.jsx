import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  House,
  Bookmark,
  User,
  Folder,
  Star,
  Search,
  ChevronRight,
  ChevronLeft,
  Plus,
  Clock,
  FileText,
  ShieldCheck,
  Undo2,
  Redo2,
  X,
  ListTodo,
  ListOrdered,
  List,
  Check,
  Image as ImageIcon,
  Table,
  HelpCircle,
  Copy,
} from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import styles from '../../pages/Session.module.css';

const FONT_WEIGHTS = [
  { label: 'Medium', weight: 500 },
  { label: 'SemiBold', weight: 600 },
  { label: 'Bold', weight: 700 },
  { label: 'ExtraBold', weight: 800 },
];

const DARK_SWATCHES = [
  { name: 'Accent', hex: '#5B7CFF', bg: '#5B7CFF', darkText: false },
  { name: 'Page', hex: '#191919', bg: '#191919', darkText: false },
  { name: 'Surface', hex: '#202020', bg: '#202020', darkText: false },
  { name: 'Text', hex: '#D4D4D4', bg: '#D4D4D4', darkText: true },
  { name: 'Border', hex: '#2A2A2A', bg: '#2A2A2A', darkText: false },
];

const UI_ICONS = [
  { name: 'house', Icon: House },
  { name: 'bookmark', Icon: Bookmark },
  { name: 'user', Icon: User },
  { name: 'folder', Icon: Folder },
  { name: 'star', Icon: Star },
  { name: 'search', Icon: Search },
  { name: 'chevron right', Icon: ChevronRight },
  { name: 'chevron left', Icon: ChevronLeft },
  { name: 'plus', Icon: Plus },
  { name: 'clock', Icon: Clock },
  { name: 'file text', Icon: FileText },
  { name: 'shield check', Icon: ShieldCheck },
  { name: 'undo', Icon: Undo2 },
  { name: 'redo', Icon: Redo2 },
  { name: 'x', Icon: X },
  { name: 'list todo', Icon: ListTodo },
  { name: 'list ordered', Icon: ListOrdered },
  { name: 'list', Icon: List },
  { name: 'check', Icon: Check },
  { name: 'image', Icon: ImageIcon },
  { name: 'table', Icon: Table },
  { name: 'circle help', Icon: HelpCircle },
];

export default function SessionUiKit() {
  const { triggerSound } = useStudio();

  // Interactive Foundations State
  const [selectedWeight, setSelectedWeight] = useState(500);
  const [copiedHex, setCopiedHex] = useState(null);

  // Interactive UI Kit State
  const [starredIds, setStarredIds] = useState(['brand']);
  const [activeNavTab, setActiveNavTab] = useState('Home');
  const [duration, setDuration] = useState('3 days');
  const [filterTab, setFilterTab] = useState('All');
  const [toastDeletedVisible, setToastDeletedVisible] = useState(true);
  const [isCollecting, setIsCollecting] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [researchName, setResearchName] = useState('');
  const [selectedBlockType, setSelectedBlockType] = useState('Text');
  const [selectedAddTool, setSelectedAddTool] = useState('Text');

  const handleCopyHex = (hex) => {
    triggerSound('pop');
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const toggleStar = (id) => {
    triggerSound('tick');
    setStarredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleUndoDelete = () => {
    triggerSound('pop');
    setToastDeletedVisible(false);
    setTimeout(() => setToastDeletedVisible(true), 1200);
  };

  return (
    <div className={styles.darkWorld}>
      <div className={styles.darkInner}>
        {/* ================= SECTION 1: TYPOGRAPHY & COLOUR ================= */}
        <span className={styles.darkEyebrow}>Visual Foundations</span>
        <h2 className={styles.darkSectionHeading}>Typography &amp; colour.</h2>

        <div className={styles.typoSplit}>
          {/* Left: Manrope Weight Explorer */}
          <div>
            <span className={styles.darkEyebrow}>01 / Typography</span>
            <motion.div
              className={styles.manropeSpecimen}
              animate={{ fontWeight: selectedWeight }}
              transition={{ duration: 0.2 }}
              style={{ fontWeight: selectedWeight }}
            >
              Manrope
            </motion.div>
            <p style={{ fontSize: '1.15rem', color: '#9b9b9b', lineHeight: 1.6 }}>
              Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm
              <br />
              0123456789 / ! ? &amp; @ #
            </p>

            <div className={styles.weightButtons}>
              {FONT_WEIGHTS.map((fw) => (
                <button
                  key={fw.label}
                  type="button"
                  onClick={() => {
                    triggerSound('tick');
                    setSelectedWeight(fw.weight);
                  }}
                  className={`${styles.weightBtn} ${
                    selectedWeight === fw.weight ? styles.weightBtnActive : ''
                  }`}
                  style={{ fontWeight: fw.weight }}
                  data-cursor-hover="true"
                >
                  {fw.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Type Scale */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.65rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#6b6b6b', marginBottom: '0.35rem' }}>
                Display / 36 px · 44 line
              </div>
              <div
                style={{
                  fontSize: '2.1rem',
                  fontWeight: selectedWeight,
                  color: '#ffffff',
                  lineHeight: 1.2,
                }}
              >
                A clearer decision.
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: '#6b6b6b', marginBottom: '0.35rem' }}>
                Heading / 24 px · 32 line
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 700, color: '#ffffff' }}>
                Your research
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: '#6b6b6b', marginBottom: '0.35rem' }}>
                Body / 16 px · 24 line
              </div>
              <div style={{ fontSize: '1rem', color: '#d4d4d4' }}>
                Keep links, screenshots and notes together.
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: '#6b6b6b', marginBottom: '0.35rem' }}>
                Caption / 12 px · 16 line
              </div>
              <div style={{ fontSize: '0.78rem', color: '#9b9b9b' }}>
                24 items · Clears in 5 days
              </div>
            </div>
          </div>
        </div>

        {/* Click-to-Copy Colour Palette */}
        <span className={styles.darkEyebrow}>02 / Colour (Click to copy hex)</span>
        <div className={styles.paletteCard} style={{ marginBottom: '5.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff' }}>Dark palette</h3>
          <div className={styles.swatchesGrid}>
            {DARK_SWATCHES.map((sw) => (
              <button
                key={sw.name}
                type="button"
                className={styles.swatchBtn}
                onClick={() => handleCopyHex(sw.hex)}
                data-cursor-hover="true"
              >
                <div className={styles.swatchBox} style={{ background: sw.bg }}>
                  {copiedHex === sw.hex ? (
                    <span
                      style={{
                        color: sw.darkText ? '#191919' : '#ffffff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Check size={14} /> Copied
                    </span>
                  ) : (
                    <Copy
                      size={14}
                      style={{ opacity: 0.4, color: sw.darkText ? '#191919' : '#ffffff' }}
                    />
                  )}
                </div>
                <strong style={{ fontSize: '0.88rem', color: '#d4d4d4' }}>{sw.name}</strong>
                <span style={{ fontSize: '0.76rem', color: '#6b6b6b', fontFamily: 'monospace' }}>
                  {sw.hex}
                </span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '2rem' }}>
            <button
              type="button"
              onClick={() => handleCopyHex('#4FAE95')}
              style={{
                all: 'unset',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: '0.85rem',
                color: '#9b9b9b',
              }}
            >
              <span
                style={{ width: 12, height: 12, borderRadius: '50%', background: '#4FAE95' }}
              />
              Success #4FAE95 {copiedHex === '#4FAE95' && '✓'}
            </button>

            <button
              type="button"
              onClick={() => handleCopyHex('#FF7A66')}
              style={{
                all: 'unset',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: '0.85rem',
                color: '#9b9b9b',
              }}
            >
              <span
                style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF7A66' }}
              />
              Urgent #FF7A66 {copiedHex === '#FF7A66' && '✓'}
            </button>
          </div>
        </div>

        {/* ================= SECTION 2: LIVE INTERACTIVE UI KIT ================= */}
        <span className={styles.darkEyebrow}>UI Kit / Dark Theme (Interactive Playground)</span>
        <h2 className={styles.darkSectionHeading}>Try the core micro-interactions.</h2>

        <div className={styles.uiKitGrid}>
          {/* 01 / RESEARCH CARDS */}
          <div className={styles.uiKitDashedBox}>
            <span className={styles.uiKitBoxTitle}>01 / Research cards (click ★ to favourite)</span>

            {/* Long Active Research Card */}
            <div className={styles.researchCardDark}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Folder size={18} color="#9b9b9b" />
                  <strong style={{ color: '#d4d4d4', fontSize: '1rem' }}>UX Research</strong>
                </div>
                <button
                  type="button"
                  onClick={() => toggleStar('ux')}
                  style={{ all: 'unset', cursor: 'pointer' }}
                  aria-label="Toggle star for UX Research"
                >
                  <Star
                    size={16}
                    color={starredIds.includes('ux') ? '#fbbf24' : '#6b6b6b'}
                    fill={starredIds.includes('ux') ? '#fbbf24' : 'none'}
                  />
                </button>
              </div>
              <span style={{ fontSize: '0.8rem', color: '#6b6b6b' }}>9 items</span>
              <div style={{ height: 1, background: '#2a2a2a' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: '#7b95ff', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#5b7cff' }} />
                  3 days left
                </span>
                <ChevronRight size={15} color="#6b6b6b" />
              </div>
            </div>

            {/* Two Compact Workspace Folder Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                { id: 'brand', name: 'Brand Refresh', meta: '18 items · Updated today', status: 'Cleans up in 7 days', color: '#4fae95' },
                { id: 'ux2', name: 'UX Research', meta: '9 items · Opened today', status: 'Cleans up in 3 days', color: '#7b95ff' },
              ].map((card) => {
                const isStarred = starredIds.includes(card.id);
                return (
                  <div key={card.id} className={styles.researchCardDark}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Folder size={17} color="#9b9b9b" />
                      <button
                        type="button"
                        onClick={() => toggleStar(card.id)}
                        style={{ all: 'unset', cursor: 'pointer' }}
                        aria-label={`Toggle star for ${card.name}`}
                      >
                        <motion.div whileTap={{ scale: 1.35 }}>
                          <Star
                            size={15}
                            color={isStarred ? '#fbbf24' : '#6b6b6b'}
                            fill={isStarred ? '#fbbf24' : 'none'}
                          />
                        </motion.div>
                      </button>
                    </div>
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.92rem', color: '#d4d4d4' }}>
                        {card.name}
                      </strong>
                      <span style={{ fontSize: '0.72rem', color: '#6b6b6b' }}>{card.meta}</span>
                    </div>
                    <span style={{ fontSize: '0.76rem', color: card.color }}>{card.status}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 03 / ACTIONS & FILTERS */}
          <div className={styles.uiKitDashedBox} style={{ justifyContent: 'space-between' }}>
            <span className={styles.uiKitBoxTitle}>03 / Actions &amp; filters (interactive state)</span>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.65rem' }}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92, rotate: 90 }}
                onClick={() => triggerSound('pop')}
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  background: '#5b7cff',
                  border: 'none',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 8px 24px rgba(91, 124, 255, 0.45)',
                }}
                aria-label="Start research"
              >
                <Plus size={20} />
              </motion.button>
              <span style={{ fontSize: '0.8rem', color: '#9b9b9b' }}>Start research</span>
            </div>

            <div>
              <span style={{ fontSize: '0.78rem', color: '#6b6b6b', display: 'block', marginBottom: '0.65rem' }}>
                Research duration
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {['1 day', '3 days', '7 days', 'Custom'].map((d) => {
                  const isSel = duration === d;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        triggerSound('tick');
                        setDuration(d);
                      }}
                      style={{
                        padding: '0.65rem 1.25rem',
                        borderRadius: '14px',
                        border: `1px solid ${isSel ? '#5b7cff' : '#2a2a2a'}`,
                        background: isSel ? '#5b7cff' : '#202020',
                        color: isSel ? '#ffffff' : '#d4d4d4',
                        fontFamily: 'inherit',
                        fontSize: '0.86rem',
                        fontWeight: isSel ? 700 : 500,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span style={{ fontSize: '0.78rem', color: '#6b6b6b', display: 'block', marginBottom: '0.65rem' }}>
                Browse your research
              </span>
              <div style={{ display: 'inline-flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {['All', 'Recent', 'Favorites'].map((tab) => {
                  const isSel = filterTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        triggerSound('tick');
                        setFilterTab(tab);
                      }}
                      style={{
                        padding: '0.45rem 1rem',
                        borderRadius: '999px',
                        border: `1px solid ${isSel ? '#5b7cff' : '#2a2a2a'}`,
                        background: isSel ? '#5b7cff' : '#202020',
                        color: isSel ? '#ffffff' : '#9b9b9b',
                        fontFamily: 'inherit',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 02 / NAVIGATION DOCK */}
          <div className={styles.uiKitDashedBox} style={{ justifyContent: 'center', alignItems: 'center' }}>
            <span className={styles.uiKitBoxTitle} style={{ alignSelf: 'flex-start' }}>
              02 / Navigation (click tabs to animate pill)
            </span>

            <div
              style={{
                background: 'rgba(32, 32, 32, 0.9)',
                border: '1px solid #2a2a2a',
                borderRadius: '999px',
                padding: '0.4rem',
                display: 'inline-flex',
                gap: '0.35rem',
                margin: '1.5rem 0',
              }}
            >
              {[
                { label: 'Home', Icon: House },
                { label: 'Stash', Icon: Bookmark },
                { label: 'Profile', Icon: User },
              ].map(({ label, Icon }) => {
                const isSel = activeNavTab === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      triggerSound('tick');
                      setActiveNavTab(label);
                    }}
                    style={{
                      position: 'relative',
                      background: 'transparent',
                      border: 'none',
                      padding: '0.6rem 1.25rem',
                      borderRadius: '999px',
                      color: isSel ? '#7b95ff' : '#9b9b9b',
                      fontFamily: 'inherit',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      zIndex: 2,
                    }}
                  >
                    {isSel && (
                      <motion.span
                        layoutId="sessionDockPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '999px',
                          background: '#222b4d',
                          zIndex: -1,
                        }}
                      />
                    )}
                    <Icon size={16} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 04 / FEEDBACK TOASTS */}
          <div className={styles.uiKitDashedBox}>
            <span className={styles.uiKitBoxTitle}>04 / Feedback (click Undo to trigger toast transition)</span>

            <AnimatePresence mode="wait">
              {toastDeletedVisible ? (
                <motion.div
                  key="deleted-toast"
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  style={{
                    background: '#202020',
                    border: '1px solid #2a2a2a',
                    borderRadius: '18px',
                    padding: '1rem 1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <img
                      src="/images/session-logo-mark.svg"
                      alt="Session mark"
                      style={{ width: 34, height: 34, borderRadius: 9 }}
                    />
                    <div>
                      <strong style={{ display: 'block', color: '#ffffff', fontSize: '0.95rem' }}>
                        Workspace deleted
                      </strong>
                      <span style={{ fontSize: '0.78rem', color: '#9b9b9b' }}>
                        Removed from your research
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleUndoDelete}
                    style={{
                      background: '#222b4d',
                      border: '1px solid #35478c',
                      color: '#7b95ff',
                      padding: '0.45rem 0.95rem',
                      borderRadius: '10px',
                      fontFamily: 'inherit',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                    }}
                  >
                    Undo
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="restored-toast"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    background: '#172924',
                    border: '1px solid #4fae95',
                    borderRadius: '18px',
                    padding: '1.15rem 1.25rem',
                    color: '#4fae95',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                  }}
                >
                  ✓ Workspace restored!
                </motion.div>
              )}
            </AnimatePresence>

            <div
              style={{
                background: '#202020',
                border: '1px solid #2a2a2a',
                borderRadius: '18px',
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
              }}
            >
              <img
                src="/images/session-logo-mark.svg"
                alt="Session mark"
                style={{ width: 34, height: 34, borderRadius: 9 }}
              />
              <div>
                <strong style={{ display: 'block', color: '#ffffff', fontSize: '0.95rem' }}>
                  Screenshot saved
                </strong>
                <span style={{ fontSize: '0.78rem', color: '#9b9b9b' }}>
                  Added to AI Writing Suite
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SECTION 3: ICONS & CANVAS TOOLS ================= */}
        <div style={{ marginTop: '4rem' }}>
          <span className={styles.darkEyebrow}>UI Kit / Icons &amp; Controls</span>

          {/* 05 / Icon Library */}
          <div className={styles.uiKitDashedBox} style={{ marginBottom: '1.75rem' }}>
            <span className={styles.uiKitBoxTitle}>05 / Icon library</span>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
                gap: '1.35rem',
              }}
            >
              {UI_ICONS.map(({ name, Icon }) => (
                <motion.div
                  key={name}
                  whileHover={{ y: -3, color: '#5b7cff' }}
                  onMouseEnter={() => triggerSound('tick')}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#9b9b9b',
                    cursor: 'pointer',
                  }}
                >
                  <Icon size={20} />
                  <span style={{ fontSize: '0.72rem' }}>{name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className={styles.uiKitGrid}>
            {/* 06 / Inputs & Session Status */}
            <div className={styles.uiKitSolidBox}>
              <span className={styles.uiKitBoxTitle}>06 / Inputs &amp; session status</span>

              <div>
                <label style={{ fontSize: '0.75rem', color: '#6b6b6b', display: 'block', marginBottom: 6 }}>
                  Search
                </label>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    background: '#191919',
                    border: '1px solid #2a2a2a',
                    borderRadius: '14px',
                    padding: '0.75rem 1rem',
                  }}
                >
                  <Search size={16} color="#6b6b6b" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search workspaces or saved items"
                    style={{
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: '#d4d4d4',
                      fontFamily: 'inherit',
                      fontSize: '0.88rem',
                      width: '100%',
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.95rem', fontWeight: 600, color: '#d4d4d4', display: 'block', marginBottom: 8 }}>
                  Research name (optional)
                </label>
                <input
                  type="text"
                  value={researchName}
                  onChange={(e) => setResearchName(e.target.value)}
                  placeholder="e.g. AI Writing Suite"
                  style={{
                    width: '100%',
                    background: '#191919',
                    border: '1px solid #2a2a2a',
                    borderRadius: '14px',
                    padding: '0.85rem 1rem',
                    color: '#d4d4d4',
                    fontFamily: 'inherit',
                    fontSize: '0.92rem',
                    outline: 'none',
                  }}
                />
                <span style={{ fontSize: '0.74rem', color: '#6b6b6b', marginTop: 6, display: 'block' }}>
                  Name it now or later.
                </span>
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', color: '#6b6b6b', display: 'block', marginBottom: 8 }}>
                  Collection status (click Stop / Resume)
                </label>
                <div
                  style={{
                    background: '#191919',
                    border: '1px solid #2a2a2a',
                    borderRadius: '14px',
                    padding: '0.9rem 1.2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#ffffff', fontWeight: 600, fontSize: '0.9rem' }}>
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: isCollecting ? '#5b7cff' : '#6b6b6b',
                        }}
                      />
                      <span>
                        {isCollecting ? 'Collecting · All changes saved' : 'Paused · Ready when you are'}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.76rem', color: '#6b6b6b', paddingLeft: 16 }}>
                      Clears in 5 days
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      triggerSound('pop');
                      setIsCollecting(!isCollecting);
                    }}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: isCollecting ? '#ff7a66' : '#4fae95',
                      fontFamily: 'inherit',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                    }}
                  >
                    {isCollecting ? 'Stop' : 'Resume'}
                  </button>
                </div>
              </div>
            </div>

            {/* 07 / Canvas Tools */}
            <div className={styles.uiKitSolidBox}>
              <span className={styles.uiKitBoxTitle}>07 / Canvas tools</span>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                {/* Format a block */}
                <div
                  style={{
                    background: '#191919',
                    border: '1px solid #2a2a2a',
                    borderRadius: '14px',
                    padding: '1.15rem',
                  }}
                >
                  <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.85rem' }}>
                    Turn into
                  </div>
                  {[
                    { code: 'Aa', label: 'Text', desc: 'For notes and descriptions' },
                    { code: 'H1', label: 'Heading 1', desc: 'Main section title' },
                    { code: 'H2', label: 'Heading 2', desc: 'Section heading' },
                    { code: 'H3', label: 'Heading 3', desc: 'Small heading' },
                  ].map((item) => {
                    const isSel = selectedBlockType === item.label;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          triggerSound('tick');
                          setSelectedBlockType(item.label);
                        }}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          background: isSel ? '#242938' : 'transparent',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '0.55rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.65rem',
                          cursor: 'pointer',
                          marginBottom: '0.25rem',
                        }}
                      >
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: isSel ? '#5b7cff' : '#9b9b9b', width: 22 }}>
                          {item.code}
                        </span>
                        <div>
                          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#ffffff' }}>
                            {item.label}
                          </div>
                          <div style={{ fontSize: '0.68rem', color: '#6b6b6b' }}>{item.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Add a reference */}
                <div
                  style={{
                    background: '#191919',
                    border: '1px solid #2a2a2a',
                    borderRadius: '14px',
                    padding: '1.15rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.25rem' }}>
                      Add content
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#6b6b6b', marginBottom: '0.85rem' }}>
                      Insert below the selected block.
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    {['Text', 'Image', 'Table', 'File'].map((tool) => {
                      const isSel = selectedAddTool === tool;
                      return (
                        <button
                          key={tool}
                          type="button"
                          onClick={() => {
                            triggerSound('tick');
                            setSelectedAddTool(tool);
                          }}
                          style={{
                            background: isSel ? '#242938' : '#202020',
                            border: `1px solid ${isSel ? '#5b7cff' : '#2a2a2a'}`,
                            borderRadius: '8px',
                            padding: '0.6rem 0.4rem',
                            color: '#d4d4d4',
                            fontFamily: 'inherit',
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          {tool}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => triggerSound('pop')}
                    style={{
                      width: '100%',
                      marginTop: '0.75rem',
                      background: '#202020',
                      border: '1px solid #2a2a2a',
                      borderRadius: '8px',
                      padding: '0.55rem',
                      color: '#9b9b9b',
                      fontFamily: 'inherit',
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                    }}
                  >
                    Paste a link
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
