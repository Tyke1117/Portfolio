import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Plus, Minus } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import './Projects.css';

const filterCategories = [
  { key: 'all', label: 'All Projects' },
  { key: 'mobile', label: 'Mobile Apps' },
  { key: 'web', label: 'Web & Interactive' },
  { key: 'ai', label: 'AI & Intelligence' },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedId, setExpandedId] = useState('encore');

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

  const handleFilterChange = (filterKey) => {
    setActiveFilter(filterKey);
    const nextFiltered = filterProjects(filterKey);
    if (nextFiltered.length > 0) {
      const isCurrentVisible = nextFiltered.some((p) => p.id === expandedId);
      if (!isCurrentVisible) {
        setExpandedId(nextFiltered[0].id);
      }
    } else {
      setExpandedId(null);
    }
  };

  // Support direct hash navigation (e.g. from Menu direct links)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash && hash.startsWith('#project-')) {
        const targetId = hash.replace('#project-', '');
        const exists = projectsData.some((p) => p.id === targetId);
        if (exists) {
          setActiveFilter('all');
          setExpandedId(targetId);
        }
      }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const toggleProject = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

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
                  onClick={() => handleFilterChange(f.key)}
                  className={`project-filter-btn ${activeFilter === f.key ? 'is-active' : ''}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Editorial Accordion Projects List */}
        <div className="projects-accordion-list">
          {filtered.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            const sequenceNum = String(idx + 1).padStart(2, '0');

            return (
              <div
                id={`project-${project.id}`}
                key={project.id}
                className={`project-accordion-item ${isExpanded ? 'is-expanded' : ''}`}
              >
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  className="project-accordion-trigger"
                  onClick={() => toggleProject(project.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`accordion-body-${project.id}`}
                >
                  <div className="accordion-trigger-left">
                    <span className="accordion-num">{sequenceNum}</span>
                    <h3 className="accordion-title">{project.title}</h3>
                    <span className="accordion-category-badge">{project.category}</span>
                  </div>

                  <div className="accordion-trigger-right">
                    <span className="accordion-status-tag">{project.status || 'MISSION ACTIVE · 2025'}</span>
                    <span className="accordion-toggle-icon">
                      {isExpanded ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </div>
                </button>

                {/* Animated Accordion Body */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`accordion-body-${project.id}`}
                      className="project-accordion-body"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="project-accordion-content">
                        {/* Media Container */}
                        <div className="project-media-wrap">
                          <div className="project-media-frame">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="project-image"
                              loading="lazy"
                            />
                            <div className="project-image-scrim" />
                            <div className="project-floating-badge">
                              <span className="badge-bullet">●</span>
                              <span>{project.category}</span>
                            </div>
                          </div>
                        </div>

                        {/* Details Container */}
                        <div className="project-details-wrap">
                          <div className="project-meta-top">
                            <span className="project-number">PROJECT <break></break>// {sequenceNum}</span>
                            <span className="project-tagline">{project.tagline}</span>
                          </div>

                          <p className="project-description">{project.description}</p>

                          {/* Technologies Tags */}
                          <div className="project-tech-stack">
                            {project.technologies.map((tech, tIdx) => (
                              <span key={tIdx} className="tech-chip">
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Actions */}
                          <div className="project-actions-row">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-editorial dark-btn project-github-btn"
                                aria-label={`GitHub Repository for ${project.title}`}
                              >
                                <Github size={14} className="github-icon" />
                                <span>View on GitHub</span>
                                <ArrowUpRight size={13} className="action-arrow" />
                              </a>
                            )}

                            <div className="project-pill-label">
                              <span>{project.status || 'MISSION ACTIVE · 2025'}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Small Bottom Archive Prompt */}
        <div className="projects-archive-callout">
          <div className="archive-callout-inner">
            <div>
              <span className="archive-kicker">GITHUB REPOSITORY ARCHIVE</span>
              <p className="archive-text">
                Explore source code, previous iterations, and experimental repositories on GitHub.
              </p>
            </div>
            <a
              href="https://github.com/Tyke1117"
              target="_blank"
              rel="noreferrer"
              className="btn-chartreuse"
            >
              <span>Explore GitHub Repositories</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
