import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowRight, HiPlay } from 'react-icons/hi2';
import { fadeUp } from '../../animations/variants';
import './Hero.css';

const headlines = [
  'Write once, publish everywhere',
  'Create once, reach millions',
  'One input, many platforms',
];

/* Different Animation Variants for the Three Headlines */

// Headline 0: 3D Flip/Roll-In (Write once, publish everywhere)
const headline0Container = {
  enter: {},
  center: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const headline0Word = {
  enter: {
    opacity: 0,
    y: 80,
    rotateX: -90,
    scale: 0.8,
    filter: 'blur(10px)',
  },
  center: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -50,
    rotateX: 45,
    scale: 0.9,
    filter: 'blur(6px)',
    transition: {
      duration: 0.35,
      ease: [0.65, 0, 0.35, 1],
    },
  },
};

// Headline 1: Liquid Pop & Spring Bounce (Create once, reach millions)
const headline1Container = {
  enter: {},
  center: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: 1, // zoom forward stagger
    },
  },
};

const headline1Word = {
  enter: {
    opacity: 0,
    scale: 0.3,
    y: 30,
    filter: 'blur(12px)',
  },
  center: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      type: 'spring',
      stiffness: 150,
      damping: 12,
      mass: 0.8,
    },
  },
  exit: {
    opacity: 0,
    scale: 1.6,
    y: -30,
    filter: 'blur(16px)',
    transition: {
      duration: 0.45,
      ease: 'easeOut',
    },
  },
};

// Headline 2: Masked Slide-Up & Down (One input, five platforms)
const headline2Container = {
  enter: {},
  center: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const headline2Word = {
  enter: {
    y: '110%',
    opacity: 0,
  },
  center: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.215, 0.61, 0.355, 1],
    },
  },
  exit: {
    y: '-110%',
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: [0.55, 0.055, 0.675, 0.19],
    },
  },
};

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % headlines.length);
    }, 4500); // slightly increased to enjoy the animations
    return () => clearInterval(interval);
  }, []);

  const words = headlines[currentIndex].split(' ');

  // Select animations based on current slide
  let activeContainerVariants;
  let renderWords;

  if (currentIndex === 0) {
    activeContainerVariants = headline0Container;
    renderWords = (word, i) => {
      const isHighlighted = i === 3; // "everywhere"
      return (
        <motion.span
          key={`h0-${i}`}
          className="hero__word"
          variants={headline0Word}
          style={{
            display: 'inline-block',
            marginRight: '0.28em',
            transformOrigin: 'center bottom',
            willChange: 'transform, opacity, filter',
          }}
        >
          {isHighlighted ? <em>{word}</em> : word}
        </motion.span>
      );
    };
  } else if (currentIndex === 1) {
    activeContainerVariants = headline1Container;
    renderWords = (word, i) => {
      const isHighlighted = i === 3; // "millions"
      return (
        <motion.span
          key={`h1-${i}`}
          className="hero__word"
          variants={headline1Word}
          style={{
            display: 'inline-block',
            marginRight: '0.28em',
            transformOrigin: 'center center',
            willChange: 'transform, opacity, filter',
          }}
        >
          {isHighlighted ? <em>{word}</em> : word}
        </motion.span>
      );
    };
  } else {
    activeContainerVariants = headline2Container;
    renderWords = (word, i) => {
      const isHighlighted = i === 2 || i === 3; // "many", "platforms"
      return (
        <span
          key={`h2-mask-${i}`}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'bottom',
            paddingLeft: '0.08em',
            paddingRight: '0.22em',
            paddingBottom: '0.35em',
            paddingTop: '0.1em',
            marginLeft: '-0.08em',
            marginRight: '0.06em', // 0.28em - 0.22em = 0.06em to keep original gap
            marginBottom: '-0.35em',
            marginTop: '-0.1em',
          }}
        >
          <motion.span
            className="hero__word"
            variants={headline2Word}
            style={{
              display: 'inline-block',
              willChange: 'transform, opacity',
            }}
          >
            {isHighlighted ? <em>{word}</em> : word}
          </motion.span>
        </span>
      );
    };
  }

  return (
    <section className="hero" id="hero">
      {/* Decorative floating shapes — mantis green */}
      <div className="hero__float hero__float--1" />
      <div className="hero__float hero__float--2" />
      <div className="hero__float hero__float--3" />

      <div className="hero__content">
        <h1 className="hero__heading">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentIndex}
              className="hero__heading-line"
              variants={activeContainerVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={currentIndex === 0 ? { perspective: '800px' } : undefined}
            >
              {words.map((word, i) => renderWords(word, i))}
            </motion.span>
          </AnimatePresence>
        </h1>

        <div className="hero__bottom">
          <motion.p
            className="hero__description"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={6}
          >
            Paste your content once. RipPost rewrites it for Twitter, LinkedIn,
            Instagram, Email & YouTube — perfectly formatted, perfectly toned,
            in under 10 seconds.
          </motion.p>

          <motion.div
            className="hero__actions"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={8}
          >
            <a href="#cta" className="hero__btn-primary" id="hero-cta-primary">
              <span>Start for Free</span>
              <HiArrowRight size={16} />
            </a>
            <a href="#process" className="hero__btn-secondary" id="hero-cta-secondary">
              <HiPlay size={16} />
              <span>See How It Works</span>
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero__scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </motion.div>
    </section>
  );
}
