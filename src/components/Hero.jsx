import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import './Hero.css';

const personalityTraits = [
  {
    num: "01",
    word: "FASCINATED.",
    sentence: "Curious about how things work.",
  },
  {
    num: "02",
    word: "CURIOUS.",
    sentence: "Always exploring what's possible.",
  },
  {
    num: "03",
    word: "EXPERIMENTAL.",
    sentence: "Learning by building and breaking things.",
  },
  {
    num: "04",
    word: "DRIVEN.",
    sentence: "Turning ideas into real projects.",
  },
  {
    num: "05",
    word: "CREATIVE.",
    sentence: "Finding unexpected ways to solve problems.",
  },
  {
    num: "06",
    word: "RELENTLESS.",
    sentence: "Never quite done improving something.",
  },
];

const Hero = ({ onOpenAiContext }) => {
  const paintSvgRef = useRef(null);
  const [traitIndex, setTraitIndex] = useState(0);

  const handlePortraitEnter = () => {
    setTraitIndex((prev) => (prev + 1) % personalityTraits.length);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      if (paintSvgRef.current) {
        gsap.set(paintSvgRef.current.querySelectorAll('.scribble-stroke'), {
          opacity: 1,
          scale: 1,
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          x: 0,
          y: 0,
        });
      }
      return;
    }

    const svg = paintSvgRef.current;
    if (!svg) return;

    const s1 = svg.querySelector('.scribble-stroke-1');
    const s2 = svg.querySelector('.scribble-stroke-2');
    const s3 = svg.querySelector('.scribble-stroke-3');
    const s4 = svg.querySelector('.scribble-stroke-4');
    const s5 = svg.querySelector('.scribble-stroke-5');
    const s6 = svg.querySelector('.scribble-stroke-6');

    // Initial compressed states: each stroke starts independently from its own origin & angle
    gsap.set(s1, {
      transformOrigin: '8% 88%',
      scaleX: 0.04,
      scaleY: 0.15,
      rotation: -18,
      opacity: 0,
    });
    gsap.set(s2, {
      transformOrigin: '6% 55%',
      scaleX: 0.03,
      scaleY: 0.25,
      opacity: 0,
    });
    gsap.set(s3, {
      transformOrigin: '58% 12%',
      scaleX: 0.04,
      scaleY: 0.18,
      rotation: 22,
      opacity: 0,
    });
    gsap.set(s4, {
      transformOrigin: '12% 75%',
      scaleX: 0.05,
      scaleY: 0.15,
      y: -8,
      opacity: 0,
    });
    gsap.set(s5, {
      transformOrigin: '18% 35%',
      scaleX: 0.04,
      scaleY: 0.2,
      y: 12,
      opacity: 0,
    });
    gsap.set(s6, {
      transformOrigin: '50% 50%',
      scale: 0.05,
      opacity: 0,
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay: 0.28,
        defaults: { ease: 'power2.out' },
      });

      // 1. Diagonal stroke stretches from lower-left upward-right with elastic snap
      tl.to(s1, {
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        opacity: 0.94,
        duration: 0.76,
        ease: 'elastic.out(1.15, 0.42)',
      });

      // 2. Horizontal sweep whips across the mid-section
      tl.to(
        s2,
        {
          scaleX: 1,
          scaleY: 1,
          opacity: 0.88,
          duration: 0.8,
          ease: 'elastic.out(1.2, 0.38)',
        },
        '-=0.55'
      );

      // 3. Counter-diagonal slash cuts down and across at steep angle
      tl.to(
        s3,
        {
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          opacity: 0.84,
          duration: 0.74,
          ease: 'elastic.out(1.18, 0.4)',
        },
        '-=0.58'
      );

      // 4. Lower curved underbelly sags and unrolls under the letters
      tl.to(
        s4,
        {
          scaleX: 1,
          scaleY: 1,
          y: 0,
          opacity: 0.9,
          duration: 0.82,
          ease: 'elastic.out(1.1, 0.44)',
        },
        '-=0.52'
      );

      // 5. Upper crest surges across the top-left with elastic overshoot
      tl.to(
        s5,
        {
          scaleX: 1,
          scaleY: 1,
          y: 0,
          opacity: 0.75,
          duration: 0.75,
          ease: 'back.out(2.2)',
        },
        '-=0.5'
      );

      // 6. Paint flicks & splats burst out into ragged outer protrusions
      tl.to(
        s6,
        {
          scale: 1,
          opacity: 0.82,
          duration: 0.62,
          ease: 'back.out(2.5)',
        },
        '-=0.45'
      );
    }, svg);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const element = document.querySelector(id);
    if (element) {
      const navHeight = 85;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="hero" className="editorial-hero editorial-grid-bg">
      <div className="container editorial-hero__container">
        
        {/* Top Metadata Row */}
        <div className="editorial-hero__meta-top">
          <motion.div 
            className="hero-badge"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero-badge__text">PORTFOLIO // 2026</span>
          </motion.div>

          <motion.div 
            className="hero-meta-right"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="mono-label">CHARUSAT IT</span>
            <span className="mono-dot">·</span>
            <span className="mono-label">GUJARAT, INDIA</span>
          </motion.div>
        </div>

        {/* Main Typographic Headline Block with Balanced Cutout */}
        <div className="editorial-hero__main">
          {/* Left Column: Headline, Narrative, Actions, Location */}
          <div className="hero-headline-column">
            <h1 className="hero-title">
              <span className="hero-line-mask">
                <motion.span 
                  className="hero-line"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                >
                  Making the <em className="hero-serif-italic">Machines</em>
                </motion.span>
              </span>
              <span className="hero-line-mask">
                <motion.span 
                  className="hero-line"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  a bit more
                </motion.span>
              </span>
              <span className="hero-line-mask hero-line-with-symbol">
                <motion.span 
                  className="hero-line"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="scribble-word">
                    interesting.
                    <svg
                      ref={paintSvgRef}
                      aria-hidden="true"
                      viewBox="0 0 440 120"
                      preserveAspectRatio="none"
                      className="stretched-paint-svg"
                    >
                      <defs>
                        <filter id="scribble-paint-bleed" x="-20%" y="-30%" width="140%" height="160%">
                          <feTurbulence type="fractalNoise" baseFrequency="0.045 0.08" numOctaves="3" result="noise" />
                          <feDisplacementMap in="SourceGraphic" in2="noise" scale="8.5" xChannelSelector="R" yChannelSelector="G" result="displaced" />
                          <feGaussianBlur in="displaced" stdDeviation="0.3" result="soft" />
                          <feMerge>
                            <feMergeNode in="soft" />
                            <feMergeNode in="displaced" />
                          </feMerge>
                        </filter>
                      </defs>
                      <g className="paint-canvas-group" filter="url(#scribble-paint-bleed)">
                        {/* 1. Base diagonal stroke (~25°): stretches bottom-left to upper-center */}
                        <path
                          className="scribble-stroke scribble-stroke-1"
                          d="M 18 94 C 38 88, 75 78, 120 66 C 170 52, 225 38, 275 26 C 292 22, 302 32, 296 44 C 285 58, 240 70, 190 82 C 135 94, 80 102, 42 105 C 22 106, 12 102, 18 94 Z"
                          fill="#B7F52B"
                          opacity="0.94"
                        />
                        {/* 2. Horizontal curved sweep: non-parallel, sweeps across middle from left to right */}
                        <path
                          className="scribble-stroke scribble-stroke-2"
                          d="M 32 60 C 85 54, 155 52, 230 48 C 300 45, 365 42, 402 48 C 414 50, 416 64, 396 70 C 350 76, 275 78, 195 80 C 120 82, 60 80, 28 72 C 18 70, 18 62, 32 60 Z"
                          fill="#C8FA38"
                          opacity="0.88"
                        />
                        {/* 3. Steep counter-diagonal slash (~-35°): cuts down-right, crossing the main flow */}
                        <path
                          className="scribble-stroke scribble-stroke-3"
                          d="M 235 14 C 265 18, 305 32, 345 50 C 385 68, 418 88, 428 98 C 434 104, 422 112, 408 108 C 380 100, 335 78, 290 60 C 245 42, 215 28, 222 18 C 226 14, 230 12, 235 14 Z"
                          fill="#A5EB14"
                          opacity="0.84"
                        />
                        {/* 4. Lower underbelly hook: thick sagging curve under letters & 'g' descender */}
                        <path
                          className="scribble-stroke scribble-stroke-4"
                          d="M 12 74 C 55 76, 115 82, 175 92 C 225 100, 275 106, 325 102 C 342 100, 346 112, 330 116 C 275 118, 215 116, 155 110 C 95 104, 45 96, 8 88 C -2 86, 2 74, 12 74 Z"
                          fill="#B8F52C"
                          opacity="0.9"
                        />
                        {/* 5. Upper crest arch: high organic stroke arching over top-left letters */}
                        <path
                          className="scribble-stroke scribble-stroke-5"
                          d="M 45 42 C 85 30, 135 18, 190 12 C 225 8, 255 10, 268 18 C 274 24, 266 32, 248 36 C 205 44, 150 48, 95 54 C 62 58, 40 52, 45 42 Z"
                          fill="#D6FC5B"
                          opacity="0.75"
                        />
                        {/* 6. Raw painterly protrusions: ragged outer flicks, tabs & edge splatters */}
                        <path
                          className="scribble-stroke scribble-stroke-6"
                          d="M 390 28 C 408 20, 426 16, 436 22 C 438 30, 420 38, 395 40 Z M 8 98 C 0 104, -2 110, 4 114 C 14 114, 26 106, 38 100 Z M 310 12 C 330 6, 348 8, 355 16 C 345 22, 325 24, 305 20 Z M 165 106 C 180 112, 195 116, 192 118 C 182 118, 170 114, 160 110 Z"
                          fill="#C0F832"
                          opacity="0.82"
                        />
                      </g>
                    </svg>
                  </span>
                </motion.span>
              </span>
            </h1>

            {/* Editorial Bio Paragraph */}
            <motion.p 
              className="hero-lead-narrative"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              I'm a B.Tech Information Technology student at CHARUSAT University. I explore the sweet spot where backend systems, machine learning, and creative web experiences collide.
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              className="hero-left-actions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="btn-chartreuse"
              >
                <span>Explore Selected Work</span>
                <ArrowDown size={14} />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="btn-editorial"
              >
                <span>Read my story</span>
                <ArrowDown size={14} />
              </button>
            </motion.div>

            {/* Location & Status Meta */}
            <motion.div 
              className="hero-location-meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
            >
              <span className="location-text">BASED IN GUJARAT, INDIA</span>
              <span className="location-dot">·</span>
              <span className="avail-status-tag">
                <span className="avail-pulse-dot" />
                <span>Open for engineering roles</span>
              </span>
            </motion.div>
          </div>

          {/* Right Column: Editorial Hero Portrait Cutout & Watermark */}
          <div className="hero-portrait-stage">
            {/* Editorial Watermark Behind Portrait - Prominently Visible */}
            <div className="hero-watermark-bg" aria-hidden="true">
              PARI
            </div>

            {/* Cutout Portrait Image with Interactive Personality Word Reveal */}
            <div 
              className="hero-cutout-wrap"
              onMouseEnter={handlePortraitEnter}
              onClick={handlePortraitEnter}
              role="button"
              tabIndex={0}
              aria-label="Portrait of Pari Chudasama. Hover or tap to discover personality traits."
            >
              <div className="hero-portrait-ambient-glow" aria-hidden="true" />
              <img
                src="/images/pari_cutout.png"
                alt="Pari Chudasama"
                className="hero-cutout-img"
              />

              {/* Interactive Sequential Word-Reveal Floating Card */}
              <motion.div
                className="hero-floating-thought-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="thought-card-top-row">
                  <span className="thought-asterisk">✳</span>
                  <span className="thought-meta-label">
                    CORE TRAIT // {personalityTraits[traitIndex].num}
                  </span>
                </div>

                <div className="thought-animated-stage">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={traitIndex}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="thought-content-block"
                    >
                      <h4 className="thought-main-word">
                        {personalityTraits[traitIndex].word}
                      </h4>
                      <motion.p
                        className="thought-sentence-text"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                      >
                        "{personalityTraits[traitIndex].sentence}"
                      </motion.p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Hero Bottom Bar: Social Links & Scroll Indicator */}
        <motion.div 
          className="editorial-hero__bottom"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >

          {/* Social Links */}
          <div className="hero-social-strip">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              aria-label="GitHub Profile"
            >
              <Github size={14} />
              <span>GitHub</span>
              <ArrowUpRight size={11} className="social-arrow" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
              <ArrowUpRight size={11} className="social-arrow" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="hero-social-link"
              aria-label="Direct Email"
            >
              <Mail size={14} />
              <span>Email</span>
              <ArrowUpRight size={11} className="social-arrow" />
            </a>
          </div>

          {/* Scroll Cue */}
          <div 
            className="hero-scroll-cue"
            onClick={() => scrollToSection('#about')}
            role="button"
            tabIndex={0}
          >
            <span className="scroll-cue-text">SCROLL TO DISCOVER</span>
            <div className="scroll-cue-indicator">
              <span className="scroll-cue-dot" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
