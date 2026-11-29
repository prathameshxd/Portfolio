import { useState, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PropTypes from 'prop-types';
import Layout from './components/Layout';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import StudioDock from './components/StudioDock';
import { StudioProvider } from './context/StudioContext';
import Home from './pages/Home';

const Work = lazy(() => import('./pages/Work'));
const Session = lazy(() => import('./pages/Session'));
const PathParcel = lazy(() => import('./pages/PathParcel'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Developers = lazy(() => import('./pages/Developers'));
import { Analytics } from "@vercel/analytics/react";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route 
            index 
            element={
              <PageWrapper>
                <Home />
              </PageWrapper>
            } 
          />
          <Route 
            path="projects" 
            element={
              <PageWrapper>
                <Suspense fallback={<Loader />}>
                  <Work />
                </Suspense>
              </PageWrapper>
            } 
          />
          <Route 
            path="projects/session" 
            element={
              <PageWrapper>
                <Suspense fallback={<Loader />}>
                  <Session />
                </Suspense>
              </PageWrapper>
            } 
          />
          <Route 
            path="projects/pathparcel" 
            element={
              <PageWrapper>
                <Suspense fallback={<Loader />}>
                  <PathParcel />
                </Suspense>
              </PageWrapper>
            } 
          />
          <Route 
            path="contact" 
            element={
              <PageWrapper>
                <Suspense fallback={<Loader />}>
                  <Contact />
                </Suspense>
              </PageWrapper>
            } 
          />
          <Route 
            path="about" 
            element={
              <PageWrapper>
                <Suspense fallback={<Loader />}>
                  <About />
                </Suspense>
              </PageWrapper>
            } 
          />
          <Route 
            path="privacy" 
            element={
              <PageWrapper>
                <Suspense fallback={<Loader />}>
                  <Privacy />
                </Suspense>
              </PageWrapper>
            } 
          />
          <Route 
            path="developers" 
            element={
              <PageWrapper>
                <Suspense fallback={<Loader />}>
                  <Developers />
                </Suspense>
              </PageWrapper>
            } 
          />
          <Route 
            path="docs" 
            element={
              <PageWrapper>
                <Suspense fallback={<Loader />}>
                  <Developers />
                </Suspense>
              </PageWrapper>
            } 
          />
          <Route 
            path="*" 
            element={
              <PageWrapper>
                <div style={{ padding: '120px 5%', textAlign: 'center', color: '#fff', minHeight: '100vh' }}>
                  <h1>404 - Not Found</h1>
                  <p>The page you are looking for does not exist.</p>
                </div>
              </PageWrapper>
            } 
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

const sliceVariants = {
  initial: {
    y: "0%"
  },
  animate: (i) => ({
    y: "-100%",
    transition: {
      duration: 0.7,
      ease: [0.76, 0, 0.24, 1],
      delay: i * 0.05
    }
  }),
  exit: (i) => ({
    y: ["100%", "0%"],
    transition: {
      duration: 0.7,
      ease: [0.76, 0, 0.24, 1],
      delay: i * 0.05
    }
  })
};

function PageWrapper({ children }) {
  const slices = 5;

  return (
    <>
      <div 
        style={{ 
          position: "fixed", 
          top: 0, 
          left: 0, 
          width: "100vw", 
          height: "100vh", 
          display: "flex", 
          zIndex: 99999, 
          pointerEvents: "none",
          overflow: "hidden"
        }}
      >
        {Array.from({ length: slices }).map((_, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={sliceVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
              flex: 1,
              marginLeft: i > 0 ? "-1px" : "0",
              backgroundColor: "#050505", // Slick dark brand color
              willChange: "transform"
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
      >
        {children}
      </motion.div>
    </>
  );
}

PageWrapper.propTypes = {
  children: PropTypes.node.isRequired,
};

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <StudioProvider>
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      {!loading && <AnimatedRoutes />}
      {!loading && <StudioDock />}
      <Analytics />
      <CustomCursor />
    </StudioProvider>
  );
}
