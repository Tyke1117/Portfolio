import React from 'react';
import { motion } from 'framer-motion';
import { techArsenal } from '../data/portfolioData';
import './TechnicalArsenal.css';

const TechnicalArsenal = () => {
  return (
    <section id="arsenal" className="editorial-arsenal editorial-grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <div className="arsenal-header-row">
          <span className="tag-label">
            <span className="asterisk">✳</span>
            <span>03 / TECHNICAL ARSENAL</span>
          </span>
          <span className="arsenal-header-meta">VERIFIED STACK // NO ARBITRARY PERCENTAGES</span>
        </div>

        {/* Section Title Banner */}
        <div className="arsenal-title-banner">
          <div>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              Tools I actually <br />
              <span className="arsenal-title-italic">build with.</span>
            </motion.h2>
          </div>

          <p className="arsenal-lead-p">
            A practical inventory of programming languages, frameworks, systems, and workflow tools used in shipped code and active research.
          </p>
        </div>

        {/* 4-Column / 2x2 Grid of Technical Groups */}
        <div className="arsenal-groups-grid">
          {techArsenal.map((group, idx) => (
            <motion.div
              key={group.category}
              className="arsenal-group-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="group-card-header">
                <span className="group-card-num">0{idx + 1}</span>
                <span className="group-card-category">{group.category}</span>
              </div>

              <p className="group-card-desc">{group.description}</p>

              <div className="group-pills-wrap">
                {group.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="arsenal-skill-pill">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="group-card-footer">
                <span className="group-card-kicker">VERIFIED SKILLSET</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechnicalArsenal;
