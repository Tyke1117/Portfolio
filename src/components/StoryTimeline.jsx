import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Terminal, Laptop, Code, Map, GitPullRequest, Award, Cpu, Server } from 'lucide-react';
import { storyMilestones } from '../data/portfolioData';
import './StoryTimeline.css';

// Diagram / visual accents for story chapters
const chapterIcons = [
  <Terminal size={22} className="chapter-icon" />,
  <Laptop size={22} className="chapter-icon" />,
  <SmartphoneIcon />,
  <Award size={22} className="chapter-icon" />,
  <Cpu size={22} className="chapter-icon" />,
  <GitPullRequest size={22} className="chapter-icon" />,
  <SparkleIcon />,
  <Server size={22} className="chapter-icon" />,
];

function SmartphoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chapter-icon">
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
      <path d="M12 18h.01"/>
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chapter-icon">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    </svg>
  );
}

const StoryTimeline = () => {
  return (
    <section id="story" className="editorial-story editorial-grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <div className="story-header-row">
          <span className="tag-label">
            <span className="asterisk">✳</span>
            <span>03 / THE JOURNEY</span>
          </span>
          <span className="story-header-meta">THE PATH · NOT COMPRESSED</span>
        </div>

        {/* Section Title */}
        <div className="story-title-wrap">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            A few things that <br />
            <span className="story-title-italic">got me here.</span>
          </motion.h2>
          <p className="story-lead-p">
            A chronological timeline of milestones, practical lessons, and engineering evolution.
          </p>
        </div>

        {/* Vertical Flowing Story Spine */}
        <div className="story-timeline-track">
          {/* Central Line */}
          <div className="story-central-line" />

          {/* Milestones Flow */}
          <div className="story-nodes-list">
            {storyMilestones.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  className={`story-node-item ${isEven ? 'node--left' : 'node--right'}`}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Central Node Badge */}
                  <div className="node-center-pin">
                    <span className="pin-number">{item.nodeNum}</span>
                  </div>

                  {/* Editorial Milestone Card */}
                  <div className="story-milestone-card">
                    <div className="milestone-card-top">
                      <span className="milestone-stage">{item.stage}</span>
                      <span className="milestone-tag-pill">{item.tag}</span>
                    </div>

                    <div className="milestone-card-content">
                      <div className="milestone-icon-badge">
                        {chapterIcons[idx % chapterIcons.length]}
                      </div>
                      <div className="milestone-text-block">
                        <h3 className="milestone-title">{item.title}</h3>
                        <p className="milestone-desc">{item.description}</p>
                      </div>
                    </div>

                    <div className="milestone-card-bottom">
                      <span className="milestone-indicator-line" />
                      <span className="milestone-kicker">CHAPTER // 0{idx + 1}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default StoryTimeline;
