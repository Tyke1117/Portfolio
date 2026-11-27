import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, RefreshCw, Compass } from 'lucide-react';
import { discoveryQuotes } from '../data/portfolioData';
import './DiscoveryPopup.css';

const DiscoveryPopup = ({ isOpen, onClose, onManualTrigger }) => {
  const [quoteIndex, setQuoteIndex] = useState(0);

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % discoveryQuotes.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Discreet floating trigger pill on bottom-left for anytime access */}
      <motion.button
        type="button"
        className="discovery-floating-trigger"
        onClick={onManualTrigger}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        title="Open 'A Small Discovery'"
        aria-label="A Small Discovery"
      >
        <span className="floating-asterisk">✳</span>
        <span className="floating-trigger-text">A SMALL DISCOVERY</span>
      </motion.button>

      {/* Discovery Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="discovery-modal-backdrop" onClick={onClose}>
            <motion.div
              className="discovery-card"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.92, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 25 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="discovery-title"
            >
              {/* Card Header */}
              <div className="discovery-header">
                <div className="discovery-title-group">
                  <span className="discovery-icon">✳</span>
                  <span id="discovery-title" className="discovery-title-text">
                    A SMALL DISCOVERY
                  </span>
                </div>
                <button
                  type="button"
                  className="discovery-close-btn"
                  onClick={onClose}
                  aria-label="Close discovery"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Card Body */}
              <div className="discovery-body">
                <span className="discovery-theme-tag">CURIOSITY // OBSERVATION #{quoteIndex + 1}</span>
                <blockquote className="discovery-quote">
                  "{discoveryQuotes[quoteIndex]}"
                </blockquote>

                <p className="discovery-subtext">
                  Crafting software is rarely a linear progression. It is a continuous dialog between intent, technical constraints, and iterative refinement.
                </p>
              </div>

              {/* Card Footer */}
              <div className="discovery-footer">
                <button
                  type="button"
                  onClick={handleNextQuote}
                  className="discovery-cycle-btn"
                >
                  <RefreshCw size={13} />
                  <span>Cycle Insight</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="btn-editorial discovery-dismiss-btn"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default DiscoveryPopup;
