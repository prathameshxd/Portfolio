import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { ref, onValue, push } from 'firebase/database';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { db } from '../utils/firebase';
import { sanitizeInput } from '../utils/sanitizeInput';
import { getBadWordsFilter } from '../utils/badWords';
import styles from './NoteWall.module.css';

/*
 * The guestbook. You write straight onto a slip of paper, pin it, and it
 * joins everyone else's slips on the wall. Same live Firebase `notes` list
 * as the original wall, so every note ever left is still here.
 */

const OWNER = 'Prathamesh Patil';
const COLORS = ['Yellow', 'Pink', 'Blue', 'Green'];
const MAX_TEXT = 200;
const MAX_NAME = 40;
const ROTATE_MS = 6000;

function formatDate(ts) {
  if (!ts) return '';
  return new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function usePerPage() {
  const [perPage, setPerPage] = useState(8);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setPerPage(mq.matches ? 4 : 8);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return perPage;
}

function Slip({ note, index }) {
  const isOwner = note.author === OWNER;
  const color = COLORS.includes(note.color) ? note.color : 'Yellow';
  const rotation = Number.isFinite(note.rotation) ? note.rotation : 0;
  return (
    <motion.li
      className={`${styles.slip} ${styles[`paper${color}`]} ${isOwner ? styles.slipOwner : ''}`}
      style={{ rotate: rotation }}
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: 0, y: -4, transition: { duration: 0.25 } }}
    >
      <span className={styles.tape} aria-hidden="true" />
      {isOwner && <span className={styles.ownerStamp}>from me</span>}
      <p className={styles.slipText}>{note.text}</p>
      <footer className={styles.slipFoot}>
        <span className={styles.slipAuthor}>- {note.author || 'Anonymous'}</span>
        <time className={styles.slipDate} dateTime={note.timestamp ? new Date(note.timestamp).toISOString() : undefined}>
          {formatDate(note.timestamp)}
        </time>
      </footer>
    </motion.li>
  );
}

export default function NoteWall() {
  const [notes, setNotes] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [text, setText] = useState('');
  const [name, setName] = useState('');
  const [color, setColor] = useState('Yellow');
  const [status, setStatus] = useState('idle'); // idle | sending | pinned
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef(null);
  const wallRef = useRef(null);
  const inView = useInView(wallRef, { amount: 0.25 });
  const sectionInView = useInView(sectionRef, { amount: 0.2 });

  // The floating "Leave a note" shortcut steps aside while you are already here.
  useEffect(() => {
    document.body.classList.toggle('note-wall-visible', sectionInView);
    return () => document.body.classList.remove('note-wall-visible');
  }, [sectionInView]);
  const reduceMotion = useReducedMotion();
  const perPage = usePerPage();

  useEffect(() => {
    const unsubscribe = onValue(
      ref(db, 'notes'),
      (snapshot) => {
        const data = snapshot.val() || {};
        const list = Object.keys(data)
          .map((id) => ({ id, ...data[id] }))
          .filter((n) => typeof n.text === 'string' && n.text.trim());
        list.sort((a, b) => {
          const ao = a.author === OWNER;
          const bo = b.author === OWNER;
          if (ao !== bo) return ao ? -1 : 1;
          return (b.timestamp || 0) - (a.timestamp || 0);
        });
        setNotes(list);
        setLoaded(true);
      },
      (err) => {
        console.error('Firebase read error:', err);
        setLoaded(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const pageCount = Math.max(1, Math.ceil(notes.length / perPage));
  const current = Math.min(page, pageCount - 1);
  const visible = useMemo(
    () => notes.slice(current * perPage, current * perPage + perPage),
    [notes, current, perPage]
  );

  // Turn the pages slowly while the wall is on screen and nobody is reading.
  useEffect(() => {
    if (reduceMotion || paused || !inView || pageCount < 2) return undefined;
    const id = setInterval(() => setPage((p) => (p + 1) % pageCount), ROTATE_MS);
    return () => clearInterval(id);
  }, [reduceMotion, paused, inView, pageCount]);

  const go = (dir) => setPage((p) => (Math.min(p, pageCount - 1) + dir + pageCount) % pageCount);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const filter = await getBadWordsFilter();
      if (filter.check(text) || (name && filter.check(name))) {
        setError('Please keep it kind; that wording can’t go on the wall.');
        return;
      }
    } catch {
      // If the filter fails to load, carry on rather than block the note.
    }

    const cleanText = sanitizeInput(text, MAX_TEXT);
    const cleanName = sanitizeInput(name, MAX_NAME);
    if (!cleanText) {
      setError('Write something on the note first.');
      return;
    }

    const last = Number(localStorage.getItem('lastNotePostTime'));
    if (last && Date.now() - last < 60000) {
      setError('One note a minute, please. Try again shortly.');
      return;
    }

    setStatus('sending');
    const note = {
      text: cleanText,
      color,
      author: cleanName || 'Anonymous',
      rotation: Math.floor(Math.random() * 10) - 5,
      timestamp: Date.now(),
    };

    try {
      await Promise.race([
        push(ref(db, 'notes'), note),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 8000)),
      ]);
      localStorage.setItem('lastNotePostTime', String(Date.now()));
      setText('');
      setName('');
      setPage(0);
      setStatus('pinned');
      setTimeout(() => setStatus('idle'), 2600);
    } catch (err) {
      console.error('Firebase error:', err);
      setError('Couldn’t pin it just now. Please try again.');
      setStatus('idle');
    }
  };

  const remaining = MAX_TEXT - text.length;

  return (
    <section ref={sectionRef} id="signature-wall" className={styles.section} aria-labelledby="note-wall-heading">
      <div className={styles.inner}>
        <header className={styles.head}>
          <span className={styles.eyebrow}>Guestbook</span>
          <h2 id="note-wall-heading" className={styles.heading}>
            Leave a <em>note</em> for me.
          </h2>
          <p className={styles.lead}>
            Feedback, a hello. Write it on the slip and it goes up on the wall for the next
            visitor to read.
          </p>
        </header>

        <div className={styles.layout}>
          {/* ---------- the slip you are writing ---------- */}
          <form className={styles.composer} onSubmit={handleSubmit} noValidate>
            <div className={`${styles.draft} ${styles[`paper${color}`]}`}>
              <span className={styles.tape} aria-hidden="true" />
              <label htmlFor="note-text" className={styles.srOnly}>
                Your note
              </label>
              <textarea
                id="note-text"
                className={styles.draftText}
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, MAX_TEXT))}
                placeholder="Write your note here…"
                rows={5}
                maxLength={MAX_TEXT}
                required
              />
              <div className={styles.draftFoot}>
                <span className={styles.dash} aria-hidden="true">
                  -
                </span>
                <label htmlFor="note-name" className={styles.srOnly}>
                  Your name (optional)
                </label>
                <input
                  id="note-name"
                  className={styles.draftName}
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, MAX_NAME))}
                  placeholder="your name (optional)"
                  maxLength={MAX_NAME}
                  autoComplete="name"
                />
                <span className={`${styles.count} ${remaining < 20 ? styles.countLow : ''}`} aria-live="polite">
                  {remaining}
                </span>
              </div>
            </div>

            <div className={styles.controls}>
              <fieldset className={styles.papers}>
                <legend className={styles.papersLabel}>Paper</legend>
                {COLORS.map((c) => (
                  <label key={c} className={styles.paperOption}>
                    <input
                      type="radio"
                      name="paper"
                      value={c}
                      checked={color === c}
                      onChange={() => setColor(c)}
                      className={styles.srOnly}
                    />
                    <span className={`${styles.swatch} ${styles[`paper${c}`]}`} title={c} />
                    <span className={styles.srOnly}>{c}</span>
                  </label>
                ))}
              </fieldset>

              <button type="submit" className={styles.pin} disabled={status === 'sending'} data-cursor-hover="true">
                {status === 'sending' ? 'Pinning…' : status === 'pinned' ? 'Pinned. Thank you!' : 'Pin it to the wall'}
              </button>
            </div>

            <p className={styles.error} role="alert">
              {error}
            </p>
          </form>

          {/* ---------- the wall ---------- */}
          <div
            ref={wallRef}
            className={styles.wall}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className={styles.wallBar}>
              <span className={styles.wallCount}>
                {loaded ? `${notes.length} ${notes.length === 1 ? 'note' : 'notes'} so far` : 'Loading notes…'}
              </span>
              {pageCount > 1 && (
                <div className={styles.pager}>
                  <button type="button" onClick={() => go(-1)} aria-label="Previous notes" data-cursor-hover="true">
                    <ArrowLeft size={15} />
                  </button>
                  <span className={styles.pageNum} aria-live="polite">
                    {String(current + 1).padStart(2, '0')} / {String(pageCount).padStart(2, '0')}
                  </span>
                  <button type="button" onClick={() => go(1)} aria-label="Next notes" data-cursor-hover="true">
                    <ArrowRight size={15} />
                  </button>
                </div>
              )}
            </div>

            {loaded && notes.length === 0 ? (
              <p className={styles.empty}>The wall is empty. Be the first to leave a note.</p>
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.ol
                  key={`${current}-${perPage}`}
                  className={styles.slips}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                >
                  {visible.map((note, i) => (
                    <Slip key={note.id} note={note} index={i} />
                  ))}
                </motion.ol>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
