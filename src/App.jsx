import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechnicalArsenal from './components/TechnicalArsenal';
import Projects from './components/Projects';
import AboutFlashcards from './components/AboutFlashcards';
import Research from './components/Research';
import CurrentlyExploring from './components/CurrentlyExploring';
import Contact from './components/Contact';
import DiscoveryPopup from './components/DiscoveryPopup';
import AiContextModal from './components/AiContextModal';
import './index.css';

function App() {
  const [isAiContextOpen, setIsAiContextOpen] = useState(false);
  const [isDiscoveryOpen, setIsDiscoveryOpen] = useState(false);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.1,
      infinite: false,
    });

    let animationFrameId;

    function raf(time) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="app-root">
      {/* Subtle Editorial Film Grain Texture */}
      <div className="editorial-grain" aria-hidden="true" />

      {/* Minimal Header & Navigation */}
      <Navbar
        onOpenAiContext={() => setIsAiContextOpen(true)}
        onOpenDiscovery={() => setIsDiscoveryOpen(true)}
      />

      {/* Main Editorial Flow */}
      <main>
        {/* 01. Home / Hero */}
        <Hero onOpenAiContext={() => setIsAiContextOpen(true)} />

        {/* 02. About Me (Personal Narrative & Specifications) */}
        <About />

        {/* 03. Technical Arsenal (Dedicated verified stack, no progress bars) */}
        <TechnicalArsenal />

        {/* 04. Selected Work (Compact, alternating editorial showcases) */}
        <Projects />

        {/* 05. A Few Things About Me (6 Interactive Flashcards) */}
        <AboutFlashcards />

        {/* 06. Research & Publications (Compact academic feature) */}
        <Research />

        {/* 07. Currently Exploring (Authentic learning areas, no fake metrics) */}
        <CurrentlyExploring />
      </main>

      {/* 08. Closing Contact & Footer */}
      <Contact onOpenAiContext={() => setIsAiContextOpen(true)} />

      {/* Interactive Discovery Popup (Floating pill & Modal) */}
      <DiscoveryPopup
        isOpen={isDiscoveryOpen}
        onClose={() => setIsDiscoveryOpen(false)}
        onManualTrigger={() => setIsDiscoveryOpen(true)}
      />

      {/* AI Portfolio Assistant Dossier Modal */}
      <AiContextModal
        isOpen={isAiContextOpen}
        onClose={() => setIsAiContextOpen(false)}
      />
    </div>
  );
}

export default App;
