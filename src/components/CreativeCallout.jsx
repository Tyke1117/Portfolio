import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import './CreativeCallout.css';

const CreativeCallout = () => {
  const handleLaunchConfetti = (e) => {
    // Trigger celebratory confetti burst (FlipaClip celebratory moment)
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { x, y },
      colors: ['#C7F36B', '#171717', '#F5F3EE', '#929B70'],
      ticks: 180,
    });

    const contactElem = document.querySelector('#contact');
    if (contactElem) {
      setTimeout(() => {
        contactElem.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  };

  return (
    <section className="creative-callout-section" aria-label="Ready to collaborate callout">
      {/* Massive Background Monumental Watermark (FlipaClip "Ready?" style) */}
      <div className="callout-giant-watermark" aria-hidden="true">
        READY?
      </div>

      {/* Animated Concentric Rings Stage */}
      <div className="callout-concentric-rings" aria-hidden="true">
        <span className="ring-pulse ring-1" />
        <span className="ring-pulse ring-2" />
        <span className="ring-pulse ring-3" />
      </div>

      <div className="container callout-content-wrap">
        <motion.div
          className="callout-card"
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="callout-tag-badge">
            <Sparkles size={13} className="sparkle-icon" />
            <span>OPEN FOR ROLES & INNOVATION · 2025</span>
          </div>

          <h2 className="callout-title">
            Ready to build <br />
            <span className="callout-highlight">something unforgettable?</span>
          </h2>

          <p className="callout-lead-p">
            Whether it's building a resilient full-stack architecture, deploying deep learning models in production, or crafting high-fidelity web interactions — let's make it happen.
          </p>

          <div className="callout-actions">
            <button
              type="button"
              className="btn-callout-primary"
              onClick={handleLaunchConfetti}
            >
              <span>START A CONVERSATION</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CreativeCallout;
