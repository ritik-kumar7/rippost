import { motion } from 'framer-motion';
import { HiClipboardDocument, HiAdjustmentsHorizontal, HiRocketLaunch } from 'react-icons/hi2';
import { fadeUp, staggerContainer } from '../../animations/variants';
import './Process.css';

const steps = [
  {
    number: '01',
    icon: <HiClipboardDocument size={22} />,
    title: 'Paste Your Content',
    desc: 'Drop in any text up to 5,000 words — a blog post, YouTube transcript, newsletter, or anything else. Label the content type so the AI understands context better.',
  },
  {
    number: '02',
    icon: <HiAdjustmentsHorizontal size={22} />,
    title: 'Pick & Customize',
    desc: 'Choose your target platforms with a click. Set the tone — professional, casual, witty, or educational. The AI adjusts its writing style to match perfectly.',
  },
  {
    number: '03',
    icon: <HiRocketLaunch size={22} />,
    title: 'Generate & Publish',
    desc: 'Hit generate and get platform-ready content in under 10 seconds. Read, edit inline, copy with one click, and see character counts. Then publish everywhere.',
  },
];

// Bespoke reveal variants
const headerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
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
    scale: 0.96,
    filter: 'blur(5px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const subheadingReveal = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.0,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.4,
    },
  },
};

// Step Cards Container (stagger children reveal)
const stepsContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

// Step Card 3D Flip-up
const stepCardVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    rotateX: -20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// Child elements animations inside card
const stepIconVariants = {
  hidden: { scale: 0.3, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 15,
      delay: 0.15,
    },
  },
};

const stepNumberVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.25,
    },
  },
};

const stepTextVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 0.3,
    },
  },
};

export default function Process() {
  const headingText = "Three steps to everywhere";
  const words = headingText.split(' ');

  return (
    <section className="process" id="process">
      <div className="process__inner">
        <motion.div
          className="process__header"
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.span 
            className="process__label" 
            variants={labelReveal}
          >
            How It Works
          </motion.span>
          <motion.h2 
            className="process__heading"
            style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.22em' }}
          >
            {words.map((word, i) => {
              const isHighlighted = word === "everywhere";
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
          </motion.h2>
          <motion.p 
            className="process__subheading" 
            variants={subheadingReveal}
          >
            The entire workflow takes less time than writing a single tweet manually.
          </motion.p>
        </motion.div>

        <motion.div
          className="process__steps"
          variants={stepsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          style={{ perspective: '1200px' }}
        >
          {steps.map((step, i) => (
            <motion.div 
              className="process__step" 
              key={i} 
              variants={stepCardVariants}
              style={{ transformOrigin: 'top center' }}
            >
              <motion.div className="process__step-icon" variants={stepIconVariants}>
                {step.icon}
              </motion.div>
              <motion.div className="process__step-number" variants={stepNumberVariants}>
                {step.number}
              </motion.div>
              <motion.h3 className="process__step-title" variants={stepTextVariants}>
                {step.title}
              </motion.h3>
              <motion.p className="process__step-desc" variants={stepTextVariants}>
                {step.desc}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
