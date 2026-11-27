import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Hammer,
  Compass,
  Sparkles,
  Palette,
  BookOpen,
  Cpu,
  ArrowRight,
  ArrowLeft,
  BookMarked,
} from 'lucide-react';
import { flashcardsData } from '../data/portfolioData';
import './AboutFlashcards.css';

const categoryIcons = {
  Hammer: <Hammer size={16} />,
  Compass: <Compass size={16} />,
  Sparkles: <Sparkles size={16} />,
  Palette: <Palette size={16} />,
  BookOpen: <BookOpen size={16} />,
  Cpu: <Cpu size={16} />,
};

const AboutFlashcards = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentItem = flashcardsData[currentIndex];

  const handleNext = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (isAnimating) return;
      setIsAnimating(true);
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % flashcardsData.length);
      setTimeout(() => setIsAnimating(false), 380);
    },
    [isAnimating]
  );

  const handlePrev = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (isAnimating) return;
      setIsAnimating(true);
      setDirection(-1);
      setCurrentIndex((prev) => (prev - 1 + flashcardsData.length) % flashcardsData.length);
      setTimeout(() => setIsAnimating(false), 380);
    },
    [isAnimating]
  );

  // Keyboard navigation for statements
  useEffect(() => {
    const handleKeyDown = (e) => {
      const activeElem = document.activeElement;
      const cardElem = document.getElementById('single-discovery-card');
      if (cardElem && (activeElem === cardElem || cardElem.contains(activeElem))) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleNext();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handlePrev();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  // Framer motion transition variants for the statement inside the single card
  const statementVariants = {
    initial: (dir) => ({
      opacity: 0,
      y: dir > 0 ? 18 : -18,
    }),
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.38,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: (dir) => ({
      opacity: 0,
      y: dir > 0 ? -16 : 16,
      transition: {
        duration: 0.22,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section id="flashcards" className="editorial-flashcards editorial-grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <div className="flashcards-header-row">
          <span className="tag-label">
            <span className="asterisk">✳</span>
            <span>05 / PERSONAL INSIGHTS</span>
          </span>
          <span className="flashcards-header-meta">PERSONAL PERSPECTIVE // STEP-BY-STEP SEQUENCE</span>
        </div>

        {/* Section Title Banner */}
        <div className="flashcards-title-banner">
          <div>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              A few things <br />
              <span className="flashcards-title-italic">about me.</span>
            </motion.h2>
          </div>

          <p className="flashcards-lead-p">
            Beyond the code, the curiosity, and the occasional debugging spiral.
          </p>
        </div>

        {/* ========================================================
            EXACTLY ONE LARGE, ELEGANT DISCOVERY CARD
            Displays one statement at a time; cycles via arrows
            ======================================================== */}
        <div className="single-card-showcase-wrapper">
          <div
            id="single-discovery-card"
            className="single-discovery-card"
            role="region"
            tabIndex={0}
            aria-label={`${currentItem.num} ${currentItem.role}: ${currentItem.front}. Use arrow keys to browse.`}
          >
            {/* Top Row: Category Label & Interactive Progress */}
            <div className="discovery-card-top">
              <div className="category-meta-group">
                <span className="category-num-tag">{currentItem.num} /</span>
                <span className="category-role-title">{currentItem.role}</span>
                <span className="category-icon-pill" aria-hidden="true">
                  {categoryIcons[currentItem.icon]}
                </span>
              </div>

              {/* Progress Tracker (e.g. 01 / 06 & Segment Dots) */}
              <div className="discovery-progress-group" aria-label={`Statement ${currentIndex + 1} of ${flashcardsData.length}`}>
                <span className="progress-counter-text">
                  0{currentIndex + 1} <span className="counter-slash">/</span> 0{flashcardsData.length}
                </span>
                <div className="progress-segments-bar">
                  {flashcardsData.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      className={`progress-segment-pip ${dotIdx === currentIndex ? 'is-active' : ''}`}
                      onClick={() => {
                        if (dotIdx !== currentIndex) {
                          setDirection(dotIdx > currentIndex ? 1 : -1);
                          setCurrentIndex(dotIdx);
                        }
                      }}
                      aria-label={`Jump to statement 0${dotIdx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Middle Main Statement Area (Animates in place with AnimatePresence) */}
            <div className="discovery-card-body">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentItem.id}
                  custom={direction}
                  variants={statementVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="discovery-statement-stage"
                >
                  <h3 className="discovery-main-quote">
                    "{currentItem.front}"
                  </h3>
                  <p className="discovery-main-subtitle">
                    {currentItem.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Row: Exploration Hint on Left, Minimal Navigation Arrows on Right */}
            <div className="discovery-card-bottom">
              <div className="discovery-hint-block">
                <div className="hint-pill">
                  <BookMarked size={12} className="hint-icon" />
                  <span className="hint-label">A LITTLE MORE ABOUT ME</span>
                </div>
              </div>

              {/* Navigation Arrows at Bottom-Right */}
              <div className="discovery-nav-controls">
                {/* Previous Arrow Button */}
                <button
                  type="button"
                  className="discovery-arrow-btn prev-arrow-btn"
                  onClick={handlePrev}
                  aria-label="Previous personal statement"
                  title="Previous statement (Left Arrow)"
                >
                  <ArrowLeft size={16} />
                </button>

                {/* Next Arrow Button */}
                <button
                  type="button"
                  className="discovery-arrow-btn next-arrow-btn"
                  onClick={handleNext}
                  aria-label="Next personal statement"
                  title="Next statement (Right Arrow)"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Microcopy note */}
        <div className="flashcards-bottom-note">
          <span className="note-asterisk">✳</span>
          <span className="note-text">
            "Learning by building. Breaking. Fixing. Practical experimentation is the best way to understand technology."
          </span>
        </div>

      </div>
    </section>
  );
};

export default AboutFlashcards;
