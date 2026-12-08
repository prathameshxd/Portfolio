import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import SEO from '../components/SEO';
import { useStudio } from '../context/StudioContext';
import styles from './Contact.module.css';

const EMAIL = 'prathmeshpatila5@gmail.com';
const TOPICS = ['Work', 'Freelance project', 'Just saying hi'];

const LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prathamesh-patil-5652a1358/' },
  { label: 'Behance', href: 'https://www.behance.net/prathmeshpatila5' },
  { label: 'Resume', href: '/Prathamesh_UXDesign.pdf' },
];

const ease = [0.22, 1, 0.36, 1];

export default function Contact() {
  const { triggerSound } = useStudio();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [topic, setTopic] = useState(TOPICS[0]);
  const [copied, setCopied] = useState(false);
  const [sentTo, setSentTo] = useState({ name: '', email: '' });
  const [messageLength, setMessageLength] = useState(0);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      triggerSound('pop');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return;
    delete data.topicChoice;

    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          topic,
          subject: `Portfolio: ${topic} (${data.name})`,
          access_key: 'be92650d-8d94-48e0-854f-8eefac5fad32',
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      setSentTo({ name: data.name, email: data.email });
      setStatus('sent');
      triggerSound('pop');
      form.reset();
      setMessageLength(0);
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className={styles.page}>
      <SEO
        title="Contact"
        description="Get in touch with Prathamesh Patil for product design and UI/UX roles, internships and collaborations."
      />

      <div className={styles.sky} aria-hidden="true">
        <div className={styles.skyImage} />
      </div>

      <div className={styles.layout}>
        {/* ---------- Intro ---------- */}
        <motion.aside
          className={styles.intro}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          <span className={styles.eyebrow}>Contact</span>
          <h1 className={styles.title}>
            Let&apos;s build something <em>calm</em> together.
          </h1>
          <p className={styles.lead}>
            Hiring for a design role, planning a product, or just want to talk about an idea? Tell me
            as much as you like. I read every message.
          </p>

          <div className={styles.emailRow}>
            <a href={`mailto:${EMAIL}`} className={styles.email} data-cursor-hover="true">
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className={styles.copyBtn}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
              data-cursor-hover="true"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <ul className={styles.links}>
            {LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" data-cursor-hover="true">
                  {l.label} <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ul>

          <p className={styles.where}>Kalyan, India · IST (UTC+5:30)</p>
        </motion.aside>

        {/* ---------- Letter ---------- */}
        <motion.div
          className={styles.letterStack}
          initial={{ opacity: 0, y: 28, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
        >
          <div className={styles.letter}>
            <AnimatePresence mode="wait" initial={false}>
              {status === 'sent' ? (
                <motion.div
                  key="sent"
                  className={styles.sent}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                  role="status"
                >
                  <span className={styles.sentIcon}>
                    <Check size={22} strokeWidth={2.5} />
                  </span>
                  <h2 className={styles.sentTitle}>Message sent.</h2>
                  <p className={styles.sentText}>
                    Thanks{sentTo.name ? `, ${sentTo.name.split(' ')[0]}` : ''}. I&apos;ll reply to{' '}
                    <strong>{sentTo.email}</strong> soon.
                  </p>
                  <button
                    type="button"
                    className={styles.ghostBtn}
                    onClick={() => setStatus('idle')}
                    data-cursor-hover="true"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className={styles.form}
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={styles.letterHead}>
                    <span>New message</span>
                    <span>To: Prathamesh</span>
                  </div>

                  <div className={styles.row2}>
                    <label className={styles.field}>
                      <span className={styles.label}>Your name</span>
                      <input name="name" type="text" required autoComplete="name" placeholder="Jane Doe" />
                    </label>
                    <label className={styles.field}>
                      <span className={styles.label}>Email</span>
                      <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="jane@company.com"
                      />
                    </label>
                  </div>

                  <label className={styles.field}>
                    <span className={styles.label}>
                      Company or school <em>optional</em>
                    </span>
                    <input name="company" type="text" autoComplete="organization" placeholder="Where you work or study" />
                  </label>

                  <fieldset className={styles.topics}>
                    <legend className={styles.label}>What&apos;s this about?</legend>
                    <div className={styles.chips}>
                      {TOPICS.map((t) => (
                        <label key={t} className={`${styles.chip} ${topic === t ? styles.chipOn : ''}`}>
                          <input
                            type="radio"
                            name="topicChoice"
                            value={t}
                            checked={topic === t}
                            onChange={() => {
                              setTopic(t);
                              triggerSound('tick');
                            }}
                          />
                          {t}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <label className={styles.field}>
                    <span className={styles.label}>
                      Message
                      <span className={styles.count}>{messageLength} characters</span>
                    </span>
                    <textarea
                      name="message"
                      required
                      rows={7}
                      placeholder="Tell me about the role, the project, or the timeline, whatever helps."
                      onChange={(e) => setMessageLength(e.target.value.length)}
                    />
                  </label>

                  {/* spam trap: real people never see or fill this */}
                  <input type="checkbox" name="botcheck" className={styles.trap} tabIndex={-1} aria-hidden="true" />

                  <div className={styles.submitRow}>
                    {status === 'error' ? (
                      <p className={styles.error} role="alert">
                        That didn&apos;t send. Try again, or email me directly.
                      </p>
                    ) : (
                      <p className={styles.hint}>Your details are only used to reply to you.</p>
                    )}
                    <button
                      type="submit"
                      className={styles.submit}
                      disabled={status === 'sending'}
                      data-cursor-hover="true"
                    >
                      {status === 'sending' ? 'Sending…' : 'Send message'}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
