import { Fragment, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Phone from '../components/nivo/Phone';
import ByHand from '../components/nivo/ByHand';
import Film from '../components/refvault/Film';
import styles from './Nivo.module.css';

/* Nivo case study. The phones are the real demo (public/nivo-demo), built from the nivo-app project with `npm run embed`.
   The visitor feels the problem first, then sees each decision working. Words are kept to what the demo cannot show. */

function Out({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={styles.out} data-cursor-hover="true">
      {children}
      <ArrowUpRight size="0.8em" aria-hidden="true" />
      <span className={styles.sr}> (opens in a new tab)</span>
    </a>
  );
}
Out.propTypes = { href: PropTypes.string.isRequired, children: PropTypes.node };

/* ------------------------------------------------------------------ */

const WHAT = 'Nivo is a voice-first assistant for everyday buying. It checks the apps you already use, counts every fee, and gets the lowest price ready for you to pay. I designed it and built it with Claude, and I’m testing it now on sample prices.';
const Facts = () => (
  <dl>
    <div><dt>Role</dt><dd>Design and build</dd></div>
    <div><dt>Team</dt><dd>Solo, with Claude</dd></div>
    <div><dt>Platform</dt><dd>Mobile web app</dd></div>
    <div><dt>Status</dt><dd>In testing, on sample data</dd></div>
  </dl>
);

/** The N opens like two doors, and the phone comes up between them. */
function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const open = useTransform(scrollYProgress, [0.04, 0.72], [0, 1], { clamp: true });
  const p = useTransform(open, (v) => (reduce ? Number(v > 0.3) : v)); // reduced motion: a cut, not a slide
  return (
    <header ref={ref} className={styles.hero}>
      <motion.div className={styles.stage} style={{ '--p': p }}>
        <Link to="/projects" className={styles.back} data-cursor-hover="true">
          <ArrowLeft size={18} aria-hidden="true" /> Work
        </Link>
        <div className={styles.doors}>
          <div className={styles.left}>
            <p>{WHAT}</p>
          </div>
          <div className={styles.right}>
            <Facts />
          </div>
        </div>
        <div className={styles.name}>
          <h1>Nivo</h1>
          <p>Say what you need.<br />Get the lowest price.</p>
        </div>
        <div className={styles.about}>
          <p>{WHAT}</p>
          <Facts />
        </div>
        <div className={styles.heroPhone}>
          <Phone play="food" label="ordering two chicken biryani" />
        </div>
      </motion.div>
    </header>
  );
}

function Word({ at, of, progress, children }) {
  const opacity = useTransform(progress, [at / of, (at + 1.5) / of], [0.14, 1], { clamp: true });
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}
Word.propTypes = { at: PropTypes.number, of: PropTypes.number, progress: PropTypes.object, children: PropTypes.node };

/** Words arrive as you scroll, the way they do in Nivo as you speak. */
function Spoken({ children }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.55'] });
  const words = children.split(' ');
  return (
    <p ref={ref} className={styles.spoken}>
      {reduce ? children : (
        <>
          <span className={styles.sr}>{children}</span>
          <span aria-hidden="true">
            {words.map((w, i) => <Fragment key={i}><Word at={i} of={words.length + 1} progress={scrollYProgress}>{w}</Word>{' '}</Fragment>)}
          </span>
        </>
      )}
    </p>
  );
}
Spoken.propTypes = { children: PropTypes.string.isRequired };

const MOMENTS = [
  ['hear', styles.amber, 'It listens, then says it back.', 'Your words appear as you speak, and Nivo marks the part it will act on. You catch a mistake before it costs you.', 'Nivo listens and repeats the request'],
  ['prices', styles.sky, 'It finds the lowest price.', 'Nivo checks every app and comes back with one final price, fees included. The others stay a tap away, and none can pay to move up.', 'Nivo asks three grocery apps and shows every price'],
  ['seats', styles.violet, 'When things change, it tells you.', 'Good seats go while you decide. Nivo names the one that went, then offers the next pair or lets you choose.', 'Two cinema seats are taken, so new ones are picked'],
  ['ride', styles.mint, 'When it can’t see, it asks.', 'Nivo can open Rapido with your trip, but not see what happens there. So it asks “Did you book it?” and never pretends to know.', 'Nivo opens a ride app, then asks if you booked it'],
  ['pay', styles.coral, 'It stops before the money.', 'You check the order and pay in your own UPI app. That last tap is never Nivo’s.', 'An order is handed over for payment'],
  ['today', styles.rose, 'Then it keeps an eye on it.', 'Once dinner is ordered, the offer goes away. Today shows only when it comes and where it is now.', 'Nivo tracks an order in Today'],
];

/** On a small screen the phone stands under the buttons, so a press brings it into view. */
const showPhone = (e) => {
  const phone = e.currentTarget.closest('section').querySelector('figure');
  if (phone.getBoundingClientRect().bottom < window.innerHeight + 60) return;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  phone.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
};

const TROUBLE = [
  ['sold', 'Sold out'],
  ['up', 'Price went up'],
  ['quiet', 'App isn’t answering'],
  ['nopay', 'Payment unclear'],
  ['late', 'Running late'],
  ['missed', 'Didn’t hear you'],
];

function Trouble() {
  const [at, setAt] = useState('nopay');
  return (
    <section className={styles.trouble} aria-labelledby="trouble">
      <div>
        <h2 id="trouble">Pick a way for it to go wrong.</h2>
        <ul>
          {TROUBLE.map(([id, name]) => (
            <li key={id}>
              <button type="button" aria-pressed={id === at} onClick={(e) => { setAt(id); showPhone(e); }} data-cursor-hover="true">{name}</button>
            </li>
          ))}
        </ul>
        <p>Every problem says what happened, what didn’t, and what to do next. If money might have moved, it warns you not to pay twice.</p>
      </div>
      <Phone key={at} play={at} still label={TROUBLE.find((t) => t[0] === at)[1]} />
    </section>
  );
}

const TRY = [
  ['Two chicken biryani', 'Swiggy, Zomato'],
  ['1 litre milk', 'Instamart, Zepto, Blinkit'],
  ['Auto to Thane station', 'Uber, Ola, Rapido'],
  ['Two seats for Platform 4', 'District, BookMyShow'],
];

/** The turn in the story: the same milk, by asking. */
function SayIt() {
  const phone = useRef(null);
  const [at, setAt] = useState(null);
  return (
    <section className={styles.turn} aria-labelledby="turn">
      <div>
        <h2 id="turn">Now just say it.</h2>
        <ul>
          {TRY.map(([t, apps]) => (
            <li key={t}>
              <button type="button" aria-pressed={at === t} onClick={(e) => { setAt(t); phone.current?.say(t); showPhone(e); }} data-cursor-hover="true">
                <b>“{t}”</b>
                <span>{apps}</span>
              </button>
            </li>
          ))}
        </ul>
        <p>Tap one and Nivo does it live. This is a demo on sample prices with a scripted voice. It isn’t connected to or endorsed by the apps shown.</p>
      </div>
      <Phone ref={phone} play="home" still label="try it yourself" />
    </section>
  );
}

/* ------------------------------------------------------------------ */

const DRAWN = ['1-01-start', '0-01-home', '3-01-hear', '3-02-got', '3-03-food', '3-04-ready', '3-07-done', '4-01-seat', '4-02-taken', '4-04-film', '4-06-ride', '4-07-asked', '4-09-milk', '5-01-nopay', '1-09-mic', '6-01-you'];

function Made() {
  return (
    <section className={styles.made} aria-labelledby="made">
      <h2 id="made">How it was made</h2>

      <div className={styles.step}>
        <div className={styles.stepText}>
          <h3>First, I designed it.</h3>
          <p>I drew 63 screens before any code: the good path, then everything that can go wrong.</p>
        </div>
        <div className={styles.wall}>
          <div>
            {[0, 1].map((n) => DRAWN.map((f) => <img key={f + n} src={`/images/nivo/drawn/${f}.webp`} alt="" width="390" height="844" loading="lazy" />))}
          </div>
        </div>
      </div>

      <div className={styles.step}>
        <div className={styles.stepText}>
          <h3>Then I built it with Claude.</h3>
          <p>Every finished screen went back next to its drawing until the two matched. The phones on this page are that app, running.</p>
        </div>
      </div>

      <div className={styles.step}>
        <div className={styles.stepText}>
          <h3>Now I’m testing it, and waiting.</h3>
          <p>Everything works on sample data. Real orders need the apps to open their doors.</p>
        </div>
        <div className={styles.now}>
          <div>
            <h4>Working now</h4>
            <ul>
              <li>Food, groceries, films and rides</li>
              <li>Comparing, choosing and handing over</li>
              <li>Tracking what is on its way</li>
              <li>14 screens for when it goes wrong</li>
            </ul>
          </div>
          <div>
            <h4>Next</h4>
            <ul>
              <li>A reply from District</li>
              <li>Asking Swiggy for access</li>
              <li>Tests with real voices</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const LEARNED = [
  ['Trust is built in the bad moments.', 'Anyone can design “Ordered”. The work was in “Did you pay?”, when Nivo doesn’t know and has to say so.'],
  ['The apps’ rules are part of the design.', 'What Swiggy or Uber allows decided as much as what people need. I had to design for both.'],
  ['An assistant costs money every time it listens.', 'Each request needs a paid AI model. How Nivo would earn that back is a question I haven’t answered yet.'],
];

function Learned() {
  return (
    <section className={styles.learned} aria-labelledby="learned">
      <h2 id="learned">What I learned</h2>
      <ul>
        {LEARNED.map(([big, small]) => (
          <li key={big}>
            <h3>{big}</h3>
            <p>{small}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The last slide: the N closes again, and the thanks lights up a word at a time, as Nivo does when it hears you. */
function Closing() {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.45 });
  const reduce = useReducedMotion();
  // this page is the live demo, so its address leads back to the phone you can talk to
  const toDemo = (e) => {
    const demo = document.getElementById('turn')?.closest('section');
    if (!demo) return;
    e.preventDefault();
    demo.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };
  return (
    <section ref={ref} className={styles.closing} data-seen={seen || undefined} aria-labelledby="thanks">
      <div className={styles.closingTop}>
        <p><b>Nivo</b> Say what you need. Get the lowest price.</p>
        <p>Prathamesh Patil · 2026</p>
      </div>
      <div className={styles.closingMark} aria-hidden="true"><i /><i /></div>
      <div className={styles.closingEnd}>
        <h2 id="thanks" aria-label="Thanks for listening.">
          <span>Thanks</span> <span>for</span> <br /><span>listening</span><i>.</i>
        </h2>
        <div className={styles.closingLinks}>
          <p>Try the live demo</p>
          <a href="#turn" onClick={toDemo} data-cursor-hover="true">prathameshxd.vercel.app/projects/nivo</a>
          <a href="https://www.behance.net/prathmeshpatila5" target="_blank" rel="noreferrer" data-cursor-hover="true">
            behance.net/prathmeshpatila5<span className={styles.sr}> (opens in a new tab)</span>
          </a>
          <a href="mailto:prathmeshpatila5@gmail.com" data-cursor-hover="true">prathmeshpatila5@gmail.com</a>
        </div>
      </div>
    </section>
  );
}

export default function Nivo() {
  return (
    <div className={styles.page}>
      <SEO
        title="Nivo | Voice-First Assistant Case Study"
        description="Case study: Nivo, a voice-first assistant for everyday buying in India. Say what you need and it finds the lowest price in the apps you already use, fees counted, and gets it ready for you to pay. Designed and built with Claude, with a live demo."
        image="/images/nivo/share.webp"
        type="article"
      />

      <Hero />

      <section className={styles.film} aria-label="Nivo, the film">
        <Film
          src="/videos/nivo/film.mp4"
          poster="/videos/nivo/poster.webp"
          label="Sample prices, AI voice"
          description="Film: the same biryani costs ₹349 in one app and ₹312 in another. Someone asks Nivo for two chicken biryani. Nivo checks each app, counts the fees, picks ₹312, hands over the payment and tracks the order. Then it finds the lowest price for an auto, milk and film seats."
          spoken
        />
      </section>

      <section className={styles.quiet} aria-label="The problem">
        <Spoken>The same dinner costs less in one app than in another. To find out which, you open an app, search, fill the cart, check the fees, then do it all again in the next one.</Spoken>
      </section>

      <ByHand />

      <section className={styles.fees} aria-labelledby="fees">
        <div className={styles.ten} aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => <i key={i} className={i < 6 ? styles.on : ''} />)}
        </div>
        <h2 id="fees">Six in ten quick-commerce users say fees often push the bill past what they expected.</h2>
        <div className={styles.so}>
          <p>So checking one app is never enough.</p>
          <p className={styles.from}>
            <Out href="https://m.thewire.in/article/ptiprnews/with-diwali-around-the-corner-71-quick-commerce-users-to-pick-a-platform-that-offers-value-product-quality-important-criteria-for-65-users-and-43-do-not-want-to-pay-any-extra-fee">LocalCircles, October 2026</Out>
          </p>
        </div>
      </section>

      <SayIt />

      <div className={styles.moments}>
        {MOMENTS.map(([play, look, title, text, label]) => (
          <section key={play} className={`${styles.moment} ${look}`}>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
            <Phone play={play} label={label} />
          </section>
        ))}
      </div>

      <Trouble />

      <section className={styles.rules} aria-labelledby="rules">
        <h2 id="rules">The hard part wasn’t the interface.</h2>
        <div className={styles.gates}>
          <div className={styles.openGate}>
            <h3>Ordering is opening up.</h3>
            <p><Out href="https://mcp.swiggy.com/builders/access/">Swiggy</Out> takes access requests from solo developers. <Out href="https://studio.district.in/mcp/">District</Out> asks you to write to them first.</p>
          </div>
          <div className={styles.shutGate}>
            <h3>Comparing isn’t.</h3>
            <p>Swiggy restricts using its data for benchmarking. Uber <Out href="https://www.boston.com/news/technology/2016/06/05/uber-app-urbanhail-startup-ride-prices">cut off a price-comparison app</Out> in 2016. The lowest price is the promise. Getting the apps to allow it is the work still ahead.</p>
          </div>
        </div>
        <p className={styles.then}>So Nivo works both ways. Where an app lets it order, it gets the order ready. Everywhere else, it opens the app and hands over to you.</p>
      </section>

      <Made />
      <Learned />
      <Closing />
      <Footer />
    </div>
  );
}
