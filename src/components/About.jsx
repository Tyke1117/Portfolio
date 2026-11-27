import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, MapPin, Briefcase, Award } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import './About.css';

const About = () => {
  return (
    <section id="about" className="editorial-about editorial-grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <div className="about-header-row">
          <span className="tag-label">
            <span className="asterisk">✳</span>
            <span>02 / ABOUT ME</span>
          </span>
          <span className="about-header-meta">B.TECH IT · CHARUSAT UNIVERSITY · GUJARAT, INDIA</span>
        </div>

        {/* Top Banner Heading */}
        <div className="about-title-banner">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            A little <br className="break-mobile" />
            <span className="about-title-serif">about me.</span>
          </motion.h2>

          <p className="about-lead-quote">
            "Somewhere between <span className="highlight-text">clean code</span> and creative chaos."
          </p>
        </div>

        {/* Two-Column Swiss Editorial Layout */}
        <div className="about-editorial-grid">
          
          {/* Left Column: Personal Narrative */}
          <div className="about-narrative-col">
            <div className="narrative-body">
              <p className="narrative-p lead-p">
                I'm Pari Chudasama, an Information Technology student who enjoys building software, exploring artificial intelligence, and experimenting with creative web experiences.
              </p>
              <p className="narrative-p">
                My interests range from frontend engineering and backend systems to machine learning and automation. Over the past two years, I've spent substantial time building cross-platform mobile apps with React Native, developing full-stack web platforms, and investigating applied computer vision models.
              </p>
              <p className="narrative-p">
                I learn best by building things, exploring unfamiliar technologies, and solving practical problems. Rather than merely memorizing theory, I like jumping into the deep end—prototyping an idea, breaking down architectural roadblocks, and refining it until the user experience feels seamless.
              </p>
            </div>

            {/* Philosophy stamp card */}
            <div className="about-stamp-card">
              <div className="stamp-card-top">
                <span className="stamp-city">CHARUSAT IT</span>
                <span className="stamp-badge">PROVEN DEV</span>
              </div>
              <div className="stamp-visual-path">
                <svg viewBox="0 0 300 50" className="path-svg">
                  <path
                    d="M 10,38 Q 80,8 150,38 T 290,16"
                    fill="none"
                    stroke="#171717"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <circle cx="10" cy="38" r="3.5" fill="#C7F36B" stroke="#171717" strokeWidth="1.5" />
                  <circle cx="150" cy="38" r="3.5" fill="#C7F36B" stroke="#171717" strokeWidth="1.5" />
                  <circle cx="290" cy="16" r="3.5" fill="#C7F36B" stroke="#171717" strokeWidth="1.5" />
                </svg>
              </div>
              <span className="stamp-caption">NOT EVERYTHING STARTS WITH A PLAN. SOME THINGS START WITH A "WHAT IF?"</span>
            </div>
          </div>

          {/* Right Column: Selected Facts & Specifications */}
          <div className="about-facts-col">
            <div className="about-metadata-panel">
              <div className="metadata-panel-header">
                <span className="panel-kicker">SELECTED FACTS // SPECIFICATIONS</span>
                <span className="spec-tag">AUTHENTIC PROFILE</span>
              </div>

              <div className="metadata-rows">
                <div className="meta-row-item">
                  <span className="meta-key">EDUCATION</span>
                  <span className="meta-value">B.Tech in Information Technology</span>
                </div>

                <div className="meta-row-item">
                  <span className="meta-key">UNIVERSITY</span>
                  <span className="meta-value">CHARUSAT (Charotar University of Science and Technology)</span>
                </div>

                <div className="meta-row-item">
                  <span className="meta-key">PRACTICAL EXPERIENCE</span>
                  <span className="meta-value">6 months production React Native development across internship roles</span>
                </div>

                <div className="meta-row-item">
                  <span className="meta-key">CORE FOCUS AREAS</span>
                  <span className="meta-value">Frontend Engineering, Backend Systems, AI / Machine Learning, Automation</span>
                </div>

                <div className="meta-row-item">
                  <span className="meta-key">LOCATION & STATUS</span>
                  <span className="meta-value">Gujarat, India · Open for internships & engineering roles</span>
                </div>
              </div>

              <div className="metadata-panel-footer">
                <span className="footer-microcopy">
                  "Curiosity has a habit of becoming another project."
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
