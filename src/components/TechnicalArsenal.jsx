import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './TechnicalArsenal.css';

export const stackLayers = [
  {
    id: 4,
    code: 'L04',
    layerTag: 'LAYER // 04',
    title: 'Client UI & Mobile State',
    summary: 'React · React Native · JavaScript (ES6+)',
    meta: 'High-framerate touch and web interfaces',
    lead: '60 FPS rendering on web and mobile devices with zero UI jank.',
    skills: ['React', 'React Native', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 / CSS3', 'Bootstrap'],
  },
  {
    id: 3,
    code: 'L03',
    layerTag: 'LAYER // 03',
    title: 'API Engine & Business Logic',
    summary: 'Node.js · Express.js · REST APIs',
    meta: 'High-concurrency microservices and synchronous APIs',
    lead: 'Resilient backend architecture, schema validations, and stateless session authentication.',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'WebSocket Sync', 'JWT Auth'],
  },
  {
    id: 2,
    code: 'L02',
    layerTag: 'LAYER // 02',
    title: 'Persistence & Cloud Storage',
    summary: 'MongoDB · Firebase · PostgreSQL',
    meta: 'Reliable document persistence and live syncing',
    lead: 'Database schema design, aggregation pipelines, real-time channels, and asset pipelines.',
    skills: ['MongoDB', 'Firebase', 'PostgreSQL', 'Cloudinary'],
  },
  {
    id: 1,
    code: 'L01',
    layerTag: 'LAYER // 01',
    title: 'Applied ML & Spatial Vision',
    summary: 'Python · YOLOv8 · OpenCV',
    meta: 'Vision frameworks and local inference models',
    lead: 'Real-time object detection, spatial kinematic trajectory modeling, and local LLM agents.',
    skills: ['Python', 'YOLOv8', 'OpenCV', 'Deep Learning', 'Spatial Kinematics', 'Ollama'],
  },
];

const TechnicalArsenal = () => {
  const [activeLayerId, setActiveLayerId] = useState(4);

  const activeLayer = stackLayers.find((l) => l.id === activeLayerId) || stackLayers[0];

  return (
    <section id="arsenal" className="editorial-arsenal editorial-grid-bg">
      <div className="container">
        
        {/* Section Header Meta */}
        <div className="arsenal-header-row">
          <span className="tag-label">
            <span className="asterisk">✳</span>
            <span>03 / TECHNICAL ARSENAL</span>
          </span>
          <span className="arsenal-header-meta font-mono">3D ARCHITECTURAL STACK // VERIFIED CAPABILITIES</span>
        </div>

        {/* Section Title Banner */}
        <div className="arsenal-title-banner">
          <div>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Tools I Actually <span className="title-serif-italic">Build With.</span>
            </motion.h2>
            <p className="section-subtitle">
              Interactive structural stack. Tap any layer on the phone or capability group to inspect depth and tools.
            </p>
          </div>
        </div>

        {/* Two-Column Arsenal Layout matching Image 2 */}
        <div className="arsenal-showcase-grid">
          
          {/* Left Column: Dark Smartphone Mockup */}
          <div className="arsenal-phone-col">
            <div className="phone-mockup-wrapper">
              <div className="phone-device-chassis">
                {/* Speaker / Dynamic Island Notch */}
                <div className="phone-notch">
                  <div className="notch-speaker"></div>
                  <div className="notch-lens"></div>
                </div>

                {/* Phone Screen Screen Content */}
                <div className="phone-screen-inner">
                  {/* Phone Header */}
                  <div className="phone-screen-header">
                    <span className="phone-brand-title font-mono">PARI STACK // 3D LAYERS</span>
                    <span className="phone-status-dot"></span>
                  </div>

                  {/* 4 Interactive Layer Cards in Phone */}
                  <div className="phone-layers-stack">
                    {stackLayers.map((layer) => {
                      const isActive = layer.id === activeLayerId;
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          onClick={() => setActiveLayerId(layer.id)}
                          className={`phone-layer-card ${isActive ? 'active-layer' : ''}`}
                          aria-pressed={isActive}
                        >
                          <div className="phone-layer-badge-row">
                            <span className="phone-layer-code font-mono">{layer.code}</span>
                            <span className="phone-layer-title">{layer.title}</span>
                          </div>
                          <div className="phone-layer-summary font-mono">
                            {layer.summary}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Phone Footer Status */}
                  <div className="phone-screen-footer font-mono">
                    <span className="status-indicator"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Verified Capabilities Stack */}
          <div className="arsenal-details-col">

            {/* Verified Capabilities Heading */}
            <div className="capabilities-section-label font-mono">
              VERIFIED CAPABILITIES (TAP TO INSPECT)
            </div>

            {/* 4 Capabilities Rows Stack */}
            <div className="capabilities-stack">
              {stackLayers.map((layer) => {
                const isActive = layer.id === activeLayerId;
                return (
                  <div
                    key={layer.id}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`capability-group-card ${isActive ? 'is-selected-group' : ''}`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        setActiveLayerId(layer.id);
                      }
                    }}
                  >
                    <div className="capability-group-header">
                      <h4 className="capability-group-title">{layer.title}</h4>
                      {isActive && <span className="active-pill-dot font-mono">ACTIVE</span>}
                    </div>

                    <div className="capability-chips-wrap">
                      {layer.skills.map((skill) => (
                        <span key={skill} className="capability-chip font-mono">
                          <span className="chip-plus">+</span> {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default TechnicalArsenal;
