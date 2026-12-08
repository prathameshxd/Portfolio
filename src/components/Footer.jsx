import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check, MapPin, Moon, Sun } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import styles from './Footer.module.css';

const EMAIL = 'prathmeshpatila5@gmail.com';

const SITE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const EXTERNAL_LINKS = [
  { href: 'https://linkedin.com/in/prathamesh-patil-5652a1358/', label: 'LinkedIn' },
  { href: 'https://www.behance.net/prathmeshpatila5', label: 'Behance' },
  { href: 'https://github.com/prathameshxd', label: 'GitHub' },
  { href: '/Prathamesh_UXDesign.pdf', label: 'Resume PDF' },
];

const LEFT_TOOLS = [
  { id: 'figma', name: 'Figma', src: '/images/figma.svg', top: 12, x: 18, tilt: -11, dur: 4.8, delay: 0 },
  { id: 'miro', name: 'Miro', src: '/images/miro.svg', top: 58, x: 118, tilt: 9, dur: 5.4, delay: 0.6 },
  { id: 'framer', name: 'Framer', src: '/images/framer.svg', top: 146, x: 8, tilt: 7, dur: 4.5, delay: 1.1 },
  { id: 'notion', name: 'Notion', src: '/images/notion.svg', top: 204, x: 108, tilt: -8, dur: 5.8, delay: 0.3 },
  { id: 'html', name: 'HTML', src: '/images/html.svg', top: 296, x: 34, tilt: -5, dur: 5.1, delay: 0.9 },
];

const RIGHT_TOOLS = [
  { id: 'claude', name: 'Claude', src: '/images/claude.svg', top: 8, x: 22, tilt: 10, dur: 5.2, delay: 0.2 },
  { id: 'chatgpt', name: 'ChatGPT', src: '/images/chatgpt.svg', top: 72, x: 122, tilt: -9, dur: 4.7, delay: 0.8 },
  { id: 'gemini', name: 'Gemini', src: '/images/gemini.svg', top: 156, x: 14, tilt: -6, dur: 5.6, delay: 1.3 },
  { id: 'antigravity', name: 'Antigravity', src: '/images/antigravity.svg', top: 218, x: 118, tilt: 8, dur: 4.9, delay: 0.4 },
  { id: 'css', name: 'CSS', src: '/images/css.svg', top: 298, x: 18, tilt: 6, dur: 5.3, delay: 1.0 },
  { id: 'github', name: 'GitHub', src: '/images/github.svg', top: 328, x: 126, tilt: -10, dur: 4.6, delay: 1.5 },
];

const STATIC_WAVE_1 = 'M 0 48 C 240 16, 480 80, 720 48 C 960 16, 1200 80, 1440 48';
const STATIC_WAVE_2 = 'M 0 48 C 240 80, 480 16, 720 48 C 960 80, 1200 16, 1440 48';

/* Sample smooth continuously evolving dual DNA horizon waves */
function buildDnaWavePath(t, isSecondStrand) {
  const points = 48;
  const width = 1440;
  const midY = 48;
  const phaseShift = isSecondStrand ? Math.PI : 0;

  const freqMain = 2.6 + Math.sin(t * 0.27) * 0.7;
  const ampMain = 18 + Math.sin(t * 0.34 + (isSecondStrand ? 1.1 : 0)) * 9;
  const ampSub = 7 + Math.cos(t * 0.21) * 4;
  const speedMain = t * (isSecondStrand ? 1.15 : 1.45);
  const speedSub = t * (isSecondStrand ? -0.9 : 0.8);

  let d = '';
  for (let i = 0; i <= points; i += 1) {
    const x = (i / points) * width;
    const u = (i / points) * Math.PI * 2;
    const y =
      midY +
      Math.sin(u * freqMain - speedMain + phaseShift) * ampMain +
      Math.cos(u * 1.4 + speedSub + phaseShift * 0.5) * ampSub;
    d += i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(2)}` : ` L ${x.toFixed(1)} ${y.toFixed(2)}`;
  }
  return d;
}

function getIstClock() {
  const now = new Date();
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(now);
  const hour24 = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      hour12: false,
    }).format(now)
  );
  return { formatted, isDaylight: hour24 >= 6 && hour24 < 18 };
}

function ScatteredToolTile({ tool, side, reduced }) {
  const { triggerSound } = useStudio();
  const posStyle = side === 'left' ? { top: tool.top, left: tool.x } : { top: tool.top, right: tool.x };

  return (
    <motion.div
      className={styles.scatteredSlot}
      style={posStyle}
      animate={
        reduced
          ? undefined
          : {
              y: [0, -6, 0],
              rotateZ: [tool.tilt - 1.5, tool.tilt + 1.5, tool.tilt - 1.5],
            }
      }
      transition={{
        duration: tool.dur,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: tool.delay,
      }}
    >
      <button
        type="button"
        className={styles.toolCube3d}
        onMouseEnter={() => triggerSound('tick')}
        title={tool.name}
        data-cursor-hover="true"
      >
        <img src={tool.src} alt={tool.name} loading="lazy" />
        <span className={styles.toolTooltip}>{tool.name}</span>
      </button>
    </motion.div>
  );
}

export default function Footer() {
  const { triggerSound } = useStudio();
  const prefersReduced = useReducedMotion();
  const [clock, setClock] = useState(getIstClock);
  const [copied, setCopied] = useState(false);

  const wave1Ref = useRef(null);
  const wave2Ref = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => setClock(getIstClock()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  /* Smooth GPU-friendly evolving DNA wave animation along the footer's top two lines */
  useEffect(() => {
    if (prefersReduced) return undefined;
    let rafId;
    const start = performance.now();

    const frame = (now) => {
      const t = (now - start) / 1000;
      if (wave1Ref.current) {
        wave1Ref.current.setAttribute('d', buildDnaWavePath(t, false));
      }
      if (wave2Ref.current) {
        wave2Ref.current.setAttribute('d', buildDnaWavePath(t, true));
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  const handleCopyEmail = async () => {
    triggerSound('pop');
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const scrollToTop = () => {
    triggerSound('pop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allTools = [...LEFT_TOOLS, ...RIGHT_TOOLS];

  return (
    <footer className={styles.footerWrapper}>
      {/* Two Continuously Evolving Waving / DNA-Phase Horizon Lines */}
      <div className={styles.horizonBand} aria-hidden="true">
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className={styles.horizonSvg}>
          <path
            ref={wave1Ref}
            d={STATIC_WAVE_1}
            fill="none"
            stroke="rgba(20, 20, 19, 0.2)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            ref={wave2Ref}
            d={STATIC_WAVE_2}
            fill="none"
            stroke="rgba(46, 91, 255, 0.34)"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Organically Scattered 3D Tool Icons with Gentle Ambient Float */}
      <div className={styles.sideWingLeft} aria-hidden="true">
        {LEFT_TOOLS.map((tool) => (
          <ScatteredToolTile key={tool.id} tool={tool} side="left" reduced={prefersReduced} />
        ))}
      </div>
      <div className={styles.sideWingRight} aria-hidden="true">
        {RIGHT_TOOLS.map((tool) => (
          <ScatteredToolTile key={tool.id} tool={tool} side="right" reduced={prefersReduced} />
        ))}
      </div>

      <div className={styles.footerInner}>
        {/* Top Editorial Statement + Natural Location/Availability + Direct Email Typography */}
        <div className={styles.topBlock}>
          <div className={styles.editorialMetaLine}>
            <span className={styles.metaTime}>
              <MapPin size={12} color="#2e5bff" />
              <span>Kalyan, IN</span>
              <span>·</span>
              {clock.isDaylight ? (
                <Sun size={12} color="#d97706" aria-hidden="true" />
              ) : (
                <Moon size={12} color="#4f46e5" aria-hidden="true" />
              )}
              <span>{clock.formatted} IST</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className={styles.availabilityNote}>
              Looking forward to designing with thoughtful product teams.
            </span>
          </div>

          <h2 className={styles.closingHeading}>
            Let&apos;s shape products with <em>quiet clarity.</em>
          </h2>

          <div className={styles.emailEditorialRow}>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={styles.emailTextTrigger}
              data-cursor-hover="true"
              aria-label="Copy email address"
            >
              <span className={styles.emailAddrText}>{EMAIL}</span>
              <span
                className={`${styles.emailInlineHint} ${
                  copied ? styles.emailInlineHintCopied : ''
                }`}
              >
                {copied ? (
                  <>
                    <Check size={12} /> Copied
                  </>
                ) : (
                  'Copy'
                )}
              </span>
            </button>

            <div className={styles.directTextLinks}>
              <Link
                to="/contact"
                onClick={() => triggerSound('tick')}
                className={styles.plainActionLink}
                data-cursor-hover="true"
              >
                <span>Write a note</span>
                <ArrowUpRight size={14} />
              </Link>
              <a
                href={`mailto:${EMAIL}`}
                onClick={() => triggerSound('tick')}
                className={styles.plainActionLink}
                data-cursor-hover="true"
              >
                <span>Mail app</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Scattered Gentle Float Tools Strip on Smaller Viewports */}
          <div className={styles.compactToolsStrip} aria-hidden="true">
            {allTools.map((tool) => (
              <motion.div
                key={tool.id}
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: [0, -5, 0],
                        rotateZ: [tool.tilt * 0.6 - 1.5, tool.tilt * 0.6 + 1.5, tool.tilt * 0.6 - 1.5],
                      }
                }
                transition={{
                  duration: tool.dur,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: tool.delay,
                }}
              >
                <div className={styles.toolCube3d} title={tool.name}>
                  <img src={tool.src} alt={tool.name} loading="lazy" />
                  <span className={styles.toolTooltip}>{tool.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Minimal Explore & Elsewhere Rows */}
        <div className={styles.indexRows}>
          <div>
            <span className={styles.indexGroupLabel}>Explore</span>
            <nav className={styles.indexLinkList} aria-label="Footer navigation">
              {SITE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => triggerSound('tick')}
                  className={styles.indexLink}
                  data-cursor-hover="true"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <span className={styles.indexGroupLabel}>Elsewhere</span>
            <div className={styles.indexLinkList}>
              {EXTERNAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => triggerSound('tick')}
                  className={styles.indexLink}
                  data-cursor-hover="true"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Colophon Bar + Back to Top */}
        <div className={styles.colophonBar}>
          <div className={styles.copyright}>
            © {new Date().getFullYear()} Prathamesh Patil · Product Designer &amp; UI/UX Designer
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className={styles.backToTopBtn}
            data-cursor-hover="true"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <span className={styles.backArrowCircle} aria-hidden="true">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>

        {/* Giant Monumental Name Wordmark */}
        <div className={styles.wordmarkWrap} aria-hidden="true">
          <span className={styles.wordmarkText}>Prathamesh Patil</span>
        </div>
      </div>
    </footer>
  );
}
