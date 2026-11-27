import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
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

  const filtered = activeFilter === 'all' 
    ? projectsData 
    : projectsData.filter((p) => {
        if (activeFilter === 'mobile') {
          return p.type === 'mobile' || p.category.toLowerCase().includes('mobile');
        }
        if (activeFilter === 'web') {
          return p.type === 'web' || p.category.toLowerCase().includes('web') || p.category.toLowerCase().includes('automotive');
        }
        if (activeFilter === 'ai') {
          return p.type === 'ml' || p.type === 'ai' || p.category.toLowerCase().includes('intelligence') || p.category.toLowerCase().includes('machine learning');
        }
        return true;
      });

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

        {/* Compact Alternating Editorial Project Showcases */}
        <div className="projects-showcase-list">
          {filtered.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                id={`project-${project.id}`}
                key={project.id}
                className={`project-showcase-item ${isReversed ? 'project--reversed' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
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

                {/* Content Container */}
                <div className="project-details-wrap">
                  <div className="project-meta-top">
                    <span className="project-number">PROJECT // {project.num}</span>
                    <span className="project-tagline">{project.tagline}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>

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
              </motion.article>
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
