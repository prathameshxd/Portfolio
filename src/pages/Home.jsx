import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import SkyHero from '../sections/SkyHero';
import BringToTable from '../sections/BringToTable';
import ExperienceList from '../sections/ExperienceList';
import NoteWall from '../sections/NoteWall';
import { useStudio } from '../context/StudioContext';
import styles from './Home.module.css';

const SELECTED_PROJECTS = [
  {
    id: 'session',
    meta: '01 · Mobile Research Tool · UX Case Study',
    title: 'Session',
    summary:
      'An ephemeral research workspace where temporary screenshots and links clear themselves after 1, 3, or 7 days, while the best finds stay safe in Stash.',
    to: '/projects/session',
    stage: 'session',
    phones: [
      { src: '/images/home/session-phone-left.webp', alt: 'Session onboarding: your best finds, safe in Stash' },
      { src: '/images/home/session-phone-center.webp', alt: 'Session onboarding: capture without breaking focus' },
      { src: '/images/home/session-phone-right.webp', alt: 'Session onboarding: research that clears itself' },
    ],
  },
  {
    id: 'pathparcel',
    meta: '02 · Peer-to-Peer Delivery · Product & UX',
    title: 'PathParcel',
    summary:
      'Turning commuters’ daily routes into a trusted parcel network across dual sender and carrier flows.',
    to: '/projects/pathparcel',
    stage: 'pathparcel',
    phones: [
      { src: '/images/home/pp-home-sender.webp', alt: 'PathParcel sender home' },
      { src: '/images/home/pp-tracking.webp', alt: 'PathParcel live tracking with delivery PIN' },
      { src: '/images/home/pp-home-commuter.webp', alt: 'PathParcel commuter earning requests' },
    ],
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

        <div className={styles.workList}>
          {SELECTED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Link
                to={project.to}
                onClick={() => triggerSound('pop')}
                className={styles.workCard}
                data-cursor-hover="true"
              >
                <div>
                  <span className={styles.workMeta}>{project.meta}</span>
                  <h3 className={styles.workTitle}>{project.title}</h3>
                  <p className={styles.workDesc}>{project.summary}</p>
                  <span className={styles.workCta}>
                    <span>Read Case Study</span>
                    <ArrowUpRight size={15} />
                  </span>
                </div>

                <div className={`${styles.workVisual} ${styles[`stage_${project.stage}`]}`}>
                  <div className={styles.phoneFan}>
                    {project.phones.map((phone, i) => (
                      <img
                        key={phone.src}
                        src={phone.src}
                        alt={phone.alt}
                        className={`${styles.fanPhone} ${styles[`fan${i}`]}`}
                        loading="lazy"
                        decoding="async"
                      />
                    ))}
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <ExperienceList />
      <NoteWall />

      <Footer />
    </div>
  );
}
