import React from 'react';
import { motion } from 'framer-motion';
import { currentlyExploringData } from '../data/portfolioData';
import './CurrentlyExploring.css';

const CurrentlyExploring = () => {
  return (
    <section id="exploring" className="editorial-exploring editorial-grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <div className="exploring-header-row">
          <span className="tag-label">
            <span className="asterisk">✳</span>
            <span>07 / CURRENTLY EXPLORING</span>
          </span>
          <span className="exploring-header-meta">ACTIVE LEARNING & ARCHITECTURAL FOCUS</span>
        </div>

        {/* Section Title Banner */}
        <div className="exploring-title-banner">
          <div>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              Currently <br />
              <span className="exploring-title-italic">exploring.</span>
            </motion.h2>
          </div>

          <p className="exploring-lead-p">
            Domains of ongoing learning, technical curiosity, and architectural deep-dives. Not finished claims—just what I'm actively digging into.
          </p>
        </div>

        {/* Compact Editorial Matrix: 6 Genuine Technical Areas */}
        <div className="exploring-matrix-grid">
          {currentlyExploringData.map((item, idx) => (
            <motion.div
              key={item.num}
              className="exploring-item-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="exploring-item-top">
                <span className="exploring-num">{item.num}</span>
                <span className="exploring-status-dot" title="Active Focus" />
              </div>

              <h3 className="exploring-area-title">{item.area}</h3>
              <p className="exploring-summary">{item.summary}</p>

              <div className="exploring-item-footer">
                <span className="exploring-focus-label">FOCUS:</span>
                <span className="exploring-focus-tags">{item.focus}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Editorial Quote microcopy */}
        <div className="exploring-callout-footer">
          <span className="exploring-quote-asterisk">✳</span>
          <span className="exploring-quote-text">
            "Not everything starts with a plan. Some things start with a 'what if?'"
          </span>
        </div>

      </div>
    </section>
  );
};

export default CurrentlyExploring;
