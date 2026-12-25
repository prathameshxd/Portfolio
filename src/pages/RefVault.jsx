import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { useStudio } from '../context/StudioContext';
import { SVG } from '../components/refvault/svgs';
import Film from '../components/refvault/Film';
import styles from './RefVault.module.css';

/* RefVault case study. Mirrors the "📰 Case study" page in the RefVault Figma file:
   same sections, copy, colours (product tokens) and illustrations. */

const EASE = [0.16, 1, 0.3, 1];
const IMG = '/images/refvault';

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}
Reveal.propTypes = {
  children: PropTypes.node,
  delay: PropTypes.number,
  y: PropTypes.number,
  className: PropTypes.string,
  as: PropTypes.string,
};

/** Product illustration. Strokes draw in when it scrolls into view; it lifts on hover. */
function Ill({ name, className = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <span
      ref={ref}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`${styles.ill} ${inView ? styles.drawn : ''} ${className}`}
      // Static SVG exported from our own Figma file.
      dangerouslySetInnerHTML={{ __html: SVG[name] }}
    />
  );
}
Ill.propTypes = { name: PropTypes.string.isRequired, className: PropTypes.string, label: PropTypes.string };

function Spot({ name }) {
  return <Ill name={`spot_${name}`} className={styles.spot} />;
}
Spot.propTypes = { name: PropTypes.string.isRequired };

/** Screenshot that opens in the lightbox. */
function Shot({ src, alt, w, h, onZoom, className = '', priority = false }) {
  return (
    <button
      type="button"
      className={`${styles.shot} ${className}`}
      onClick={() => onZoom({ src, alt, w, h })}
      aria-label={`Enlarge: ${alt}`}
      data-cursor-hover="true"
    >
      <img
        src={src}
        alt={alt}
        width={w}
        height={h}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </button>
  );
}
Shot.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  w: PropTypes.number,
  h: PropTypes.number,
  onZoom: PropTypes.func.isRequired,
  className: PropTypes.string,
  priority: PropTypes.bool,
};

function Section({ id, theme = 'light', tight = false, children, label }) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`${styles.section} ${theme === 'dark' ? styles.dark : styles.light} ${tight ? styles.tight : ''}`}
    >
      <div className={styles.inner}>{children}</div>
    </section>
  );
}
Section.propTypes = {
  id: PropTypes.string,
  theme: PropTypes.oneOf(['light', 'dark']),
  tight: PropTypes.bool,
  children: PropTypes.node,
  label: PropTypes.string,
};

function Head({ num, label, title, lead, ill, illSize = 'md' }) {
  return (
    <div className={styles.top}>
      <div className={styles.head}>
        <Reveal as="p" className={styles.label}>
          {num}
          <span className={styles.dash}>·</span>
          {label}
        </Reveal>
        <Reveal as="h2" delay={0.06} className={styles.h1}>
          {title}
        </Reveal>
        {lead && (
          <Reveal as="p" delay={0.12} className={styles.lead}>
            {lead}
          </Reveal>
        )}
      </div>
      {ill && <Ill name={ill} className={`${styles.headIll} ${illSize === 'lg' ? styles.headIllLg : ''}`} />}
    </div>
  );
}
Head.propTypes = {
  num: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  title: PropTypes.node.isRequired,
  lead: PropTypes.node,
  ill: PropTypes.string,
  illSize: PropTypes.string,
};

function SubHead({ title, body }) {
  return (
    <Reveal className={styles.subHead}>
      <h3 className={styles.h2}>{title}</h3>
      {body && <p className={styles.body2}>{body}</p>}
    </Reveal>
  );
}
SubHead.propTypes = { title: PropTypes.node.isRequired, body: PropTypes.node };

/** Children appear one after another as the group scrolls in. */
function Stagger({ children, className, gap = 0.08, as = 'div' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {Array.isArray(children)
        ? children.map((c, i) => (
            <motion.div
              key={i}
              className={styles.staggerItem}
              variants={{
                hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 22 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
              }}
            >
              {c}
            </motion.div>
          ))
        : children}
    </Tag>
  );
}
Stagger.propTypes = { children: PropTypes.node, className: PropTypes.string, gap: PropTypes.number, as: PropTypes.string };

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const FACTS = [
  ['Role', 'Product designer and front-end builder. Research, IA, UI, brand, motion and code.'],
  ['Team', 'Solo, self-initiated. I was also the first user.'],
  ['Platforms', 'Desktop app, mobile web and a Chromium browser extension.'],
  ['Stack', 'Figma, React, TypeScript and a local Node server.'],
];

const JOURNEY = [
  ['messy', 'Problem', 'References scattered across five places.'],
  ['research', 'Research', 'Audited the tools designers already use.'],
  ['map', 'Structure', 'Rebuilt the app around four places.'],
  ['sketch', 'Design', 'Monochrome UI, illustrations and motion.'],
  ['build', 'Build', 'Wrote the desktop app myself.'],
  ['extension', 'Extension', 'Save from any page in one click.'],
  ['ship', 'Ship', 'Released. Usability testing is next.'],
];

const PAINS = [
  ['Too many places', 'Five or more places to look, each with its own login and its own idea of a folder.'],
  ['No source', 'A screenshot forgets where it came from and why I saved it.'],
  ['My AI couldn’t see them', 'My AI could write a brief, but it couldn’t see a single reference I had saved.'],
];

const AUDIT = [
  ['Eagle', 'A library on my computer', 'Tagging and browsing very large image collections', 'No projects with a brief, no way to hand references to an AI'],
  ['Milanote', 'Cloud boards', 'Moodboards and visual notes', 'References live in its cloud, not in my files'],
  ['Pinterest', 'Cloud feed', 'Endless discovery', 'Built for browsing, not for organising one project'],
  ['Are.na', 'Cloud channels', 'Slow, research-style collections', 'No briefs and no link to my AI tools'],
];

const JOBS = [
  ['frame', 'When I see a great screen, I want to save it in one click, so I can keep browsing.'],
  ['folder', 'When I start a project, I want its references and brief in one place, so I don’t rebuild a moodboard from scratch.'],
  ['plug', 'When I ask my AI for help, I want it to see my references, so its answers fit what I’m making.'],
];

const BEFORE_CHIPS = [
  ['Workspaces', -4],
  ['Categories', 3],
  ['Collections', -2],
  ['Tags · theme · source', 2.5],
  ['Screenshots inbox', -3],
];
const NO_HOME = [
  ['Spec', -3],
  ['Build', 4],
  ['Gap check', -2],
  ['Moodboard', 3],
  ['Connect AI', -4],
];
const AFTER = [
  ['Home', 'What needs me today?'],
  ['Library', 'What have I saved?'],
  ['Projects', 'What am I making?'],
  ['Discover', 'What’s out there?'],
];

const GLOBAL = ['Search  ·  Ctrl K', 'Add reference', 'Connect AI'];
const GLOBAL_RIGHT = ['Account menu  →  Settings', 'Browser extension  →  To sort'];
const SITEMAP = [
  ['Home', ['Greeting and stats', 'Capture bar', 'To sort card', 'Continue: recent projects', 'Setup checklist']],
  ['Library', ['All  /  To sort', 'Categories: Landing, SaaS, Mobile, Dashboard, Case study, Other', 'Filters: colour, tone, source, screen, date, tag', 'Views: Grid, Board, List', 'Reference detail']],
  ['Projects', ['All projects', 'New project', 'Project › References', 'Project › Brief']],
  ['Discover', ['Design systems', 'UI kits', 'Mobile kits', 'Wireframe kits', 'Icon sets', 'Mockups']],
  ['Settings', ['General', 'Library', 'AI', 'Shortcuts', 'Data and about']],
];

const MODEL = [
  ['Sources', 'Ways in', ['Browser extension', 'Add reference dialog', 'Paste with Ctrl+V', 'Screenshots folder']],
  ['Holding area', 'To sort', ['New saves wait here', 'Auto-sorted by category', 'One click to confirm']],
  ['Core object', 'Reference', ['Image', 'Source link', 'Palette', 'Category and tags'], true],
  ['Core object', 'Project', ['References', 'Brief', 'Palette summary'], true],
  ['Way out', 'Your AI', ['Reads projects and references', 'Over MCP, on your computer', 'No AI bill from RefVault']],
];

const FLOWS = [
  {
    spot: 'grab',
    title: 'Save a reference from the web',
    steps: [
      ['start', 'Sees a good screen on Dribbble'],
      ['step', 'Clicks the extension'],
      ['dec', 'App running?', 'Popup says so, with Try again'],
      ['step', 'Picks Screenshot or Main image'],
      ['step', 'Chooses a project (optional)'],
      ['end', 'Saved to To sort with its source link'],
    ],
  },
  {
    spot: 'tray',
    title: 'Sort and use',
    steps: [
      ['start', 'Home shows references to sort'],
      ['step', 'Opens Library · To sort'],
      ['dec', 'Category right?', 'Change category in one click'],
      ['step', 'Confirms'],
      ['step', 'Adds to a project'],
      ['end', 'Project has references and a brief'],
    ],
  },
  {
    spot: 'plug',
    title: 'Connect your AI',
    steps: [
      ['start', 'Sees the dashed AI pill'],
      ['step', 'Opens Connect AI'],
      ['step', 'Picks Claude app, code editor or web chat'],
      ['step', 'Copies one command into the terminal'],
      ['dec', 'Connected?', 'Waits, or offers an API key instead'],
      ['end', 'AI can read projects and references'],
    ],
  },
];

const EXT_FACTS = [
  ['Platform', 'Manifest V3 extension'],
  ['Browsers', 'Chrome, Edge and Brave'],
  ['Two ways to save', 'Popup or right-click menu'],
  ['Privacy', 'Talks only to the app on your computer'],
];

const EXT_STEPS = [
  ['grab', 'Click the icon', 'On any page, open RefVault Capture or right-click an image.'],
  ['frame', 'Pick what to grab', 'Screenshot of what you see, or the page’s main image.'],
  ['tray', 'It lands in To sort', 'Saved with its source link, ready to file into a project.'],
];

const PRINCIPLES = [
  ['Icons over instructions', 'Each option is a tile with an icon and a two-word label.'],
  ['One decision per step', 'No nested choices. Advanced options stay hidden until asked for.'],
  ['One command to connect', 'One command connects your AI. No keys typed into forms.'],
];

const LEARNED = [
  ['Naming is design', 'Most of the confusion in version one was vocabulary. Renaming four things fixed more than any new screen.'],
  ['Fewer colours, clearer hierarchy', 'Removing the accent colour forced hierarchy to come from type, space and the references themselves.'],
  ['Building it showed the gaps', 'Building it myself meant every state, error and empty screen had to exist, not just the happy path.'],
];
const NEXT = [
  ['Test with five designers', 'Twenty-minute sessions with three tasks: save from the web, connect an AI, find something blue.'],
  ['Publish the extension', 'Ship to the Chrome Web Store so anyone can install it in one click.'],
  ['Grow Discover', 'Keep adding verified, credited free Figma resources, reviewed by hand.'],
];

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Hero({ onZoom }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const shotY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const word = 'RefVault';

  return (
    <section ref={ref} className={`${styles.hero} ${styles.dark}`} aria-label="Introduction">
      <motion.div className={styles.heroGlow} style={{ y: glowY }} aria-hidden="true" />
      <div className={styles.heroBar}>
        <Link to="/projects" className={styles.back} data-cursor-hover="true">
          <ArrowLeft size={16} aria-hidden="true" /> Back to Work
        </Link>
        <p className={styles.heroMeta}>Case study  ·  Product design  ·  2026</p>
      </div>

      <div className={styles.heroCopy}>
        <motion.span
          className={styles.heroLogo}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: SVG.logo }}
        />
        <h1 className={styles.heroTitle} aria-label={word}>
          {word.split('').map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className={styles.heroChar}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: '0.5em', filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.045 }}
            >
              {ch}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className={styles.heroLead}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
        >
          A desktop app and browser extension for saving design references, organising them by project and sharing
          them with your own AI. Designed and built on my own in 2026.
        </motion.p>
      </div>

      <div className={styles.heroStage}>
        <motion.div
          className={styles.heroShot}
          style={{ y: shotY }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 120, rotateX: 18 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.55 }}
        >
          <Shot
            src={`${IMG}/hero.webp`}
            alt="RefVault Home screen in dark theme: greeting, capture bar, To sort count and recent projects"
            w={2000}
            h={839}
            onZoom={onZoom}
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
Hero.propTypes = { onZoom: PropTypes.func.isRequired };

function ProductFilm() {
  return (
    <section id="film" aria-label="Product film" className={`${styles.section} ${styles.dark} ${styles.filmSection}`}>
      <Reveal className={styles.filmInner} y={40}>
        <Film
          src="/videos/refvault-film.mp4"
          poster={`${IMG}/film-poster.webp`}
          label="RefVault in 22 seconds"
          description="RefVault product film: references saved everywhere and found nowhere, then saving a page from the browser, sorting it by project with its palette and source, and an AI tool designing from those references."
        />
      </Reveal>
    </section>
  );
}

function Overview() {
  return (
    <Section id="overview" label="Overview">
      <div className={styles.head}>
        <Reveal as="p" className={styles.label}>
          01<span className={styles.dash}>·</span>Overview
        </Reveal>
        <Reveal as="h2" delay={0.06} className={styles.h1}>
          I was saving references faster than I could find them again.
        </Reveal>
        <Reveal as="p" delay={0.12} className={styles.lead}>
          RefVault keeps screenshots, links and images in one library on your computer, groups them by project, and
          lets AI tools like Claude read them when you start a design.
        </Reveal>
      </div>
      <Stagger className={styles.facts}>
        {FACTS.map(([k, v]) => (
          <div key={k} className={styles.fact}>
            <p className={styles.label}>{k}</p>
            <p className={styles.body}>{v}</p>
          </div>
        ))}
      </Stagger>
      <Reveal className={styles.note}>
        <Spot name="sparkle" />
        <p className={styles.body}>
          This was a self-initiated project. I started from my own workflow and a review of existing tools, not
          interviews, and went through several rounds of design.
        </p>
      </Reveal>
    </Section>
  );
}

function Journey() {
  const reduce = useReducedMotion();
  return (
    <Section id="journey" tight label="The journey">
      <div className={styles.head}>
        <Reveal as="p" className={styles.label}>
          02<span className={styles.dash}>·</span>The journey
        </Reveal>
        <Reveal as="h2" delay={0.06} className={styles.h1}>
          How the project went
        </Reveal>
        <Reveal as="p" delay={0.12} className={styles.lead}>
          From a messy screenshots folder to a working desktop app and extension. The character is the one from
          RefVault’s empty states. I used it here so the case study looks like the product.
        </Reveal>
      </div>
      <div className={styles.timeline}>
        <motion.div
          className={styles.timelineLine}
          aria-hidden="true"
          initial={{ scaleX: reduce ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <Stagger className={styles.steps} gap={0.12} as="ol">
          {JOURNEY.map(([ill, title, cap], i) => (
            <li key={title} className={styles.step}>
              <Ill name={ill} className={styles.stepIll} />
              <span className={styles.stepDot} aria-hidden="true" />
              <p className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</p>
              <h3 className={styles.h3}>{title}</h3>
              <p className={styles.caption}>{cap}</p>
            </li>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}

function Problem({ onZoom }) {
  return (
    <Section id="problem" tight label="Problem">
      <Head
        num="03"
        label="Problem"
        ill="messy"
        title="My references were spread across five apps and a folder."
        lead="My own workflow was the starting point. A good screen would end up as a Dribbble like, a Pinterest pin, a browser bookmark or one of hundreds of files in a screenshots folder. When a project started, I couldn’t find it, didn’t know where it came from, and my AI tools couldn’t see any of it."
      />
      <Reveal>
        <Shot
          src={`${IMG}/collage.webp`}
          alt="Saved references scattered across Dribbble likes, a Pinterest board, Mobbin, Behance, browser bookmarks and a screenshots folder"
          w={2400}
          h={1267}
          onZoom={onZoom}
          className={styles.bare}
        />
        <p className={styles.credit}>Shots shown belong to their designers and are used here only to illustrate the problem.</p>
      </Reveal>
      <Stagger className={styles.grid3}>
        {PAINS.map(([t, b], i) => (
          <div key={t} className={styles.card}>
            <p className={styles.num}>{String(i + 1).padStart(2, '0')}</p>
            <h3 className={styles.h2s}>{t}</h3>
            <p className={styles.body}>{b}</p>
          </div>
        ))}
      </Stagger>
    </Section>
  );
}
Problem.propTypes = { onZoom: PropTypes.func.isRequired };

function Research() {
  return (
    <Section id="research" tight label="Research">
      <Head
        num="04"
        label="Research"
        ill="research"
        title="Existing tools store references well. None of them connect to my AI."
        lead="I didn’t run surveys. I compared the tools designers already use for references, then wrote down the jobs I needed done."
      />
      <Reveal className={styles.audit} y={20}>
        <div className={`${styles.auditRow} ${styles.auditHead}`} role="row">
          <span>Tool</span>
          <span>Where it lives</span>
          <span>Best at</span>
          <span>Missing for my workflow</span>
        </div>
        <Stagger gap={0.06}>
          {AUDIT.map((r) => (
            <div key={r[0]} className={styles.auditRow}>
              <span className={styles.auditTool}>{r[0]}</span>
              <span>{r[1]}</span>
              <span>{r[2]}</span>
              <span>{r[3]}</span>
            </div>
          ))}
        </Stagger>
        <div className={`${styles.auditRow} ${styles.auditUs}`}>
          <span className={styles.auditTool}>RefVault</span>
          <span>My computer, local-first</span>
          <span>Saving, sorting and AI handoff</span>
          <span>Local storage with AI access</span>
        </div>
        <p className={styles.caption}>My own audit of each product’s core workflow, not a feature-by-feature comparison.</p>
      </Reveal>
      <SubHead title="Jobs to be done" body="Every screen had to support at least one of these." />
      <Stagger className={styles.grid3}>
        {JOBS.map(([spot, text]) => (
          <div key={spot} className={`${styles.card} ${styles.jobCard}`}>
            <Spot name={spot} />
            <p className={styles.leadSm}>{text}</p>
          </div>
        ))}
      </Stagger>
    </Section>
  );
}

function IA() {
  const [after, setAfter] = useState(true);
  const { triggerSound } = useStudio();
  return (
    <Section id="information-architecture" tight label="Information architecture">
      <Head
        num="05"
        label="Information architecture"
        ill="map"
        title="I cut five ways of grouping down to four sections."
        lead="The first version was organised around features. A user had to understand workspaces, categories, collections, tags and an inbox, and five tools had no home at all. I rebuilt it around what the designer is doing."
      />

      <div className={styles.toggleWrap}>
        <div className={styles.segmented} role="radiogroup" aria-label="Show information architecture">
          {['Before', 'After'].map((k) => {
            const on = (k === 'After') === after;
            return (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={on}
                className={`${styles.segBtn} ${on ? styles.segOn : ''}`}
                onClick={() => {
                  setAfter(k === 'After');
                  triggerSound('tick');
                }}
              >
                {on && <motion.span layoutId="iaSeg" className={styles.segPill} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span className={styles.segLabel}>{k}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.beforeAfter}>
        <motion.div className={`${styles.panel} ${styles.panelLight}`} animate={{ opacity: after ? 0.55 : 1, scale: after ? 0.98 : 1 }} transition={{ duration: 0.5, ease: EASE }}>
          <p className={styles.label}>Before</p>
          <h3 className={styles.h2s}>Before: organised by feature</h3>
          <div className={styles.chips}>
            {BEFORE_CHIPS.map(([c, r]) => (
              <motion.span key={c} className={styles.chip} style={{ rotate: r }} whileHover={{ rotate: -r, scale: 1.06 }} transition={{ type: 'spring', stiffness: 300, damping: 12 }}>
                {c}
              </motion.span>
            ))}
          </div>
          <p className={styles.label}>Tools with no home</p>
          <div className={styles.chips}>
            {NO_HOME.map(([c, r]) => (
              <motion.span key={c} className={`${styles.chip} ${styles.chipDashed}`} style={{ rotate: r }} whileHover={{ rotate: -r, y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 12 }}>
                {c}
              </motion.span>
            ))}
          </div>
        </motion.div>
        <motion.div className={`${styles.panel} ${styles.panelDark}`} animate={{ opacity: after ? 1 : 0.55, scale: after ? 1 : 0.98 }} transition={{ duration: 0.5, ease: EASE }}>
          <p className={styles.label}>After</p>
          <h3 className={styles.h2s}>After: organised by task</h3>
          <ol className={styles.afterList}>
            {AFTER.map(([t, q], i) => (
              <li key={t} className={styles.afterItem}>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.afterName}>{t}</span>
                <span className={styles.afterQ}>{q}</span>
              </li>
            ))}
          </ol>
          <p className={styles.caption}>
            Tools now live inside a project: Spec, Build, Gap check and Moodboard, with every result kept in Outputs.
          </p>
        </motion.div>
      </div>

      <SubHead
        title="Sitemap"
        body="Every page in the shipped app, two levels deep. Global actions sit in the top bar so they are reachable from anywhere."
      />
      <Reveal className={styles.sitemapWrap} y={20}>
        <div className={styles.sitemap}>
          <div className={styles.smRoot}>RefVault</div>
          <div className={styles.smGlobal}>
            <p className={styles.label}>Top bar · on every page</p>
            <div className={styles.smGlobalRow}>
              <div className={styles.smGroup}>
                {GLOBAL.map((g) => (
                  <span key={g} className={styles.smPill}>{g}</span>
                ))}
              </div>
              <div className={styles.smGroup}>
                {GLOBAL_RIGHT.map((g) => (
                  <span key={g} className={styles.smPill}>{g}</span>
                ))}
              </div>
            </div>
          </div>
          <Stagger className={styles.smCols} gap={0.07}>
            {SITEMAP.map(([h, kids]) => (
              <div key={h} className={styles.smCol}>
                <div className={styles.smHead}>{h}</div>
                <ul className={styles.smKids}>
                  {kids.map((k) => (
                    <li key={k} className={styles.smKid}>{k}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Stagger>
        </div>
        <p className={styles.hint}>Hover a section to trace its branch.</p>
      </Reveal>

      <SubHead
        title="Object model"
        body="There are only two things a user manages: references and projects. Everything else is a way in or a way out."
      />
      <Stagger className={styles.model} gap={0.1}>
        {MODEL.map(([lab, title, items, core], i) => (
          <div key={title} className={styles.modelCell}>
            <div className={`${styles.modelBox} ${core ? styles.modelCore : ''}`}>
              <p className={styles.label}>{lab}</p>
              <h3 className={styles.h3}>{title}</h3>
              <ul>
                {items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
            {i < MODEL.length - 1 && (
              <span className={styles.modelArrow} aria-hidden="true">
                <ArrowRight size={22} />
              </span>
            )}
          </div>
        ))}
      </Stagger>
    </Section>
  );
}

function FlowNode({ kind, label, no }) {
  if (kind === 'dec') {
    return (
      <div className={styles.decision}>
        <p className={styles.decLabel}>{label}</p>
        <span className={styles.diamond} aria-hidden="true">
          <span>?</span>
        </span>
        <span className={styles.yes} aria-hidden="true">Yes</span>
        <span className={styles.noLine} aria-hidden="true" />
        <span className={styles.noTag} aria-hidden="true">No</span>
        <div className={styles.noBox}>
          <span className={styles.srOnly}>If not: </span>
          {no}
        </div>
      </div>
    );
  }
  return <div className={`${styles.node} ${styles[`node_${kind}`]}`}>{label}</div>;
}
FlowNode.propTypes = { kind: PropTypes.string.isRequired, label: PropTypes.string.isRequired, no: PropTypes.string };

function Flows() {
  const reduce = useReducedMotion();
  return (
    <Section id="user-flows" tight label="User flows">
      <Head
        num="06"
        label="User flows"
        ill="project"
        title="The three flows I designed around"
        lead="Saving, sorting and connecting an AI. I mapped each one with its failure path first, because that is where the first version broke."
      />
      {FLOWS.map((f) => (
        <div key={f.title} className={styles.flowBlock}>
          <Reveal className={styles.flowTitle}>
            <Spot name={f.spot} />
            <h3 className={styles.h2}>{f.title}</h3>
          </Reveal>
          <motion.ol
            className={styles.flow}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14 } } }}
          >
            {f.steps.map(([kind, label, no], i) => (
              <motion.li
                key={label}
                className={styles.flowItem}
                variants={{
                  hidden: reduce ? { opacity: 0 } : { opacity: 0, x: -16 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } },
                }}
              >
                <FlowNode kind={kind} label={label} no={no} />
                {i < f.steps.length - 1 && <span className={styles.flowArrow} aria-hidden="true" />}
              </motion.li>
            ))}
          </motion.ol>
        </div>
      ))}
    </Section>
  );
}

function Screens({ onZoom }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rot = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 14, 0]);
  const sc = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.92, 1]);
  return (
    <Section id="key-screens" tight label="Key screens">
      <Head
        num="07"
        label="Key screens"
        ill="sketch"
        title="Main screens"
        lead="Home shows what needs attention today. Library holds everything saved. A project keeps its references, brief and AI outputs together."
      />
      <div ref={ref} className={styles.perspective}>
        <motion.div style={{ rotateX: rot, scale: sc }} className={styles.tilted}>
          <Shot src={`${IMG}/home.webp`} alt="RefVault Home screen: greeting, capture bar, To sort count, recent projects and setup checklist" w={2000} h={1372} onZoom={onZoom} />
        </motion.div>
      </div>
      <Reveal className={styles.screenCaption}>
        <h3 className={styles.h3}>Home</h3>
        <p className={styles.body}>
          A time-of-day greeting, one capture bar, the To sort count and the projects you were last in. A setup checklist
          disappears once you are done.
        </p>
      </Reveal>
      <div className={styles.grid2}>
        <Reveal>
          <Shot src={`${IMG}/project.webp`} alt="Project screen: references, palette and brief with Spec, Build and Gap check" w={1416} h={1129} onZoom={onZoom} className={styles.bare} />
        </Reveal>
        <Reveal delay={0.1}>
          <Shot src={`${IMG}/discover.webp`} alt="Discover screen: a curated list of free Figma resources" w={1416} h={1129} onZoom={onZoom} className={styles.bare} />
        </Reveal>
      </div>
    </Section>
  );
}
Screens.propTypes = { onZoom: PropTypes.func.isRequired };

function Extension({ onZoom }) {
  return (
    <Section id="browser-extension" theme="dark" label="Browser extension">
      <Head
        num="08"
        label="Browser extension"
        ill="extension"
        illSize="lg"
        title="Saving from the browser"
        lead="References are found on Dribbble, Behance, Pinterest and everywhere else, so saving had to happen there too. I designed and built RefVault Capture, a Chromium extension that sends the current page or image to the library."
      />
      <Stagger className={styles.facts}>
        {EXT_FACTS.map(([k, v]) => (
          <div key={k} className={styles.fact}>
            <p className={styles.label}>{k}</p>
            <p className={styles.h3}>{v}</p>
          </div>
        ))}
      </Stagger>
      <Reveal y={40}>
        <Shot
          src={`${IMG}/browser.webp`}
          alt="The RefVault Capture popup open over a Dribbble shot in the browser"
          w={2000}
          h={1159}
          onZoom={onZoom}
          className={styles.bare}
        />
      </Reveal>
      <Stagger className={styles.grid3}>
        {EXT_STEPS.map(([spot, t, b], i) => (
          <div key={t} className={styles.card}>
            <Spot name={spot} />
            <p className={styles.num}>{String(i + 1).padStart(2, '0')}</p>
            <h3 className={styles.h3}>{t}</h3>
            <p className={styles.body}>{b}</p>
          </div>
        ))}
      </Stagger>
      <SubHead
        title="States"
        body="Including what happens when the desktop app isn’t running. The popup says so instead of failing silently."
      />
      <Reveal>
        <Shot src={`${IMG}/states.webp`} alt="Extension popup states: Ready, Saved and App not running" w={2000} h={963} onZoom={onZoom} className={styles.bare} />
      </Reveal>
    </Section>
  );
}
Extension.propTypes = { onZoom: PropTypes.func.isRequired };

function Dialogs({ onZoom }) {
  return (
    <Section id="dialogs" label="Dialogs">
      <Head
        num="09"
        label="Dialogs"
        ill="library"
        title="Making the dialogs shorter"
        lead="The first versions of Connect AI and Add reference were mostly instructions. I rewrote them so each step asks for one choice: pick an option, copy a command, done."
      />
      <div className={`${styles.grid2} ${styles.alignStart}`}>
        <Reveal>
          <Shot src={`${IMG}/connect.webp`} alt="Connect AI dialog: pick where your AI lives, copy one command" w={1416} h={1684} onZoom={onZoom} className={styles.bare} />
        </Reveal>
        <Reveal delay={0.1}>
          <Shot src={`${IMG}/addref.webp`} alt="Add reference dialog: drop, upload or paste a link" w={1416} h={1622} onZoom={onZoom} className={styles.bare} />
        </Reveal>
      </div>
      <Stagger className={styles.grid3}>
        {PRINCIPLES.map(([t, b], i) => (
          <div key={t} className={styles.card}>
            <p className={styles.num}>{String(i + 1).padStart(2, '0')}</p>
            <h3 className={styles.h3}>{t}</h3>
            <p className={styles.body}>{b}</p>
          </div>
        ))}
      </Stagger>
    </Section>
  );
}
Dialogs.propTypes = { onZoom: PropTypes.func.isRequired };

function DesignSystem({ onZoom }) {
  return (
    <Section id="design-system" theme="dark" label="Design system">
      <Head
        num="10"
        label="Design system"
        ill="board"
        title="The design system"
        lead="One Figma library is behind every screen: colour variables for dark and light, two typefaces, a 4-point spacing scale, 73 icons, 16 illustrations and a short motion spec."
      />
      <Reveal>
        <Shot
          src={`${IMG}/bento.webp`}
          alt="Design system overview: logo, colour variables, Geist type, icons, illustrations and motion spec"
          w={2400}
          h={3460}
          onZoom={onZoom}
          className={styles.bare}
        />
      </Reveal>
    </Section>
  );
}
DesignSystem.propTypes = { onZoom: PropTypes.func.isRequired };

function Mobile({ onZoom }) {
  return (
    <Section id="mobile-and-themes" label="Mobile and themes">
      <Head
        num="11"
        label="Mobile and themes"
        ill="projects"
        title="Mobile and light theme"
        lead="Mobile keeps the same four sections in a bottom tab bar. Every screen uses the same variables in dark and light, so the light theme was a mode switch, not a second design."
      />
      <Reveal y={40}>
        <Shot src={`${IMG}/mobile.webp`} alt="Four mobile screens: Home, Library, Projects and Add reference" w={2400} h={1213} onZoom={onZoom} className={styles.bare} />
      </Reveal>
      <Reveal>
        <Shot src={`${IMG}/themes.webp`} alt="The same screen in dark and light theme" w={2000} h={684} onZoom={onZoom} className={styles.bare} />
      </Reveal>
    </Section>
  );
}
Mobile.propTypes = { onZoom: PropTypes.func.isRequired };

function Reflection() {
  const { triggerSound } = useStudio();
  return (
    <Section id="reflection" theme="dark" label="Reflection">
      <Head num="12" label="Reflection" ill="ship" title="What I learned and what’s next" />
      <div className={styles.columns}>
        {[
          ['Learned', LEARNED],
          ['Next', NEXT],
        ].map(([lab, rows]) => (
          <div key={lab}>
            <p className={styles.label}>{lab}</p>
            <Stagger>
              {rows.map(([t, b]) => (
                <div key={t} className={styles.row}>
                  <h3 className={styles.h3}>{t}</h3>
                  <p className={styles.body}>{b}</p>
                </div>
              ))}
            </Stagger>
          </div>
        ))}
      </div>
      <Reveal className={styles.closing} y={40}>
        <Ill name="wave" className={styles.wave} label="Two RefVault characters waving bye" />
        <h2 className={styles.h1}>Thanks for watching</h2>
        <p className={styles.label}>RefVault  ·  Designed and built by Prathamesh  ·  2026</p>
        <div className={styles.closingLinks}>
          <Link to="/projects/session" className={styles.btnPrimary} onClick={() => triggerSound('pop')} data-cursor-hover="true">
            Next: Session <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/projects" className={styles.btnGhost} onClick={() => triggerSound('tick')} data-cursor-hover="true">
            All work
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={item.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.img
            src={item.src}
            alt={item.alt}
            initial={{ scale: 0.94, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          />
          <button type="button" className={styles.lightboxClose} onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
Lightbox.propTypes = { item: PropTypes.object, onClose: PropTypes.func.isRequired };

/* ------------------------------------------------------------------ */

export default function RefVault() {
  const [zoom, setZoom] = useState(null);
  const { triggerSound } = useStudio();

  const onZoom = (item) => {
    triggerSound('pop');
    setZoom(item);
  };

  return (
    <div className={styles.page}>
      <SEO
        title="RefVault | Design Reference Library Case Study"
        description="Case study: RefVault, a desktop app and browser extension for saving design references, organising them by project and sharing them with your own AI. Research, information architecture, user flows, UI, design system and build."
        image="/images/refvault/thumbnail.webp"
        type="article"
      />
      <Helmet>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"
        />
      </Helmet>

      <Hero onZoom={onZoom} />
      <ProductFilm />
      <Overview />
      <Journey />
      <Problem onZoom={onZoom} />
      <Research />
      <IA />
      <Flows />
      <Screens onZoom={onZoom} />
      <Extension onZoom={onZoom} />
      <Dialogs onZoom={onZoom} />
      <DesignSystem onZoom={onZoom} />
      <Mobile onZoom={onZoom} />
      <Reflection />

      <Footer />
      <Lightbox item={zoom} onClose={() => setZoom(null)} />
    </div>
  );
}
