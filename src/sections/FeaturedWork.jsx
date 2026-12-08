import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import styles from './FeaturedWork.module.css';

export default function FeaturedWork() {
  const { triggerSound } = useStudio();
  const stackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  // Spring-smoothed scroll progress for 60fps liquid motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  // Card 01 (Session App) recedes in depth as Card 02 (PathParcel) stacks over it
  const card1Scale = useTransform(smoothProgress, [0.22, 0.82], [1, 0.93]);
  const card1Y = useTransform(smoothProgress, [0.22, 0.82], [0, -20]);
  const card1DimOpacity = useTransform(smoothProgress, [0.22, 0.82], [0, 0.42]);

  // Subtle scale-settle on Session thumbnail as you scroll into Card 01
  const sessionImgScale = useTransform(smoothProgress, [0, 0.35], [1.06, 1]);

  // Card 02 (PathParcel) fanned 3-screen parallax spread on scroll
  const fanLeftX = useTransform(smoothProgress, [0.35, 0.88], [24, -48]);
  const fanLeftRotate = useTransform(smoothProgress, [0.35, 0.88], [0, -9]);
  const fanRightX = useTransform(smoothProgress, [0.35, 0.88], [-24, 48]);
  const fanRightRotate = useTransform(smoothProgress, [0.35, 0.88], [0, 9]);
  const fanCenterY = useTransform(smoothProgress, [0.35, 0.88], [22, -8]);

  // Scroll progress bar width
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0.18, 1]);

  return (
    <section id="featured-work" className={styles.workSection}>
      <div className={styles.container}>
        {/* Section Header + Live Scroll Progress Rail */}
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionMono}>01 · SELECTED WORK</span>
            <h2 className={styles.sectionTitle}>Crafted Products &amp; Systems.</h2>
          </div>

          <div className={styles.headerActions}>
            <div className={styles.progressTrackWrap} aria-hidden="true">
              <span className={styles.progressNum}>01</span>
              <div className={styles.progressTrack}>
                <motion.div
                  className={styles.progressFill}
                  style={{ scaleX: progressScaleX }}
                />
              </div>
              <span className={styles.progressNum}>02</span>
            </div>

            <Link
              to="/projects"
              onClick={() => triggerSound('pop')}
              className={styles.allWorkLink}
              data-cursor-hover="true"
            >
              <span>All Projects</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* ================= STICKY DEPTH-STACKING SCROLL STAGE ================= */}
        <div ref={stackRef} className={styles.stackStage}>
          {/* CARD 01 (FIRST): SESSION APP | COMING SOON */}
          <div className={styles.stickySlot}>
            <motion.article
              className={`${styles.projectCard} ${styles.sessionCard}`}
              style={{
                scale: card1Scale,
                y: card1Y,
                transformOrigin: 'top center',
              }}
            >
              {/* Depth dim overlay when Card 02 stacks over */}
              <motion.div
                className={styles.depthVeil}
                style={{ opacity: card1DimOpacity }}
                aria-hidden="true"
              />

              <div className={styles.cardLeft}>
                <div className={styles.tagRow}>
                  <span className={styles.indexTag}>01 / 02</span>
                  <span className={styles.labBadge}>CASE STUDY · PRODUCT &amp; UX</span>
                </div>

                <h3 className={styles.projectTitle}>Session App</h3>
                <p className={styles.projectSummary}>
                  Capture visual research without breaking focus in an ephemeral workspace where
                  temporary screenshots clear themselves after 1, 3, or 7 days, while your
                  best finds stay safe in Stash.
                </p>

                <div className={styles.metaPillRow}>
                  <span className={styles.metaChip}>AI Design Engineering</span>
                  <span className={styles.metaChip}>Focus Capture</span>
                  <span className={styles.metaChip}>Auto-Clearing Stash</span>
                </div>

                <div className={styles.cardFooter}>
                  <Link
                    to="/projects/session"
                    onClick={() => triggerSound('pop')}
                    className={styles.primaryCta}
                    data-cursor-hover="true"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>

              <div className={styles.cardRight}>
                <div className={styles.thumbnailFrame}>
                  <motion.img
                    src="/images/session-thumbnail.jpg"
                    alt="Session App mobile UI showcase"
                    className={styles.sessionThumbnail}
                    style={{ scale: sessionImgScale }}
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.article>
          </div>

          {/* CARD 02 (SECOND): PATHPARCEL | CASE STUDY WITH SCROLL-FANNED MOCKUPS */}
          <div className={`${styles.stickySlot} ${styles.slotSecond}`}>
            <article className={`${styles.projectCard} ${styles.pathParcelCard}`}>
              <div className={styles.cardLeft}>
                <div className={styles.tagRow}>
                  <span className={styles.indexTag}>02 / 02</span>
                  <span className={styles.tagPillMuted}>CASE STUDY · PRODUCT &amp; UX</span>
                </div>

                <h3 className={styles.projectTitle}>PathParcel</h3>
                <p className={styles.projectSummary}>
                  Turning commuters&apos; daily routes into a peer-to-peer parcel delivery
                  network. Designed end-to-end across dual sender/commuter flows, trust
                  verification, and real-time handoff tracking.
                </p>

                <div className={styles.metaPillRow}>
                  <span className={styles.metaChip}>Mobile App UX</span>
                  <span className={styles.metaChip}>Dual-Sided Marketplace</span>
                  <span className={styles.metaChip}>Design System</span>
                </div>

                <div className={styles.cardFooter}>
                  <Link
                    to="/projects/pathparcel"
                    onClick={() => triggerSound('pop')}
                    className={styles.primaryCta}
                    data-cursor-hover="true"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>

              <div className={styles.cardRight}>
                <div className={styles.mockupFanStage}>
                  <motion.img
                    src="/mockups/home-sender.webp"
                    alt="PathParcel Sender Home"
                    className={`${styles.fanMockup} ${styles.fanLeft}`}
                    style={{ x: fanLeftX, rotate: fanLeftRotate }}
                    loading="lazy"
                  />
                  <motion.img
                    src="/mockups/tracking.webp"
                    alt="PathParcel Live Tracking"
                    className={`${styles.fanMockup} ${styles.fanCenter}`}
                    style={{ y: fanCenterY }}
                    loading="lazy"
                  />
                  <motion.img
                    src="/mockups/home-commuter.webp"
                    alt="PathParcel Commuter Mode"
                    className={`${styles.fanMockup} ${styles.fanRight}`}
                    style={{ x: fanRightX, rotate: fanRightRotate }}
                    loading="lazy"
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
