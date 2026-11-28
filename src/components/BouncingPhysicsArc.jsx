import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './BouncingPhysicsArc.css';

// 9 keyframe positions along the parabolic bounce arc
const onionSkinFrames = [
  { id: 1, cx: 30, cy: 90, rx: 14, ry: 14, rot: 0, opacity: 0.25 },
  { id: 2, cx: 80, cy: 50, rx: 12, ry: 16, rot: 15, opacity: 0.35 },
  { id: 3, cx: 140, cy: 25, rx: 15, ry: 13, rot: 30, opacity: 0.45 },
  { id: 4, cx: 200, cy: 20, rx: 15, ry: 15, rot: 0, opacity: 0.5 }, // Peak
  { id: 5, cx: 260, cy: 35, rx: 13, ry: 17, rot: -25, opacity: 0.45 },
  { id: 6, cx: 310, cy: 70, rx: 11, ry: 18, rot: -35, opacity: 0.35 },
  { id: 7, cx: 350, cy: 105, rx: 22, ry: 8, rot: 0, opacity: 0.6 }, // Impact squash
  { id: 8, cx: 385, cy: 65, rx: 11, ry: 17, rot: 25, opacity: 0.4 },
  { id: 9, cx: 420, cy: 30, rx: 14, ry: 14, rot: 10, opacity: 0.3 },
];

const BouncingPhysicsArc = () => {
  const [bounceCount, setBounceCount] = useState(0);

  const handleTriggerBounce = () => {
    setBounceCount((c) => c + 1);
  };

  return (
    <div
      className="bouncing-arc-container"
      onClick={handleTriggerBounce}
      role="button"
      tabIndex={0}
      title="Click or tap to trigger physics bounce"
      aria-label="Interactive animation physics showcase"
    >
      <div className="bouncing-arc-header">
        <div className="bouncing-arc-tag">
          <span className="arc-asterisk">✳</span>
          <span>PHYSICS OF MOTION // SQUASH & STRETCH</span>
        </div>
        <span className="arc-loop-badge">LOOP ACTIVE</span>
      </div>

      <div className="bouncing-arc-canvas-wrap">
        <svg
          viewBox="0 0 450 125"
          className="bouncing-arc-svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="arcTrailGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C7F36B" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#C7F36B" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#C7F36B" stopOpacity="0.3" />
            </linearGradient>
            <radialGradient id="ballGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E2FFA8" />
              <stop offset="60%" stopColor="#C7F36B" />
              <stop offset="100%" stopColor="#9BD43A" />
            </radialGradient>
          </defs>

          {/* Dotted motion arc path */}
          <path
            d="M 20 95 Q 200 -30 350 105 Q 380 40 435 30"
            fill="none"
            stroke="rgba(23, 23, 23, 0.12)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Onion Skin Ghost Frames */}
          {onionSkinFrames.map((f) => (
            <ellipse
              key={f.id}
              cx={f.cx}
              cy={f.cy}
              rx={f.rx}
              ry={f.ry}
              transform={`rotate(${f.rot} ${f.cx} ${f.cy})`}
              fill="none"
              stroke="#171717"
              strokeWidth="1.2"
              opacity={f.opacity}
              className="onion-skin-ghost"
            />
          ))}

          {/* Animated Bouncing Ball with squash & stretch keyframes */}
          <motion.ellipse
            cx="200"
            cy="20"
            fill="url(#ballGlow)"
            stroke="#171717"
            strokeWidth="1.8"
            animate={{
              cx: [30, 80, 140, 200, 260, 310, 350, 385, 420, 350, 200, 30],
              cy: [90, 50, 25, 20, 35, 70, 105, 65, 30, 105, 20, 90],
              rx: [14, 12, 15, 15, 13, 11, 23, 11, 14, 23, 15, 14],
              ry: [14, 16, 13, 15, 17, 18, 7, 17, 14, 7, 15, 14],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ filter: 'drop-shadow(0 4px 10px rgba(199, 243, 107, 0.65))' }}
          />
        </svg>

        {/* Dynamic Microcopy */}
        <div className="bouncing-arc-caption">
          <span className="caption-bold">Curious. Experimental. Driven.</span>
          <span className="caption-sub">
            Exploring the intersection of mathematical motion, fluid physics, and creative code.
          </span>
        </div>
      </div>
    </div>
  );
};

export default BouncingPhysicsArc;
