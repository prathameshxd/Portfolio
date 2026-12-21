import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import SkyHero from '../sections/SkyHero';
import BringToTable from '../sections/BringToTable';
import ExperienceList from '../sections/ExperienceList';
import NoteWall from '../sections/NoteWall';
import WorkCarousel from '../sections/WorkCarousel';
import { PROJECTS } from '../data/projects';
import { useStudio } from '../context/StudioContext';
import styles from './Home.module.css';

export default function Home() {
  const { triggerSound } = useStudio();

  return (
    <div className={styles.home}>
      <SEO
        title="Prathamesh Patil | Product Designer & UI/UX Designer"
        description="Portfolio of Prathamesh Patil, Product Designer and UI/UX Designer crafting calm digital products and thoughtful user experiences."
      />

      {/* ================= MEADOW SKY HERO ================= */}
      <SkyHero />

      {/* ================= THREE THINGS I CARE ABOUT ================= */}
      <BringToTable />

      {/* ================= SELECTED WORK ================= */}
      <section id="selected-work" className={styles.sectionWrap}>
        <div className={styles.sectionTop}>
          <div>
            <span className={styles.eyebrow}>Selected Work</span>
            <h2 className={styles.sectionTitle}>Case studies.</h2>
          </div>

          <Link
            to="/projects"
            onClick={() => triggerSound('tick')}
            className={styles.secondaryBtn}
            style={{ padding: '0.62rem 1.15rem', fontSize: '0.84rem' }}
            data-cursor-hover="true"
          >
            <span>All Work</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <WorkCarousel projects={PROJECTS} />
      </section>

      {/* ================= EXPERIENCE ================= */}
      <ExperienceList />
      <NoteWall />

      <Footer />
    </div>
  );
}
