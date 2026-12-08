import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Nav from './Nav';
import FloatingNoteButton from './FloatingNoteButton';

export default function Layout({ children }) {
  const location = useLocation();
  const isCaseStudy = location.pathname.startsWith('/projects/');

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const el = document.getElementById(location.hash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }

    if (location.pathname.startsWith('/projects')) {
      document.body.classList.add('theme-light');
    } else {
      document.body.classList.remove('theme-light');
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      <Nav />
      {!isCaseStudy && <FloatingNoteButton />}
      <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {children || <Outlet />}
      </main>
    </>
  );
}
