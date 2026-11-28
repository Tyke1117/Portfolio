import React from 'react';
import { motion } from 'framer-motion';
import './ImpactMetrics.css';

const statsData = [
  {
    num: '04+',
    label: 'SHIPPED PLATFORMS',
    sub: 'From college community event discovery to 72-hour maritime forecasting.',
  },
  {
    num: '01',
    label: 'RESEARCH PUBLICATION',
    sub: 'Computer vision & spatial kinematics accepted at MCT4SD 2026.',
  },
  {
    num: '10K+',
    label: 'LINES OF SHIPPED CODE',
    sub: 'Full-stack systems across React Native, Node.js, Firebase & Python.',
  },
  {
    num: '100%',
    label: 'CURIOSITY DRIVEN',
    sub: 'Learning by building, testing, breaking, and continuously refining.',
  },
];

const ImpactMetrics = () => {
  return (
    <section className="impact-metrics-section">
      <div className="container">
        {/* FlipaClip-inspired Monumental Centered Stat Stage */}
        <div className="impact-metrics-hero">
          <motion.div
            className="impact-kicker-tag"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="impact-asterisk">✳</span>
            <span>MEASURABLE OUTPUT // ZERO FILLER</span>
          </motion.div>

          <motion.h2
            className="impact-monumental-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Turning ideas into <br />
            <span className="impact-highlight-word">living software.</span>
          </motion.h2>

          <motion.p
            className="impact-lead-subtext"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Not mockups or theoretical claims. Real applications built for real users,
            rigorous machine learning benchmarks, and deployed production architectures.
          </motion.p>
        </div>

        {/* 4-Stat Monumental Counter Grid (FlipaClip 30+ Million Style) */}
        <div className="impact-stats-grid">
          {statsData.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="impact-stat-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="stat-card-top">
                <span className="stat-index-badge">0{idx + 1}</span>
                <span className="stat-dot-pulse" />
              </div>

              <div className="stat-big-number">
                <span>{stat.num}</span>
              </div>

              <h3 className="stat-label-title">{stat.label}</h3>
              <p className="stat-subtext-desc">{stat.sub}</p>

              <div className="stat-card-ambient-glow" aria-hidden="true" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
