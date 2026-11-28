import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronRight, ChevronDown, GitBranch } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import './Projects.css';

const domainMap = {
  'encore': 'PROD://ENCORE-EVENTS.APP',
  'varuna': 'PROD://VARUNA-MARITIME.INTEL',
  'dazzle-aura': 'PROD://DAZZLE-AURA.APP',
  'gtr-r35': 'PROD://GTR-R35.APP',
};

const filterCategories = [
  { key: 'all', label: 'All Projects' },
  { key: 'mobile', label: 'Mobile Apps' },
  { key: 'web', label: 'Web & Interactive' },
  { key: 'ai', label: 'AI & Intelligence' },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedId, setSelectedId] = useState('gtr-r35');

  const filterProjects = (filterKey) => {
    if (filterKey === 'all') return projectsData;
    return projectsData.filter((p) => {
      if (filterKey === 'mobile') {
        return p.type === 'mobile' || p.category.toLowerCase().includes('mobile');
      }
      if (filterKey === 'web') {
        return p.type === 'web' || p.category.toLowerCase().includes('web') || p.category.toLowerCase().includes('automotive');
      }
      if (filterKey === 'ai') {
        return p.type === 'ml' || p.type === 'ai' || p.category.toLowerCase().includes('intelligence') || p.category.toLowerCase().includes('machine learning');
      }
      return true;
    });
  };

  const filtered = filterProjects(activeFilter);

  // If active selected project is filtered out, select the first visible one
  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((p) => p.id === selectedId)) {
      setSelectedId(filtered[0].id);
    }
  }, [activeFilter]);

  // Support direct hash navigation (e.g. from Menu direct links)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash && hash.startsWith('#project-')) {
        const targetId = hash.replace('#project-', '');
        const exists = projectsData.some((p) => p.id === targetId);
        if (exists) {
          setActiveFilter('all');
          setSelectedId(targetId);
        }
      }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const activeProject = projectsData.find((p) => p.id === selectedId) || projectsData[0];

  return (
    <section id="projects" className="editorial-projects editorial-dark-grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <div className="projects-header-block">
          <div className="projects-header-meta">
            <span className="tag-label dark-tag">
              <span className="asterisk">✳</span>
              <span>04 / SELECTED WORK</span>
            </span>
            <span className="projects-count-pill">
              {activeFilter === 'all' 
                ? `${String(projectsData.length).padStart(2, '0')} SHIPPED PROJECTS` 
                : `${String(filtered.length).padStart(2, '0')} OF ${String(projectsData.length).padStart(2, '0')} SHIPPED`}
            </span>
          </div>

          <div className="projects-title-row">
            <div>
              <h2 className="dark-section-title">
                Crafting code into <br />
                <span className="title-highlight">functional products.</span>
              </h2>
            </div>

            {/* Filter pills */}
            <div className="projects-filters">
              {filterCategories.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFilter(f.key)}
                  className={`project-filter-btn ${activeFilter === f.key ? 'is-active' : ''}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Image 1 Design: Two-Column Cockpit Showcase & Selector List */}
        <div className="projects-interactive-stage">
          {/* Left Column: Interactive Cockpit Device Window */}
          <div className="project-cockpit-col">
            <div className="project-cockpit-window">
              {/* Cockpit Window Titlebar */}
              <div className="cockpit-titlebar">
                <div className="cockpit-dots">
                  <span className="window-dot dot-red" />
                  <span className="window-dot dot-yellow" />
                  <span className="window-dot dot-green" />
                </div>
                <div className="cockpit-domain">
                  <span>{domainMap[activeProject.id] || `PROD://${activeProject.id.toUpperCase()}.APP`}</span>
                </div>
                <div className="cockpit-year">
                  <span>{activeProject.status || '2026'}</span>
                </div>
              </div>

              {/* Cockpit Main Body with Smooth Transition */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  className="cockpit-body"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* High-Res Preview Image */}
                  <div className="cockpit-media-wrap">
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      className="cockpit-img"
                    />
                    <div className="cockpit-img-scrim" />
                  </div>

                  {/* Cockpit Content Info */}
                  <div className="cockpit-info">
                    {/* Category Pill Tag */}
                    <div className="cockpit-cat-tag">
                      <span>{activeProject.category.toLowerCase()}</span>
                    </div>

                    <h3 className="cockpit-title">{activeProject.title}</h3>
                    <p className="cockpit-tagline">{activeProject.tagline}</p>
                    <p className="cockpit-desc">{activeProject.description}</p>

                    {/* Tech Chips */}
                    <div className="cockpit-tech-row">
                      {activeProject.technologies.map((t, idx) => (
                        <span key={idx} className="cockpit-tech-pill">
                          {t.toLowerCase()}
                        </span>
                      ))}
                    </div>

                    {/* Action Button: View Codebase */}
                    <div className="cockpit-actions">
                      <a
                        href={activeProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="cockpit-action-btn"
                      >
                        <GitBranch size={15} />
                        <span>View Codebase</span>
                        <ArrowUpRight size={14} className="action-arrow" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Project Selector Cards List (Image 1 Style) */}
          <div className="project-selector-col">
            <span className="selector-list-kicker">SELECT PROJECT TO PREVIEW</span>

            <div className="selector-cards-stack">
              {filtered.map((p, idx) => {
                const isSelected = p.id === selectedId;
                const projectNum = String(idx + 1).padStart(2, '0');

                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    className={`selector-item-card ${isSelected ? 'is-selected' : ''}`}
                    aria-selected={isSelected}
                  >
                    <div className="selector-item-left">
                      <span className="selector-num">{projectNum}</span>
                      <div className="selector-text-group">
                        <h4 className="selector-title">{p.title}</h4>
                        <span className="selector-cat-label">{p.category}</span>
                      </div>
                    </div>

                    <div className="selector-item-arrow">
                      {isSelected ? (
                        <ChevronDown size={18} className="arrow-icon active-arrow" />
                      ) : (
                        <ChevronRight size={18} className="arrow-icon" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
