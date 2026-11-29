import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { useStudio } from '../context/StudioContext';
import styles from './Session.module.css';

const PROCESS_STEPS = [
  { num: '01', title: 'Research', desc: 'Survey, user interviews & competitor analysis across mobile tools.' },
  { num: '02', title: 'Define', desc: 'Synthesized insights, persona mapping & core user needs.' },
  { num: '03', title: 'Structure', desc: 'Information architecture, friction audit & core task flows.' },
  { num: '04', title: 'Explore', desc: 'Low-fidelity sketches, card sorting & wireframe iterations.' },
  { num: '05', title: 'Design', desc: 'Polished design system, dark UI kit & high-fidelity interactive prototype.' },
];

const SURVEY_STATS = [
  { val: '26.3%', heading: 'Screenshots keep it quick', text: 'Selected screenshots as their usual way to capture info.' },
  { val: '26.3%', heading: 'Organisation adds effort', text: 'Felt formatting and organising took longer than the task.' },
  { val: '63.2%', heading: 'Cleanup gets postponed', text: 'Clean up once a month or only when phone storage fills.' },
  { val: '42.1%', heading: 'Tabs become storage', text: 'Keep browser tabs open indefinitely as makeshift reminders.' },
];

const INTERVIEW_INSIGHTS = [
  { title: 'Open tabs preserve progress', text: 'Closing a tab feels like losing context and having to restart discovery from scratch.' },
  { title: 'Screenshots lose their source', text: 'The visual is captured, but returning to the origin article or purchase link is nearly impossible.' },
  { title: 'Organisation interrupts research', text: 'Naming folders, tagging notes, and formatting structures breaks creative momentum.' },
  { title: 'Saved doesn’t mean findable', text: 'Screenshots drown in camera rolls alongside personal photos and memes.' },
  { title: 'Cleanup gets postponed', text: 'Once a short research task concludes, deleting dozens of temporary artifacts feels like homework.' },
  { title: 'Stash keeps what matters', text: 'Users only need 5–10% of what they capture long-term; the rest should expire cleanly.' },
];

export default function Session() {
  const { triggerSound } = useStudio();

  return (
    <div className={styles.sessionPage}>
      <SEO
        title="Session — Mobile Research Tool Case Study"
        description="Session explores an ephemeral mobile workspace where temporary research clears itself while your best finds stay safe."
      />

      {/* ================= HERO ================= */}
      <section className={styles.hero}>
        <Link
          to="/projects"
          className={styles.backLink}
          onClick={() => triggerSound('tick')}
          data-cursor-hover="true"
        >
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        <div className={styles.heroMeta}>
          <span className={styles.monoTag}>MOBILE APP · UX / PRODUCT DESIGN</span>
        </div>

        <h1 className={styles.heroTitle}>Session</h1>
        <p className={styles.heroSubtitle}>
          A mobile workspace concept built around one simple principle: temporary research
          shouldn&apos;t leave a lasting mess.
        </p>

        <motion.div
          className={styles.heroBanner}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="/images/session-hero.png"
            alt="Session app mobile mockups"
            className={styles.heroImage}
          />
        </motion.div>
      </section>

      {/* ================= PROJECT METRICS ================= */}
      <section className={styles.overviewSection}>
        <div className={styles.overviewGrid}>
          <div className={styles.metaCard}>
            <span className={styles.metaLabel}>Role</span>
            <span className={styles.metaValue}>UX Research &amp; Product Design</span>
          </div>
          <div className={styles.metaCard}>
            <span className={styles.metaLabel}>Project Type</span>
            <span className={styles.metaValue}>Independent Concept</span>
          </div>
          <div className={styles.metaCard}>
            <span className={styles.metaLabel}>Category</span>
            <span className={styles.metaValue}>Mobile Research &amp; Focus</span>
          </div>
          <div className={styles.metaCard}>
            <span className={styles.metaLabel}>Core Innovation</span>
            <span className={styles.metaValue}>Auto-Clearing Ephemeral Stash</span>
          </div>
        </div>
      </section>

      {/* ================= THE PROBLEM & CONCEPT ================= */}
      <section className={styles.splitSection}>
        <div className={styles.splitGrid}>
          <div className={styles.problemCard}>
            <span className={`${styles.cardTag} ${styles.problemTag}`}>THE PROBLEM</span>
            <h2 className={styles.cardHeading}>Temporary research leaves a lasting mess.</h2>
            <p className={styles.cardText}>
              People doing short-term research on their phones save links, screenshots, and tabs
              scattered everywhere. Weeks later, camera rolls are cluttered, browser tabs reach 99+,
              and finding that one important reference feels impossible.
            </p>
          </div>

          <div className={styles.conceptCard}>
            <span className={`${styles.cardTag} ${styles.conceptTag}`}>THE CONCEPT</span>
            <h2 className={styles.cardHeading}>One temporary workspace for the task at hand.</h2>
            <p className={styles.cardText}>
              Session creates dedicated ephemeral workspaces where screenshots and links
              automatically clear themselves after 1, 3, or 7 days—while your best, finalized
              finds stay safe forever in Stash.
            </p>
          </div>
        </div>
      </section>

      {/* ================= DESIGN PROCESS ================= */}
      <section className={styles.processSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionMono}>FRAMEWORK</span>
          <h2 className={styles.sectionTitle}>My Design Process</h2>
        </div>

        <div className={styles.processGrid}>
          {PROCESS_STEPS.map((step) => (
            <div key={step.num} className={styles.processStep}>
              <span className={styles.stepNum}>{step.num}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= USER SURVEY INSIGHTS ================= */}
      <section className={styles.statsSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionMono}>USER SURVEY FINDINGS</span>
          <h2 className={styles.sectionTitle}>Saved for later. Scattered everywhere.</h2>
        </div>

        <div className={styles.statsGrid}>
          {SURVEY_STATS.map((stat) => (
            <div key={stat.heading} className={styles.statCard}>
              <span className={styles.statBig}>{stat.val}</span>
              <h3 className={styles.statHeading}>{stat.heading}</h3>
              <p className={styles.statText}>{stat.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= INTERVIEW INSIGHTS ================= */}
      <section className={styles.processSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionMono}>QUALITATIVE DISCOVERY</span>
          <h2 className={styles.sectionTitle}>What the interviews revealed</h2>
        </div>

        <div className={styles.insightsGrid}>
          {INTERVIEW_INSIGHTS.map((item) => (
            <div key={item.title} className={styles.insightCard}>
              <h3 className={styles.insightTitle}>{item.title}</h3>
              <p className={styles.insightText}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WIREFRAMES SHOWCASE ================= */}
      <section className={styles.showcaseSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionMono}>IDEATION &amp; STRUCTURE</span>
          <h2 className={styles.sectionTitle}>Wireframes &amp; Flow Exploration</h2>
        </div>

        <div className={styles.imageShowcase}>
          <img
            src="/images/session-wireframes.png"
            alt="Session app wireframes exploration"
            className={styles.showcaseImg}
            loading="lazy"
          />
        </div>
      </section>

      {/* ================= FINAL UI KIT & DESIGN SYSTEM ================= */}
      <section className={styles.showcaseSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionMono}>HIGH FIDELITY</span>
          <h2 className={styles.sectionTitle}>Dark UI Kit &amp; Micro-Interactions</h2>
        </div>

        <div className={styles.imageShowcase}>
          <img
            src="/images/session-ui-kit.png"
            alt="Session app dark UI kit and components"
            className={styles.showcaseImg}
            loading="lazy"
          />
        </div>
      </section>

      {/* ================= BOTTOM NAVIGATION ================= */}
      <nav className={styles.bottomNav}>
        <Link
          to="/projects/pathparcel"
          className={styles.navPrevNext}
          onClick={() => triggerSound('tick')}
          data-cursor-hover="true"
        >
          <span>Next Project</span>
          <strong>PathParcel →</strong>
        </Link>

        <Link
          to="/projects"
          className={styles.navPrevNext}
          style={{ textAlign: 'right' }}
          onClick={() => triggerSound('tick')}
          data-cursor-hover="true"
        >
          <span>View Archive</span>
          <strong>All Projects ↗</strong>
        </Link>
      </nav>

      <Footer />
    </div>
  );
}
