import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Home, Mail, Volume2, VolumeX } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import styles from './StudioDock.module.css';

export default function StudioDock() {
  const { soundEnabled, toggleSound, triggerSound } = useStudio();
  const location = useLocation();

  return (
    <div className={styles.dockWrapper}>
      <nav className={styles.dock} aria-label="Studio Control Dock">
        <Link
          to="/"
          onClick={() => triggerSound('pop')}
          onMouseEnter={() => triggerSound('tick')}
          className={`${styles.navItem} ${location.pathname === '/' ? styles.navItemActive : ''}`}
          data-cursor-hover="true"
          title="Home"
        >
          <Home size={16} />
          <span className={styles.label}>Home</span>
        </Link>

        <Link
          to="/projects"
          onClick={() => triggerSound('pop')}
          onMouseEnter={() => triggerSound('tick')}
          className={`${styles.navItem} ${location.pathname.startsWith('/projects') ? styles.navItemActive : ''}`}
          data-cursor-hover="true"
          title="Projects"
        >
          <Briefcase size={16} />
          <span className={styles.label}>Work</span>
        </Link>

        <Link
          to="/contact"
          onClick={() => triggerSound('pop')}
          onMouseEnter={() => triggerSound('tick')}
          className={`${styles.navItem} ${location.pathname === '/contact' ? styles.navItemActive : ''}`}
          data-cursor-hover="true"
          title="Contact"
        >
          <Mail size={16} />
          <span className={styles.label}>Contact</span>
        </Link>

        <span className={styles.divider} aria-hidden="true" />

        {/* Web Audio Sound Toggle */}
        <button
          type="button"
          onClick={toggleSound}
          className={`${styles.soundBtn} ${soundEnabled ? styles.soundBtnOn : ''}`}
          data-cursor-hover="true"
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute tactile UI sounds' : 'Enable tactile UI sounds'}
          title={soundEnabled ? 'Sound: ON' : 'Sound: OFF'}
        >
          {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>
      </nav>
    </div>
  );
}
