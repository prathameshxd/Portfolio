import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { useStudio } from '../context/StudioContext';
import styles from './Session.module.css';

const FIGMA_SECTIONS = [
  { id: 'thumbnail', src: '/images/session-hero.png', alt: 'Session App Hero Thumbnail' },
  { id: 'overview', src: '/images/session-figma-overview.png', alt: 'Case Study Overview' },
  { id: 'problem', src: '/images/session-figma-problem.png', alt: 'Problem & Concept' },
  { id: 'process', src: '/images/session-figma-process.png', alt: 'Design Process' },
  { id: 'survey', src: '/images/session-figma-survey.png', alt: 'Survey Insights' },
  { id: 'interview', src: '/images/session-figma-interview.png', alt: 'Interview Insights' },
  { id: 'competitive', src: '/images/session-figma-competitive.png', alt: 'Competitive Analysis' },
  { id: 'persona', src: '/images/session-figma-persona.png', alt: 'User Persona' },
  { id: 'empathy', src: '/images/session-figma-empathy.png', alt: 'Empathy Map' },
  { id: 'journey', src: '/images/session-figma-journey.png', alt: 'Journey Map' },
  { id: 'priorities', src: '/images/session-figma-priorities.png', alt: 'Needs & Design Priorities' },
  { id: 'ia', src: '/images/session-figma-ia.png', alt: 'Information Architecture' },
  { id: 'userflow', src: '/images/session-figma-userflow.png', alt: 'User Flow' },
  { id: 'wireframes', src: '/images/session-wireframes.png', alt: 'Wireframes' },
  { id: 'typography', src: '/images/session-figma-typography.png', alt: 'Typography & Dark Colours' },
  { id: 'uikit', src: '/images/session-ui-kit.png', alt: 'Dark UI Kit' },
  { id: 'components', src: '/images/session-figma-components.png', alt: 'Icons & Components' },
];

export default function Session() {
  const { triggerSound } = useStudio();

  return (
    <div className={styles.sessionPage}>
      <SEO
        title="Session — Mobile Research Tool Case Study"
        description="Session is a mobile app concept built around one simple principle: temporary research shouldn't leave a lasting mess."
      />

      {/* Top Floating / Sticky Navigation Bar */}
      <header className={styles.topBar}>
        <Link
          to="/projects"
          className={styles.backBtn}
          onClick={() => triggerSound('tick')}
          data-cursor-hover="true"
        >
          <ArrowLeft size={16} /> Back to Projects
        </Link>
        <span className={styles.projectPill}>SESSION · UX/UI CASE STUDY</span>
      </header>

      {/* Vertical Sequence of Exact Figma Canvas Frames */}
      <main className={styles.figmaFramesContainer}>
        {FIGMA_SECTIONS.map((section, idx) => (
          <motion.section
            key={section.id}
            id={section.id}
            className={styles.frameWrapper}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={section.src}
              alt={section.alt}
              className={styles.figmaFrameImg}
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
          </motion.section>
        ))}
      </main>

      {/* Bottom Navigation */}
      <nav className={styles.bottomNav}>
        <Link
          to="/projects/pathparcel"
          className={styles.navLink}
          onClick={() => triggerSound('tick')}
          data-cursor-hover="true"
        >
          <span>Next Case Study</span>
          <strong>PathParcel →</strong>
        </Link>

        <Link
          to="/projects"
          className={styles.navLink}
          style={{ textAlign: 'right' }}
          onClick={() => triggerSound('tick')}
          data-cursor-hover="true"
        >
          <span>All Selected Work</span>
          <strong>Back to Projects ↗</strong>
        </Link>
      </nav>

      <Footer />
    </div>
  );
}
