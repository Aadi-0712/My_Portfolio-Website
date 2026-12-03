import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Paths from the previous multi-page version of the site map onto sections,
// so existing links (e.g. /projects) keep working.
const LEGACY_ROUTES = {
  '/resume': 'experience',
  '/skills': 'skills',
  '/projects': 'projects',
  '/work': 'projects',
  '/contact': 'contact',
};

function App() {
  useEffect(() => {
    const target = LEGACY_ROUTES[window.location.pathname.replace(/\/$/, '')];
    if (target) {
      window.history.replaceState(null, '', `/#${target}`);
      requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
