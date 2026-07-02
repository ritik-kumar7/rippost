import { motion } from 'framer-motion';
import { useState } from 'react';
import { useParallax } from '../../hooks/useAnimations';
import './ImageBreak.css';

/* Local, bespoke animations for the ImageBreak component */
const contentContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const quoteReveal = {
  hidden: {
    opacity: 0,
    clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
    y: 15,
  },
  visible: {
    opacity: 1,
    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const authorReveal = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 0.6,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function ImageBreak({ 
  image, 
  quote, 
  author 
}) {
  const [ref, offset] = useParallax(0.25);
  const [inView, setInView] = useState(false);

  return (
    <div className="image-break" ref={ref}>
      <img
        className="image-break__img"
        src={image}
        alt=""
        loading="lazy"
        style={{ transform: `translateY(${offset}px) scale(1.05)`, transition: 'transform 0.1s ease-out' }}
      />
      <div className="image-break__overlay">
        <motion.div
          className={`image-break__content ${inView ? 'is-visible' : ''}`}
          variants={contentContainer}
          initial="hidden"
          whileInView="visible"
          onViewportEnter={() => setInView(true)}
          viewport={{ once: true, margin: '-100px' }}
        >
          {quote && (
            <motion.p 
              className="image-break__quote" 
              variants={quoteReveal}
              dangerouslySetInnerHTML={{ __html: quote }} 
            />
          )}
          {author && (
            <motion.span 
              className="image-break__author"
              variants={authorReveal}
            >
              {author}
            </motion.span>
          )}
        </motion.div>
      </div>
    </div>
  );
}
