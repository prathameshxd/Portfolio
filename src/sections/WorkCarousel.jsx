import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Link, useNavigate } from 'react-router-dom';
import { Hand } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import FlexCarousel from '../components/FlexCarousel/FlexCarousel';
import { coverBox, drawProjectCard } from '../components/ProjectCard/drawProjectCard';
import styles from './WorkCarousel.module.css';

function useMedia(query) {
  const [match, setMatch] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatch(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return match;
}

/* The split project cards, drawn as images so FlexCarousel can bend them. */
function useCardImages(projects, stacked) {
  const [urls, setUrls] = useState(null);
  useEffect(() => {
    let alive = true;
    let made = [];
    Promise.all(projects.map((p) => drawProjectCard(p, { stacked }).catch(() => p.cover))).then((list) => {
      made = list.filter((u) => u.startsWith('blob:'));
      if (alive) setUrls(list);
      else made.forEach((u) => URL.revokeObjectURL(u));
    });
    return () => {
      alive = false;
      made.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [projects, stacked]);
  return urls;
}

/* Card height (as a share of the stage) that keeps the card inside the flat
   middle of the liquid lens: about 70% of the stage width. */
function useCardHeight(stageRef, aspect) {
  const [h, setH] = useState(0.6);
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      const next = Math.min(0.94, (width * 0.7) / aspect / height);
      setH((prev) => (Math.abs(prev - next) < 0.01 ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [stageRef, aspect]);
  return h;
}

export default function WorkCarousel({ projects }) {
  const { triggerSound } = useStudio();
  const navigate = useNavigate();
  const leaving = useRef(false);
  const narrow = useMedia('(max-width: 700px)');
  const cardUrls = useCardImages(projects, narrow);
  const stageRef = useRef(null);
  // wide card is 2000x980; the stacked phone card is roughly 1000x1380
  const cardHeight = useCardHeight(stageRef, narrow ? 0.72 : 2000 / 980);


  const handleSelect = useCallback(
    (index) => {
      if (leaving.current) return;
      leaving.current = true;
      triggerSound('pop');
      const { href, to } = projects[index];
      if (href) {
        // its own site: a new tab, and this page stays ready for the next press
        window.setTimeout(() => {
          leaving.current = false;
          const tab = window.open(href, '_blank');
          if (tab) tab.opener = null;
          else window.location.assign(href);
        }, 520);
        return;
      }
      // the card grows into focus first, then the case study opens
      window.setTimeout(() => navigate(to), 520);
    },
    [navigate, projects, triggerSound],
  );

  const items = cardUrls
    ? projects.map((p, i) => ({ src: cardUrls[i], alt: `${p.title}: ${p.tagline ?? p.category}`, title: p.title, film: p.film && { src: p.film, ...coverBox(narrow) } }))
    : null;

  return (
    <div className={styles.wrap}>
      <p className={styles.hint} aria-hidden="true">
        <span className={styles.hintIcon}>
          <Hand size={14} strokeWidth={1.75} />
        </span>
        <span className={styles.hintDesktop}>Hold and drag to explore</span>
        <span className={styles.hintTouch}>Swipe to explore</span>
        <span className={styles.hintArrows}>← →</span>
      </p>

        <div ref={stageRef} className={styles.stage} data-cursor-hover="true" aria-hidden="true">
          {items && (
            <FlexCarousel
              items={items}
              preset="liquid"
              intro="rise"
              cardHeight={cardHeight}
              gap={28}
              radius={20}
              fit="natural"
              squeeze={0.12}
              captions={false}
              captureWheel={false}
              focusOnClick
              onSelect={handleSelect}
            />
          )}
        </div>

        {/* the same projects as real links, for keyboards and screen readers */}
        <ul className={styles.srList}>
          {projects.map((p) => (
            <li key={p.id}>
              {p.href ? (
                <a href={p.href} target="_blank" rel="noopener">
                  {p.title}. {p.tagline ?? ''} {p.story} Open {p.title} in a new tab
                </a>
              ) : (
                <Link to={p.to}>
                  {p.title}. {p.tagline ?? ''} {p.story} View case study
                </Link>
              )}
            </li>
          ))}
        </ul>
    </div>
  );
}

WorkCarousel.propTypes = {
  projects: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      tagline: PropTypes.string,
      story: PropTypes.string.isRequired,
      to: PropTypes.string,
      href: PropTypes.string,
      cover: PropTypes.string.isRequired,
      film: PropTypes.string,
    }),
  ).isRequired,
};
