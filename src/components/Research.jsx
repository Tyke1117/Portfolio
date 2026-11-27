import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { researchData } from '../data/portfolioData';
import './Research.css';

const Research = () => {
  return (
    <section id="research" className="editorial-research editorial-grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <div className="research-header-row">
          <span className="tag-label">
            <span className="asterisk">✳</span>
            <span>06 / ACADEMIC RESEARCH</span>
          </span>
          <span className="research-header-meta">MCT4SD 2026 · PEER-REVIEWED CONFERENCE</span>
        </div>

        {/* Section Title Banner */}
        <div className="research-title-banner">
          <div>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              Research & <br />
              <span className="research-title-serif">Publications.</span>
            </motion.h2>
          </div>

          <div className="research-status-pill">
            <span className="status-live-dot" />
            <span>{researchData.status}</span>
          </div>
        </div>

        {/* Compact Prestigious Academic Feature (2-Column Horizontal Card) */}
        <motion.div 
          className="research-compact-feature"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Left Column: Academic Metadata & Description */}
          <div className="research-content-col">
            <div className="research-kicker-row">
              <span className="kicker-tag">{researchData.area}</span>
              <span className="conference-badge">{researchData.conference}</span>
            </div>

            <h3 className="research-paper-heading">{researchData.paperTitle}</h3>

            <div className="research-venue-row">
              <span className="venue-label">CONFERENCE:</span>
              <span className="venue-name">{researchData.conferenceFullName}</span>
            </div>

            <p className="research-abstract-brief">{researchData.description}</p>

            {/* Verified Technologies Only */}
            <div className="research-tech-row">
              <span className="tech-row-label">CORE METHODS:</span>
              <div className="research-pills-list">
                {researchData.verifiedTech.map((tech, idx) => (
                  <span key={idx} className="research-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="research-footer-meta">
              <div className="verified-status">
                <CheckCircle2 size={14} className="check-icon" />
                <span>Presentation Status Confirmed · MCT4SD 2026</span>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Visual Telemetry Preview */}
          <div className="research-media-col">
            <div className="research-image-wrapper">
              <img
                src={researchData.image}
                alt="Industrial Safety Detection Telemetry"
                className="research-preview-img"
                loading="lazy"
              />
              <div className="research-img-overlay">
                <span className="overlay-badge">YOLOv8 & SPATIAL KINEMATICS</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Research;
