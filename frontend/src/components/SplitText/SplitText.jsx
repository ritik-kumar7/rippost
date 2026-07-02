import { motion } from 'framer-motion';

export default function SplitText({ children, className = '', delay = 0, staggerDelay = 0.02 }) {
  const text = typeof children === 'string' ? children : '';
  const words = text.split(' ');

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  const wordVariant = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.03,
      },
    },
  };

  const charVariant = {
    hidden: {
      opacity: 0,
      y: 50,
      rotateX: -90,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      style={{ display: 'inline-flex', flexWrap: 'wrap', perspective: '600px' }}
      aria-label={text}
    >
      {words.map((word, wi) => (
        <motion.span
          key={wi}
          variants={wordVariant}
          style={{ display: 'inline-flex', marginRight: '0.3em', overflow: 'hidden' }}
        >
          {word.split('').map((char, ci) => (
            <motion.span
              key={ci}
              variants={charVariant}
              style={{ display: 'inline-block', transformOrigin: 'bottom' }}
              aria-hidden="true"
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </motion.span>
  );
}
