import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import HobbiesShowcase from '../components/v2/HobbiesShowcase';
import { useStudio } from '../context/StudioContext';
import styles from './About.module.css';

const EXPERIENCE = [
  { period: 'Sep - Nov 2026', role: 'Product Design Intern', org: 'Intelgrader' },
  { period: 'Aug - Sep 2026', role: 'UX/UI Design Intern', org: 'YuPe' },
  { period: '2023 - 2026', role: 'B.Sc. Computer Science', org: 'Mumbai University' },
];

export default function About() {
  const { triggerSound } = useStudio();

  return (
    <div className={styles.aboutPage}>
      <SEO
        title="About & Hobbies | Prathamesh Patil"
        description="About Prathamesh Patil, Product & UI/UX Designer, Sahyadri trekker, and story-mode gamer."
      />

      <section className={styles.aboutHero}>
        <div className={styles.aboutHeroGrid}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <h1 className={styles.title}>Hello, I am Prathamesh Patil</h1>
            <p className={styles.roleTitle}>Product Designer</p>

            <p className={styles.lead}>
              I focus on turning cluttered, everyday habits into calm products that feel natural from
              the first tap, grounded in user research, clear information architecture, and thoughtful
              interactions.
            </p>

            <p className={styles.body}>
              Across design internships at <strong>Intelgrader</strong> and <strong>YuPe</strong>,
              plus case studies like <strong>Session</strong> and <strong>PathParcel</strong>, my
              work starts with listening, understanding why people lose momentum, and stripping away
              anything that gets in their way.
            </p>

            <div style={{ marginTop: '2rem', borderTop: '1px solid #e6e2d8', textAlign: 'left' }}>
              {EXPERIENCE.map((item) => (
                <div
                  key={item.org}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '1rem',
                    padding: '0.9rem 0',
                    borderBottom: '1px solid #e6e2d8',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <strong style={{ color: '#141413', fontSize: '0.95rem' }}>{item.role}</strong>
                    <span style={{ color: '#65635d', fontSize: '0.9rem' }}> · {item.org}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#7c7972' }}>
                    {item.period}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '2rem',
                display: 'flex',
                justifyContent: 'center',
                gap: '0.85rem',
                flexWrap: 'wrap',
              }}
            >
              <Link
                to="/projects"
                onClick={() => triggerSound('pop')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.82rem 1.45rem',
                  borderRadius: '999px',
                  background: '#141413',
                  color: '#faf9f5',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
                data-cursor-hover="true"
              >
                <span>View Case Studies</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href="/Prathamesh_UXDesign.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerSound('tick')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '0.82rem 1.35rem',
                  borderRadius: '999px',
                  background: 'transparent',
                  border: '1px solid #d9d4c7',
                  color: '#141413',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
                data-cursor-hover="true"
              >
                Resume PDF
              </a>
            </div>
          </motion.div>

        </div>
      </section>

      <HobbiesShowcase />

      <Footer />
    </div>
  );
}
