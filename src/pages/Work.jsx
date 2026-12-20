import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Tilt from 'react-parallax-tilt';
import Footer from '../components/Footer';
import TextAnimate from '../components/TextAnimate';
import styles from './Work.module.css';
import SEO from '../components/SEO';
import { useStudio } from '../context/StudioContext';

export default function Work() {
  const { triggerSound } = useStudio();

  return (
    <div className={styles.workPage}>
      <SEO 
        title="Work" 
        description="Explore my recent case studies and projects in UI/UX design."
      />
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <TextAnimate
            as="h1"
            by="word"
            startDelay={0.15}
            stagger={0.04}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.85rem, 5.5vw, 4.5rem)',
              fontWeight: 400,
              lineHeight: 1.06,
              color: '#141413',
              marginBottom: '0.85rem',
            }}
          >
            Selected Work
          </TextAnimate>
          <p className={styles.subtitle}>
            Product &amp; UI/UX case studies crafted around human habits, calm clarity, and intuitive flows.
          </p>
        </div>
      </section>

      <section className={styles.projectsSection}>
        {/* ================= PROJECT 00: REFVAULT ================= */}
        <motion.div
          initial={{ opacity: 0, y: 70, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '2.5rem' }}
        >
          <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} tiltReverse={true} style={{ display: 'block' }}>
            <Link
              to="/projects/refvault"
              className={styles.projectCard}
              data-cursor-hover="true"
              onClick={() => triggerSound('pop')}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
                e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
              }}
            >
              <div className={styles.cardContent}>
                <p className="label-mono">CASE STUDY · PRODUCT DESIGN · DESKTOP &amp; EXTENSION</p>
                <h2>RefVault</h2>
                <p>
                  A desktop app and browser extension that keeps design references in one library, sorted by project and readable by your own AI.
                </p>
                <div className={styles.viewProject}>
                  Read Case Study <span>→</span>
                </div>
              </div>
              <div className={styles.cardImagePlaceholder}>
                <img
                  src="/images/refvault/poster.webp"
                  alt="RefVault poster: the Home screen and browser extension popup beside the line Your references, sorted and ready for your AI"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
                  loading="lazy"
                />
              </div>
            </Link>
          </Tilt>
        </motion.div>

        {/* ================= PROJECT 01: SESSION (ABOVE PATHPARCEL) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 70, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '2.5rem' }}
        >
          <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} tiltReverse={true} style={{ display: 'block' }}>
            <Link
              to="/projects/session"
              className={styles.projectCard}
              data-cursor-hover="true"
              onClick={() => triggerSound('pop')}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
                e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
              }}
            >
              <div className={styles.cardContent}>
                <p className="label-mono">CASE STUDY · MOBILE RESEARCH &amp; UX</p>
                <h2>Session</h2>
                <p>
                  A temporary workspace where visual research clears itself automatically, while your best finds stay safe in Stash.
                </p>
                <div className={styles.viewProject}>
                  Read Case Study <span>→</span>
                </div>
              </div>
              <div className={styles.cardImagePlaceholder}>
                <img
                  src="/images/session-thumbnail.jpg"
                  alt="Session App Showcase"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  loading="lazy"
                />
              </div>
            </Link>
          </Tilt>
        </motion.div>

        {/* ================= PROJECT 02: PATHPARCEL ================= */}
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} tiltReverse={true} style={{ display: 'block' }}>
            <Link 
              to="/projects/pathparcel" 
              className={styles.projectCard} 
              data-cursor-hover="true"
              onClick={() => triggerSound('pop')}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
                e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
              }}
            >
              <div className={styles.cardContent}>
                <p className="label-mono">CASE STUDY · UX/UI DESIGN</p>
                <h2>PathParcel</h2>
                <p>Turning commuters&apos; daily routes into a parcel delivery network.</p>
                <div className={styles.viewProject}>
                  Read Case Study <span>→</span>
                </div>
              </div>
              <div className={styles.cardImagePlaceholder}>
                <div className={styles.mockupStack}>
                  <img src="/mockups/splash-screen.webp" className={`${styles.stackedMockup} ${styles.mockup1}`} alt="Splash Screen" loading="lazy" />
                  <img src="/mockups/onboarding-1.webp" className={`${styles.stackedMockup} ${styles.mockup2}`} alt="Onboarding 1" loading="lazy" />
                  <img src="/mockups/onboarding-2.webp" className={`${styles.stackedMockup} ${styles.mockup3}`} alt="Onboarding 2" loading="lazy" />
                </div>
              </div>
            </Link>
          </Tilt>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
