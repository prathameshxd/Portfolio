import { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import Nav from './components/Nav';
import FloatingNoteButton from './components/FloatingNoteButton';
import IntroSky from './components/IntroSky';
import { shouldPlayIntro } from './components/introState';
import CustomCursor from './components/CustomCursor';
import DuskTideWave from './components/v2/PageTransition';
import { StudioProvider } from './context/StudioContext';
import Home from './pages/Home';

const Work = lazy(() => import('./pages/Work'));
const Session = lazy(() => import('./pages/Session'));
const PathParcel = lazy(() => import('./pages/PathParcel'));
const RefVault = lazy(() => import('./pages/RefVault'));
const Nivo = lazy(() => import('./pages/Nivo'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Developers = lazy(() => import('./pages/Developers'));
import { Analytics } from "@vercel/analytics/react";

const WAVE_SWAP_DELAY_MS = 400;

function RouteFallback() {
  return <div style={{ minHeight: '100vh', background: '#faf9f5' }} aria-hidden="true" />;
}

function AnimatedRoutes() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [waveId, setWaveId] = useState(0);
  const swapTimerRef = useRef(null);

  const isCaseStudy = displayLocation.pathname.startsWith('/projects/');

  useEffect(() => {
    if (displayLocation.pathname.startsWith('/projects')) {
      document.body.classList.add('theme-light');
    } else {
      document.body.classList.remove('theme-light');
    }
  }, [displayLocation.pathname]);

  useEffect(() => {
    if (location.pathname === displayLocation.pathname) {
      if (location.hash) {
        const el = document.getElementById(location.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return undefined;
    }

    if (swapTimerRef.current) {
      clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }

    if (prefersReduced) {
      setDisplayLocation(location);
      window.scrollTo(0, 0);
      return undefined;
    }

    // Trigger one continuous Dusk Tide pass; swap route at peak cover (~400ms).
    setWaveId((prev) => prev + 1);
    const nextLocation = location;

    swapTimerRef.current = setTimeout(() => {
      setDisplayLocation(nextLocation);
      if (nextLocation.hash) {
        setTimeout(() => {
          const el = document.getElementById(nextLocation.hash.slice(1));
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo(0, 0);
      }
    }, WAVE_SWAP_DELAY_MS);

    return () => {
      if (swapTimerRef.current) {
        clearTimeout(swapTimerRef.current);
        swapTimerRef.current = null;
      }
    };
  }, [location, displayLocation.pathname, prefersReduced]);

  return (
    <>
      <Nav />
      {!isCaseStudy && <FloatingNoteButton />}
      <DuskTideWave waveId={waveId} onComplete={() => {}} />
      <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflowX: 'clip' }}>
        <Routes location={displayLocation}>
          <Route path="/" element={<Home />} />
          <Route
            path="/projects"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Work />
              </Suspense>
            }
          />
          <Route
            path="/projects/session"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Session />
              </Suspense>
            }
          />
          <Route
            path="/projects/refvault"
            element={
              <Suspense fallback={<RouteFallback />}>
                <RefVault />
              </Suspense>
            }
          />
          <Route
            path="/projects/nivo"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Nivo />
              </Suspense>
            }
          />
          <Route
            path="/projects/pathparcel"
            element={
              <Suspense fallback={<RouteFallback />}>
                <PathParcel />
              </Suspense>
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Contact />
              </Suspense>
            }
          />
          <Route
            path="/about"
            element={
              <Suspense fallback={<RouteFallback />}>
                <About />
              </Suspense>
            }
          />
          <Route
            path="/privacy"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Privacy />
              </Suspense>
            }
          />
          <Route
            path="/developers"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Developers />
              </Suspense>
            }
          />
          <Route
            path="/docs"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Developers />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <div style={{ padding: '120px 5%', textAlign: 'center', color: '#141413', minHeight: '100vh' }}>
                <h1>404 - Not Found</h1>
                <p>The page you are looking for does not exist.</p>
              </div>
            }
          />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  // The page renders straight away; the intro (first visit only) sits on top
  // and clears to reveal it, so nothing waits behind a loading screen.
  const [intro, setIntro] = useState(shouldPlayIntro);
  const endIntro = useCallback(() => setIntro(false), []);

  return (
    <StudioProvider>
      {intro && <IntroSky onDone={endIntro} />}
      <AnimatedRoutes />
      <Analytics />
      <CustomCursor />
    </StudioProvider>
  );
}
