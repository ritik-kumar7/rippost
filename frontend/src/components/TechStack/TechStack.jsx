import { motion } from 'framer-motion';
import './TechStack.css';

const techItems = [
  { 
    icon: (
      <svg width="28" height="28" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="0" cy="0" r="2.05" fill="#00d8ff"/>
        <g stroke="#00d8ff" strokeWidth="1.2" fill="none">
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </g>
      </svg>
    ),
    name: 'React 18', 
    role: 'Frontend UI Library',
    color: '#00d8ff',
    bg: 'rgba(0, 216, 255, 0.08)'
  },
  { 
    icon: (
      <svg width="28" height="28" viewBox="0 0 256 284" fill="#339933" xmlns="http://www.w3.org/2000/svg">
        <path d="M128 0L27.2 58.2v116.4L128 232.8l100.8-58.2V58.2L128 0zm71.4 162.2l-71.4 41.2-71.4-41.2V79.8l71.4-41.2 71.4 41.2v82.4z"/>
      </svg>
    ),
    name: 'Node.js', 
    role: 'High-Performance API',
    color: '#339933',
    bg: 'rgba(51, 153, 51, 0.08)'
  },
  { 
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C12 2 9 6.5 9 10.5C9 14.5 12 18 12 22C12 22 15 14.5 15 10.5C15 6.5 12 2 12 2Z" fill="#13aa52"/>
        <path d="M12 2V22" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    name: 'MongoDB Atlas', 
    role: 'Flexible Database Store',
    color: '#13aa52',
    bg: 'rgba(19, 170, 82, 0.08)'
  },
  { 
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10a37f" strokeWidth="1.8" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.8 9.3c.3-.8.4-1.7.2-2.5-.3-.8-.8-1.5-1.5-1.9-.7-.4-1.5-.6-2.4-.4-.8.1-1.6.6-2.1 1.2-.5-.5-1.2-.8-1.9-.9-.7-.1-1.5.1-2.1.4-.7.4-1.2 1-1.5 1.8-.3.8-.3 1.6-.1 2.4-.6-.2-1.3-.2-1.9.1-.6.3-1.1.8-1.4 1.4-.3.6-.4 1.3-.3 2 .1.7.5 1.3 1 1.8.1.7.3 1.4.8 1.9.4.5 1 .9 1.6 1.1.6.2 1.3.2 1.9.1.6-.1 1.2-.4 1.7-.8.5.5 1.2.8 1.9.9.7.1 1.5-.1 2.1-.4.7-.4 1.2-1 1.5-1.8.3-.8.3-1.6.1-2.4.6.2 1.3.2 1.9-.1.6-.3 1.1-.8 1.4-1.4.3-.6.4-1.3.3-2-.1-.7-.5-1.3-1-1.8z" />
        <path d="M10.2 8.7l1.8 1-1.8 1V8.7z" fill="#10a37f"/>
      </svg>
    ),
    name: 'OpenAI GPT-4o', 
    role: 'Translation AI Engine',
    color: '#10a37f',
    bg: 'rgba(16, 163, 127, 0.08)'
  },
  { 
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#0b72e7" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.5 2L10 12.5h5L5 22l9.5-10.5H9L19.5 2z"/>
      </svg>
    ),
    name: 'Razorpay API', 
    role: 'Secure Payments Gateway',
    color: '#0b72e7',
    bg: 'rgba(11, 114, 231, 0.08)'
  },
  { 
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#000000" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 21h20L12 2z"/>
      </svg>
    ),
    name: 'Vercel Edge', 
    role: 'Frontend Deploy System',
    color: '#000000',
    bg: 'rgba(0, 0, 0, 0.08)'
  },
  { 
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#466bfb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
        <line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    ),
    name: 'Render Cloud', 
    role: 'Backend API Deployment',
    color: '#466bfb',
    bg: 'rgba(70, 107, 251, 0.08)'
  },
  { 
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fb005c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    name: 'JWT Auth Security', 
    role: 'Stateless Encrypted Auth',
    color: '#fb005c',
    bg: 'rgba(251, 0, 92, 0.08)'
  },
];

const headerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const labelReveal = {
  hidden: {
    opacity: 0,
    letterSpacing: '0.3em',
    y: -10,
  },
  visible: {
    opacity: 1,
    letterSpacing: '0.14em',
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const wordReveal = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const techContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const techItemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    rotateX: 25,
    rotateY: -15,
    scale: 0.92,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function TechStack() {
  const headingText = "Built on modern foundations";
  const words = headingText.split(' ');

  return (
    <section className="tech-stack" id="tech-stack">
      <div className="tech-stack__inner">
        <motion.div
          className="tech-stack__header"
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <motion.span className="tech-stack__label" variants={labelReveal}>Technology</motion.span>
          <h2 className="tech-stack__heading" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.22em', justifyContent: 'center' }}>
            {words.map((word, i) => {
              const isHighlighted = word === "modern" || word === "foundations";
              return (
                <motion.span
                  key={i}
                  variants={wordReveal}
                  style={{ display: 'inline-block', willChange: 'transform, opacity, filter' }}
                >
                  {isHighlighted ? <em>{word}</em> : word}
                </motion.span>
              );
            })}
          </h2>
        </motion.div>

        <motion.div
          className="tech-stack__grid"
          variants={techContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          style={{ perspective: '1200px' }}
        >
          {techItems.map((item, i) => (
            <motion.div 
              className="tech-stack__item" 
              key={i} 
              variants={techItemVariants}
              whileHover={{ 
                y: -6, 
                borderColor: item.color,
                boxShadow: `0 15px 35px ${item.color}0c` 
              }}
              style={{ borderColor: 'var(--color-border-light)' }}
            >
              <div 
                className="tech-stack__item-icon"
                style={{ background: item.bg }}
              >
                {item.icon}
              </div>
              <span className="tech-stack__item-name">{item.name}</span>
              <span className="tech-stack__item-role">{item.role}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
