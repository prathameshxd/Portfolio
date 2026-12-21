import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useStudio } from '../../context/StudioContext';
import styles from './ProjectCard.module.css';

/* Split project card: the work on the left, the story on the right. */
export default function ProjectCard({ project, eager = false, className = '' }) {
  const { triggerSound } = useStudio();

  return (
    <Link
      to={project.to}
      className={`${styles.card} ${className}`}
      onClick={() => triggerSound?.('pop')}
      data-cursor-hover="true"
    >
      <div className={styles.media}>
        <img
          src={project.cover}
          alt={project.coverAlt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable="false"
        />
      </div>

      <div className={styles.body}>
        <p className={styles.category}>{project.category}</p>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.tagline}>{project.tagline}</p>
        <p className={styles.story}>{project.story}</p>
        <span className={styles.link}>
          View case study <span className={styles.arrow} aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    story: PropTypes.string.isRequired,
    to: PropTypes.string.isRequired,
    cover: PropTypes.string.isRequired,
    coverAlt: PropTypes.string.isRequired,
  }).isRequired,
  eager: PropTypes.bool,
  className: PropTypes.string,
};
