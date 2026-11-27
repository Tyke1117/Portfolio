import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Copy, Check, ExternalLink, ShieldCheck, Terminal } from 'lucide-react';
import { structuredAiContext, personalInfo } from '../data/portfolioData';
import './AiContextModal.css';

const queryTopics = [
  { label: 'All Projects', promptSnippet: 'Summarize Pari Chudasama\'s top engineering projects including DigiNotes, Dazzle Aura, and GT-R R35.' },
  { label: 'Mobile Engineering', promptSnippet: 'Explain Pari Chudasama\'s React Native and mobile app development experience.' },
  { label: 'Academic Research', promptSnippet: 'Tell me about Pari Chudasama\'s research paper on industrial hazard detection for MCT4SD 2026.' },
  { label: 'Machine Learning', promptSnippet: 'Detail Pari Chudasama\'s machine learning and predictive modeling projects.' },
  { label: 'Tech Stack & Skills', promptSnippet: 'What technologies, languages, and frameworks does Pari Chudasama use?' },
];

const AiContextModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyContext = () => {
    navigator.clipboard.writeText(structuredAiContext);
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  const handleAskChatGPT = (customPrompt) => {
    const prompt = customPrompt || `I have the portfolio dossier for Pari Chudasama (Developer & Technologist):\n\n${structuredAiContext}\n\nPlease provide a clear summary of Pari's engineering capabilities, notable projects, and research.`;
    const url = `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleAskClaude = (customPrompt) => {
    const prompt = customPrompt || `Here is the engineering context for Pari Chudasama (Developer & Technologist):\n\n${structuredAiContext}\n\nPlease analyze Pari's technical profile, project architecture, and research background.`;
    const url = `https://claude.ai/new?q=${encodeURIComponent(prompt)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (!isOpen) return null;

  return (
    <div className="ai-modal-backdrop" onClick={onClose}>
      <motion.div
        className="ai-modal-window"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 30 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-modal-title"
      >
        {/* Header */}
        <div className="ai-modal-header">
          <div className="ai-modal-title-group">
            <Sparkles size={16} className="ai-sparkle-icon" />
            <span id="ai-modal-title" className="ai-modal-heading">
              Ask about me.
            </span>
          </div>

          <button
            type="button"
            className="ai-modal-close-btn"
            onClick={onClose}
            aria-label="Close Ask About Me"
          >
            <span>ESC</span>
            <X size={16} />
          </button>
        </div>

        {/* Short Instructions & Transparency Notice */}
        <div className="ai-modal-body">
          <div className="ai-transparency-callout">
            <ShieldCheck size={16} className="shield-icon" />
            <p className="transparency-text">
              <strong>Transparent Architecture:</strong> No hidden backend API keys or fabricated answers. You can query your own ChatGPT or Claude account with Pari's complete verified dossier, or copy the structured dossier to clipboard.
            </p>
          </div>

          {/* Quick Query Starters */}
          <div className="ai-query-starters">
            <span className="starters-label">QUICK PROMPT SHORTCUTS</span>
            <div className="starters-pills">
              {queryTopics.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="starter-pill-btn"
                  onClick={() => handleAskChatGPT(item.promptSnippet)}
                  title="Ask ChatGPT about this topic"
                >
                  <span>{item.label}</span>
                  <ExternalLink size={11} className="pill-arrow" />
                </button>
              ))}
            </div>
          </div>

          {/* Structured Context Dossier Preview */}
          <div className="ai-dossier-preview">
            <div className="dossier-preview-header">
              <div className="dossier-title-tag">
                <Terminal size={13} />
                <span>STRUCTURED DOSSIER // MARKDOWN SPEC</span>
              </div>
              <button
                type="button"
                onClick={handleCopyContext}
                className="dossier-copy-btn"
              >
                {copied ? <Check size={13} className="check" /> : <Copy size={13} />}
                <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY CONTEXT'}</span>
              </button>
            </div>

            <pre className="dossier-code-block">
              <code>{structuredAiContext}</code>
            </pre>
          </div>
        </div>

        {/* Modal Actions Footer */}
        <div className="ai-modal-footer">
          <div className="ai-action-buttons">
            <button
              type="button"
              className="btn-editorial ai-copy-action"
              onClick={handleCopyContext}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'CONTEXT COPIED' : 'COPY CONTEXT'}</span>
            </button>

            <button
              type="button"
              className="btn-chartreuse ai-chatgpt-btn"
              onClick={() => handleAskChatGPT()}
            >
              <span>ASK CHATGPT</span>
              <ExternalLink size={14} />
            </button>

            <button
              type="button"
              className="btn-editorial ai-claude-btn"
              onClick={() => handleAskClaude()}
            >
              <span>ASK CLAUDE</span>
              <ExternalLink size={14} />
            </button>
          </div>

          <span className="ai-footer-note">
            Opens in your active session on chatgpt.com or claude.ai.
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export default AiContextModal;
