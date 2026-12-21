import { motion } from 'framer-motion';
import Footer from '../components/Footer';
import TextAnimate from '../components/TextAnimate';
import styles from './Work.module.css';
import SEO from '../components/SEO';
import ProjectCard from '../components/ProjectCard/ProjectCard';
import { PROJECTS } from '../data/projects';

export default function Work() {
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
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.id}
            className={styles.cardRow}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProjectCard project={project} eager={i === 0} />
          </motion.div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
