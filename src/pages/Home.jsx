import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import SkyHero from '../sections/SkyHero';
import BringToTable from '../sections/BringToTable';
import ExperienceList from '../sections/ExperienceList';
import NoteWall from '../sections/NoteWall';
import WorkCarousel from '../sections/WorkCarousel';
import { useStudio } from '../context/StudioContext';
import styles from './Home.module.css';

const SELECTED_PROJECTS = [
  {
    id: 'refvault',
    meta: '01 · Desktop App and Browser Extension · Product Design',
    title: 'RefVault',
    summary:
      'A local library for design references. Save from any page, sort by project, and let your own AI read what you collected.',
    to: '/projects/refvault',
    cover: '/images/refvault/poster.webp',
    coverAlt: 'RefVault poster: the Home screen and browser extension popup beside the line Your references, sorted and ready for your AI',
  },
  {
    id: 'session',
    meta: '02 · Mobile Research Tool · UX Case Study',
    title: 'Session',
    summary:
      'An ephemeral research workspace where temporary screenshots and links clear themselves after 1, 3, or 7 days, while the best finds stay safe in Stash.',
    to: '/projects/session',
    cover: '/images/home/cover-session.webp',
    coverAlt: 'Three Session onboarding screens on phones over a blue sky',
  },
  {
    id: 'pathparcel',
    meta: '03 · Peer-to-Peer Delivery · Product & UX',
    title: 'PathParcel',
    summary:
      'Turning commuters’ daily routes into a trusted parcel network across dual sender and carrier flows.',
    to: '/projects/pathparcel',
    cover: '/images/home/cover-pathparcel.webp',
    coverAlt: 'PathParcel sender home, live tracking and commuter screens on phones',
  },
];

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

        <WorkCarousel projects={SELECTED_PROJECTS} />
      </section>

      {/* ================= EXPERIENCE ================= */}
      <ExperienceList />
      <NoteWall />

      <Footer />
    </div>
  );
}
