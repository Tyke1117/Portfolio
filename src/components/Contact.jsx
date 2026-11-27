import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowUp, Mail, Copy, Check, Github, Linkedin, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import './Contact.css';

const Contact = ({ onOpenAiContext }) => {
  const [copied, setCopied] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="editorial-contact">
      {/* Dark Forest Section Container */}
      <div className="contact-dark-wrapper editorial-dark-grid-bg">
        <div className="container contact-container">
          
          {/* Top Status & Meta Row */}
          <div className="contact-top-row">
            <span className="tag-label dark-tag">
              <span className="asterisk">✳</span>
              <span>08 / GET IN TOUCH</span>
            </span>
            <span className="contact-status-tag">OPEN FOR COLLABORATION & ROLES</span>
          </div>

          {/* Main Huge Typography Headline */}
          <div className="contact-headline-block">
            <motion.h2 
              className="contact-giant-title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              Have something <br />
              <span className="contact-title-accent">interesting in mind?</span>
            </motion.h2>

            <p className="contact-supporting-text">
              I'm always interested in building meaningful products, exploring new architectural ideas, and collaborating on ambitious engineering projects.
            </p>
          </div>

          {/* Primary Action Row: Let's talk CTA with Chartreuse Circular Arrow */}
          <div className="contact-action-row">
            <a
              href={`mailto:${personalInfo.email}?subject=Collaboration%20Inquiry%20via%20Portfolio`}
              className="lets-talk-trigger"
            >
              <span className="lets-talk-text">Let's talk</span>
              <div className="circle-arrow-btn" aria-hidden="true">
                <ArrowUpRight size={22} />
              </div>
            </a>

            {/* Copy Email Button */}
            <div className="contact-email-copy-wrap">
              <span className="direct-email-address">{personalInfo.email}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="copy-email-pill"
                title="Copy email to clipboard"
              >
                {copied ? <Check size={13} className="check-icon" /> : <Copy size={13} />}
                <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY EMAIL'}</span>
              </button>
            </div>
          </div>

          {/* Minimal Links & AI Assistant Shortcut */}
          <div className="contact-links-grid">
            <div className="contact-links-col">
              <span className="links-col-kicker">PROFILES & REPOSITORIES</span>
              <div className="col-links-list">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-text-link"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                  <ArrowUpRight size={12} className="link-arrow" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-text-link"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} className="link-arrow" />
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="contact-text-link"
                >
                  <Mail size={15} />
                  <span>Direct Mail</span>
                  <ArrowUpRight size={12} className="link-arrow" />
                </a>
              </div>
            </div>

            <div className="contact-links-col">
              <span className="links-col-kicker">AI PORTFOLIO DOSSIER</span>
              <p className="ai-col-desc">
                Need a quick architectural summary of my projects, research, or experience? Query ChatGPT or Claude directly with my verified portfolio dossier.
              </p>
              <button
                type="button"
                onClick={onOpenAiContext}
                className="contact-ai-action-btn"
              >
                <Sparkles size={13} className="sparkle" />
                <span>Open "Ask About Me"</span>
              </button>
            </div>
          </div>

          {/* Footer Sub-Bar */}
          <div className="contact-footer-subbar">
            <div className="footer-left-stamp">
              <span className="footer-brand">{personalInfo.name}</span>
              <span className="footer-dot">·</span>
              <span className="footer-loc">Gujarat, India</span>
              <span className="footer-dot">·</span>
              <span className="footer-year">© {currentYear}</span>
            </div>

            <div className="footer-right-actions">
              <button
                type="button"
                onClick={scrollToTop}
                className="back-to-top-btn"
                aria-label="Back to top of page"
              >
                <span>BACK TO TOP</span>
                <ArrowUp size={13} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Contact;
