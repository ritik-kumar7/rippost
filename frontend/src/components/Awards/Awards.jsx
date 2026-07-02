import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiGlobeAsiaAustralia, 
  HiCurrencyRupee, 
  HiCpuChip, 
  HiFingerPrint, 
  HiGift, 
  HiArrowTrendingUp,
  HiDocumentText,
  HiLightBulb
} from 'react-icons/hi2';
import './Awards.css';

const awards = [
  {
    id: 1,
    title: 'UPI Checkout',
    highlight: 'INR & UPI checkout ready',
    desc: 'Built specifically for Indian creators with local UPI integration.',
    icon: <HiGlobeAsiaAustralia size={20} />,
    // Desktop layout coordinates on a 1000x700 canvas
    cx: 150,
    cy: 120,
    path: 'M 500 350 C 350 350, 250 120, 150 120',
  },
  {
    id: 2,
    title: '95% Cost Cut',
    highlight: '₹0.01 per generation',
    desc: 'At ₹0.01 per generation, it is 10x cheaper than global alternatives.',
    icon: <HiCurrencyRupee size={20} />,
    cx: 100,
    cy: 350,
    path: 'M 500 350 L 100 350',
  },
  {
    id: 3,
    title: 'Native Outputs',
    highlight: 'Platform-native guidelines',
    desc: 'Outputs match target platform formatting and structures.',
    icon: <HiCpuChip size={20} />,
    cx: 150,
    cy: 580,
    path: 'M 500 350 C 350 350, 250 580, 150 580',
  },
  {
    id: 4,
    title: 'Zero Friction',
    highlight: 'Paste, click, generate',
    desc: 'No onboarding tutorials or complex setups required.',
    icon: <HiFingerPrint size={20} />,
    cx: 850,
    cy: 120,
    path: 'M 500 350 C 650 350, 750 120, 850 120',
  },
  {
    id: 5,
    title: 'Free Credits',
    highlight: 'Experience first, pay later',
    desc: '5 free credits on signup to test all workflows before paying.',
    icon: <HiGift size={20} />,
    cx: 900,
    cy: 350,
    path: 'M 500 350 L 900 350',
  },
  {
    id: 6,
    title: 'High Margins',
    highlight: 'Serverless architecture',
    desc: 'Engineered on near-zero infrastructure costs for high profits.',
    icon: <HiArrowTrendingUp size={20} />,
    cx: 850,
    cy: 580,
    path: 'M 500 350 C 650 350, 750 580, 850 580',
  },
];

const pathVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { 
    pathLength: 1, 
    opacity: 0.7,
    transition: { duration: 1.2, ease: 'easeOut' } 
  }
};

export default function Awards() {
  const [hoveredNode, setHoveredNode] = useState(null);

  const activeData = hoveredNode !== null ? awards[hoveredNode] : null;

  return (
    <section className="awards" id="awards">
      <div className="awards__inner">
        <div className="awards__header">
          <span className="awards__label">Competitive Edge</span>
          <h2 className="awards__heading">
            What sets us <em>apart</em>
          </h2>
        </div>

        {/* Desktop Visual Node Map */}
        <div className="awards__canvas-container">
          <svg className="awards__svg" viewBox="0 0 1000 700">
            <defs>
              <filter id="laser-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {/* SVG Connecting Paths */}
            {awards.map((item, idx) => {
              const isHovered = hoveredNode === idx;
              return (
                <g key={`path-${idx}`}>
                  {/* Static background path */}
                  <motion.path
                    d={item.path}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.45)"
                    strokeWidth={1}
                    variants={pathVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  />
                  {/* Animating glow pulse path */}
                  <motion.path
                    d={item.path}
                    fill="none"
                    stroke="#3b9e2c"
                    strokeWidth={isHovered ? 4.5 : 2.5}
                    strokeDasharray="60 140"
                    filter="url(#laser-glow)"
                    animate={{ strokeDashoffset: [0, -220] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      opacity: isHovered ? 1 : 0.8,
                      transition: 'stroke-width 0.4s, opacity 0.4s',
                    }}
                  />
                  {/* Extra hover pulse dot */}
                  {isHovered && (
                    <motion.circle
                      r="4.5"
                      fill="#3b9e2c"
                      filter="url(#laser-glow)"
                      initial={{ offsetDistance: "0%" }}
                      animate={{ offsetDistance: "100%" }}
                      transition={{ 
                        duration: 1.2, 
                        repeat: Infinity, 
                        ease: "linear" 
                      }}
                      style={{
                        offsetPath: `path('${item.path}')`,
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Center Hub Node */}
          <div className="awards__hub">
            <AnimatePresence mode="wait">
              {activeData ? (
                <motion.div
                  key={hoveredNode}
                  className="awards__hub-detail"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="awards__hub-tag">{activeData.highlight}</span>
                  <p className="awards__hub-desc">{activeData.desc}</p>
                </motion.div>
              ) : (
                <motion.div
                  key="default"
                  className="awards__hub-default"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <HiLightBulb className="awards__hub-icon" size={28} />
                  <p className="awards__hub-prompt">Hover any outer node to explore our edge</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Outer Feature Nodes */}
          {awards.map((item, idx) => {
            const isHovered = hoveredNode === idx;
            return (
              <div
                key={`node-${idx}`}
                className={`awards__node ${isHovered ? 'awards__node--active' : ''}`}
                style={{
                  left: `${item.cx / 10}%`,
                  top: `${item.cy / 7}%`,
                }}
                onMouseEnter={() => setHoveredNode(idx)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div className="awards__node-icon-wrap">
                  {item.icon}
                </div>
                <div className="awards__node-content">
                  <span className="awards__node-title">{item.title}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Fallback (Timeline Node Flow) */}
        <div className="awards__mobile-list">
          <div className="awards__mobile-line" />
          {awards.map((item, idx) => (
            <div key={`mob-${idx}`} className="awards__mobile-item">
              <div className="awards__mobile-icon-wrap">
                {item.icon}
              </div>
              <div className="awards__mobile-content">
                <span className="awards__mobile-tag">{item.highlight}</span>
                <h3 className="awards__mobile-title">{item.title}</h3>
                <p className="awards__mobile-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
