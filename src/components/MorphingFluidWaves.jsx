import React from 'react';
import { motion } from 'framer-motion';
import './MorphingFluidWaves.css';

const MorphingFluidWaves = () => {
  return (
    <section className="morphing-waves-section" aria-label="Creative Philosophy Transition">
      {/* Background Ambience */}
      <div className="waves-backdrop-glow" aria-hidden="true" />

      {/* Floating Center Statement (FlipaClip style) */}
      <div className="container waves-content-container">
        <motion.div
          className="waves-text-block"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="waves-kicker-pill">
            <span className="waves-kicker-dot">●</span>
            <span>CREATIVE ENGINEERING PHILOSOPHY</span>
          </div>

          <h2 className="waves-headline">
            Building software takes <br />
            <span className="waves-serif-italic">relentless curiosity,</span> <br />
            so I make every detail count.
          </h2>

          <p className="waves-subtext">
            From low-level data synchronization and machine learning pipelines
            to pixel-choreographed gestures and fluid physics — nothing is left to chance.
          </p>
        </motion.div>
      </div>

      {/* Morphing Liquid Ink Waves Canvas */}
      <div className="waves-svg-stage" aria-hidden="true">
        <svg
          viewBox="0 0 1440 260"
          className="waves-morph-svg"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveLayerDeep" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#151F17" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#121813" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="waveLayerMid" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E2C21" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#151F17" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="waveLayerGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C7F36B" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#C7F36B" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#C7F36B" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          {/* Layer 1: High Translucent Chartreuse Mist Wave */}
          <path
            className="wave-path wave-path-glow"
            d="M 0 140 C 320 80, 680 200, 1040 100 C 1260 40, 1380 90, 1440 110 L 1440 260 L 0 260 Z"
            fill="url(#waveLayerGlow)"
          />

          {/* Layer 2: Mid-Deep Forest Organic Curve */}
          <path
            className="wave-path wave-path-mid"
            d="M 0 170 C 260 110, 560 210, 920 130 C 1180 80, 1340 140, 1440 160 L 1440 260 L 0 260 Z"
            fill="url(#waveLayerMid)"
          />

          {/* Layer 3: Solid Dark Foundation (Seamlessly merges into #projects) */}
          <path
            className="wave-path wave-path-solid"
            d="M 0 200 C 380 150, 760 230, 1140 170 C 1300 150, 1390 190, 1440 200 L 1440 260 L 0 260 Z"
            fill="url(#waveLayerDeep)"
          />
        </svg>
      </div>
    </section>
  );
};

export default MorphingFluidWaves;
