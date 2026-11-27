import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Sparkles } from 'lucide-react';
import { personalInfo, projectsData } from '../data/portfolioData';
import './Navbar.css';

const navItems = [
  { label: 'HOME', num: '01', to: '#hero' },
  { label: 'ABOUT ME', num: '02', to: '#about' },
  { label: 'TECHNICAL ARSENAL', num: '03', to: '#arsenal' },
  { label: 'SELECTED WORK', num: '04', to: '#projects' },
  { label: 'A FEW THINGS ABOUT ME', num: '05', to: '#flashcards' },
  { label: 'RESEARCH & PUBLICATIONS', num: '06', to: '#research' },
  { label: 'CURRENTLY EXPLORING', num: '07', to: '#exploring' },
  { label: "LET'S TALK", num: '08', to: '#contact' },
];

const featuredProjects = projectsData;

const Navbar = ({ onOpenAiContext, onOpenDiscovery }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when overlay is active
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setMenuOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [menuOpen]);

  const handleNavClick = (selector) => {
    setMenuOpen(false);
    // Allow React state to dismiss menu before calculating scroll position
    setTimeout(() => {
      const element = document.querySelector(selector);
      if (element) {
        const navHeight = 85;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    }, 100);
  };

  return (
    <>
      <header className={`editorial-nav ${scrolled ? 'editorial-nav--scrolled' : ''}`}>
        <div className="editorial-nav__inner">
          {/* Top-left: Personal brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="editorial-nav__brand"
          >
            <span className="editorial-nav__brand-text">{personalInfo.brandName}</span>
          </a>

          {/* Top-right: Actions & Menu Trigger */}
          <div className="editorial-nav__actions">
            <button
              type="button"
              className={`editorial-nav__menu-trigger ${menuOpen ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={menuOpen}
            >
              <span className="menu-trigger-label">Menu</span>
              <div className="menu-trigger-icon" aria-hidden="true">
                <span className="menu-line top-line" />
                <span className="menu-line bottom-line" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="editorial-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="editorial-menu-container">
              {/* Overlay Top Bar (Sticky so close button is always visible) */}
              <div className="editorial-menu-header">
                <div className="editorial-menu-brand">
                  <span>{personalInfo.brandName}</span>
                  <span className="asterisk">✳</span>
                </div>

                <button
                  type="button"
                  className="editorial-menu-close"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close Menu"
                >
                  <span>CLOSE [ESC]</span>
                  <X size={16} />
                </button>
              </div>

              {/* Main Menu Grid: Navigation Links on Left, Projects List on Right */}
              <div className="editorial-menu-body">
                {/* Section Navigation */}
                <div className="editorial-menu-column primary-column">
                  <span className="editorial-menu-subhead">INDEX / NAVIGATION</span>
                  <nav className="editorial-menu-links">
                    {navItems.map((item, idx) => (
                      <motion.a
                        key={item.num}
                        href={item.to}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.to);
                        }}
                        className="editorial-menu-link"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.05 + idx * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <span className="link-title">{item.label}</span>
                        <span className="link-number">{item.num}</span>
                      </motion.a>
                    ))}
                  </nav>
                </div>

                {/* Projects Column */}
                <div className="editorial-menu-column projects-column">
                  <span className="editorial-menu-subhead">PROJECTS DIRECT ACCESS</span>
                  <ul className="editorial-project-links">
                    {featuredProjects.map((p, pIdx) => (
                      <motion.li
                        key={p.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.15 + pIdx * 0.03,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <a
                          href={`#project-${p.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(`#project-${p.id}`);
                          }}
                          className="project-menu-link"
                        >
                          <span className="project-menu-num">{p.num}</span>
                          <span className="project-menu-title">{p.title}</span>
                          <ArrowUpRight size={13} className="project-menu-arrow" />
                        </a>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Interactive Extras inside Menu */}
                  <div className="editorial-menu-extras">
                    <span className="editorial-menu-subhead">EXPERIENCE SHORTCUTS</span>
                    <div className="extras-button-row">
                      <button
                        type="button"
                        className="extra-pill-btn"
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenAiContext();
                        }}
                      >
                        <Sparkles size={13} />
                        <span>Ask About Me (AI Dossier)</span>
                      </button>
                      <button
                        type="button"
                        className="extra-pill-btn"
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenDiscovery();
                        }}
                      >
                        <span className="asterisk">✳</span>
                        <span>A Small Discovery</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlay Footer: Metadata & Contacts */}
              <div className="editorial-menu-footer">
                <div className="menu-footer-meta">
                  <span>PARI CHUDASAMA</span>
                  <span>{personalInfo.location}</span>
                  <span>{new Date().getFullYear()}</span>
                </div>
                <div className="menu-footer-links">
                  <a href={personalInfo.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                  <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                  <a href={`mailto:${personalInfo.email}`}>
                    Email ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Subtle Scroll Hint */}
            <div className="editorial-menu-scroll-hint" aria-hidden="true">
              <span>SCROLL INDEX</span>
              <span className="scroll-hint-arrow">↓</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
