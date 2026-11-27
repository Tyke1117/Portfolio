import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, Cpu, Sliders, RefreshCw, Layers } from 'lucide-react';
import { experimentsData } from '../data/portfolioData';
import './Experiments.css';

const Experiments = () => {
  const [activeExperiment, setActiveExperiment] = useState(experimentsData[0]);
  const [interactiveParam, setInteractiveParam] = useState(42);

  return (
    <section id="experiments" className="editorial-experiments editorial-grid-bg">
      <div className="container">
        
        {/* Section Header */}
        <div className="experiments-header-row">
          <span className="tag-label">
            <span className="asterisk">✳</span>
            <span>05 / DIGITAL LAB</span>
          </span>
          <span className="experiments-header-meta">PROTOTYPES · PARAMETERS · KINETICS</span>
        </div>

        {/* Section Title */}
        <div className="experiments-title-banner">
          <div>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Things I <br />
              <span className="experiments-title-italic">explore.</span>
            </motion.h2>
          </div>

          <p className="experiments-lead-p">
            Unconstrained prototypes, code experiments, and technical curiosities across modern computing frontiers.
          </p>
        </div>

        {/* Interactive Editorial Experiment Board (Different from standard project cards) */}
        <div className="experiments-interactive-board">
          
          {/* Left: Interactive Typographic List with Hover & Selection */}
          <div className="experiments-typography-index">
            <span className="index-board-kicker">SELECT DOMAIN // REALTIME PARAMETERS</span>
            
            <div className="experiments-type-items">
              {experimentsData.map((exp, idx) => {
                const isSelected = activeExperiment.id === exp.id;

                return (
                  <div
                    key={exp.id}
                    className={`experiment-type-row ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setActiveExperiment(exp)}
                    onMouseEnter={() => setActiveExperiment(exp)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="exp-row-meta">
                      <span className="exp-row-index">0{idx + 1}</span>
                      <span className="exp-row-cat">{exp.category}</span>
                    </div>

                    <div className="exp-row-center">
                      <h3 className="exp-row-title">{exp.title}</h3>
                      <span className="exp-row-tag">{exp.tag}</span>
                    </div>

                    <div className="exp-row-status">
                      <span className="exp-live-pill">{exp.interactivePreview}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Interactive Telemetry Stage */}
          <div className="experiments-live-stage">
            <div className="stage-top-meta">
              <span className="stage-label">LAB MONITOR // LIVE INSPECT</span>
              <span className="stage-category-pill">{activeExperiment.category}</span>
            </div>

            <div className="stage-content-body">
              <h4 className="stage-active-title">{activeExperiment.title}</h4>
              <p className="stage-active-desc">{activeExperiment.description}</p>

              {/* Interactive Sandbox Slider */}
              <div className="stage-interactive-widget">
                <div className="widget-header">
                  <span className="widget-label">INTERACTIVE TUNING PARAMETER</span>
                  <span className="widget-val">VALUE: {interactiveParam}%</span>
                </div>
                
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={interactiveParam}
                  onChange={(e) => setInteractiveParam(Number(e.target.value))}
                  className="editorial-range-slider"
                  aria-label="Tuning parameter"
                />

                <div className="widget-telemetry-output">
                  <div className="telemetry-log">
                    <span className="log-prompt">&gt; DOMAIN_PROBE:</span>
                    <span className="log-result">[{activeExperiment.tag}]</span>
                  </div>
                  <div className="telemetry-log">
                    <span className="log-prompt">&gt; LATENCY_SAMPLE:</span>
                    <span className="log-result">{Math.round(interactiveParam * 0.45 + 8)}ms</span>
                  </div>
                  <div className="telemetry-log">
                    <span className="log-prompt">&gt; INFERENCE_STATE:</span>
                    <span className="log-result highlight">READY (LOCAL ENGINE)</span>
                  </div>
                </div>
              </div>

              {/* Kinetic Code Snippet Preview */}
              <div className="stage-snippet-box">
                <span className="snippet-caption">// EXPERIMENTAL SPECIFICATION</span>
                <pre className="snippet-code">
                  <code>{`const probe = {
  domain: "${activeExperiment.category}",
  protocol: "${activeExperiment.tag}",
  tuning: ${interactiveParam / 100},
  telemetry: "${activeExperiment.interactivePreview}"
};`}</code>
                </pre>
              </div>
            </div>

            <div className="stage-footer">
              <span className="footer-status-pill">
                <span className="dot-blink" />
                <span>INTERACTIVE LAB ACTIVE</span>
              </span>
              <span className="footer-hint">Hover or click any experiment to load</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experiments;
