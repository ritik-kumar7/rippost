import { useRef } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../../animations/variants';
import './Showcase.css';

const showcaseItems = [
  {
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80&auto=format',
    title: 'Twitter Threads',
    category: 'Social Media',
  },
  {
    image: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=600&q=80&auto=format',
    title: 'LinkedIn Authority',
    category: 'Professional',
  },
  {
    image: 'https://images.unsplash.com/photo-1596558450268-9c27524ba856?w=600&q=80&auto=format',
    title: 'Email Marketing',
    category: 'Direct',
  },
  {
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&q=80&auto=format',
    title: 'Instagram Growth',
    category: 'Visual',
  },
  {
    image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=600&q=80&auto=format',
    title: 'YouTube Scripts',
    category: 'Video',
  },
];

const stats = [
  { number: '30hrs', label: 'Saved per month, per creator' },
  { number: '₹0.01', label: 'Cost per AI generation' },
  { number: '5,000', label: 'Words max input length' },
  { number: '1', label: 'Credit per generation' },
];

// Bespoke reveal variants for Showcase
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
    x: -15,
  },
  visible: {
    opacity: 1,
    letterSpacing: '0.14em',
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const wordReveal = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: 'blur(5px)',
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

const galleryContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const galleryItemVariants = {
  hidden: {
    opacity: 0,
    x: 60,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const statsContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const statItemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
    scale: 0.92,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Showcase() {
  const galleryRef = useRef(null);
  let isDragging = false;
  let startX = 0;
  let scrollStart = 0;

  const handleMouseDown = (e) => {
    isDragging = true;
    startX = e.pageX;
    scrollStart = galleryRef.current.scrollLeft;
    galleryRef.current.style.cursor = 'grabbing';
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const delta = e.pageX - startX;
    galleryRef.current.scrollLeft = scrollStart - delta;
  };

  const handleMouseUp = () => {
    isDragging = false;
    if (galleryRef.current) galleryRef.current.style.cursor = 'grab';
  };

  const headingText = "One input, many outputs — every time";
  const words = headingText.split(' ');

  return (
    <section className="showcase" id="showcase">
      <motion.div
        className="showcase__header"
        variants={headerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        <motion.span className="showcase__label" variants={labelReveal}>Use Cases</motion.span>
        <h2 className="showcase__heading" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.22em' }}>
          {words.map((word, i) => {
            const isHighlighted = word === "many" || word === "outputs";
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
        className="showcase__gallery"
        ref={galleryRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        variants={galleryContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {showcaseItems.map((item, i) => (
          <motion.div 
            className="showcase__item" 
            key={i}
            variants={galleryItemVariants}
          >
            <div className="showcase__item-img-wrap">
              <img
                className="showcase__item-img"
                src={item.image}
                alt={item.title}
                loading="lazy"
                draggable={false}
              />
            </div>
            <div className="showcase__item-overlay">
              <span className="showcase__item-category">{item.category}</span>
              <span className="showcase__item-title">{item.title}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Dynamic expanding border line divider */}
      <motion.div 
        className="showcase__divider"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        style={{ 
          height: '1px', 
          background: 'var(--color-border)', 
          transformOrigin: 'center center',
          maxWidth: 'var(--container-max)',
          margin: '4rem auto 0',
          width: 'calc(100% - 2 * var(--gutter))',
        }}
      />

      <motion.div
        className="showcase__stats"
        variants={statsContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {stats.map((stat, i) => (
          <motion.div className="showcase__stat" key={i} variants={statItemVariants}>
            <span className="showcase__stat-number">{stat.number}</span>
            <span className="showcase__stat-label">{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
