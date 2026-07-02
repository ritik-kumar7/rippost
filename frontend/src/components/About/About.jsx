import { motion } from 'framer-motion';
import './About.css';

/* Custom, bespoke animations defined directly inside the component */
const headingContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

/* 3D flip-in word rotation */
const headingWord = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: -80,
    scale: 0.9,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1], // Custom premium ease-out expo
    },
  },
};

/* Sweep/highlighter slide reveal for descriptions */
const narrativeText = {
  hidden: {
    opacity: 0,
    x: -30,
    filter: 'blur(4px)',
  },
  visible: (custom) => ({
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.9,
      delay: custom * 0.15,
      ease: [0.25, 1, 0.5, 1],
    },
  }),
};

/* Custom diagonal page-slide reveal for diptych left image */
const diptychLeft = {
  hidden: {
    clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
    scale: 1.12,
  },
  visible: {
    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
    scale: 1,
    transition: {
      duration: 1.4,
      ease: [0.76, 0, 0.24, 1], // Custom slow bezier
    },
  },
};

/* Custom diagonal page-slide reveal for diptych right image */
const diptychRight = {
  hidden: {
    clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
    scale: 1.12,
  },
  visible: {
    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
    scale: 1,
    transition: {
      duration: 1.4,
      delay: 0.2,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

export default function About() {
  const headingText = "Content creation should not mean content repetition.";
  const words = headingText.split(" ");

  return (
    <section className="brand-story" id="about">
      <div className="brand-story__inner">
        {/* Bespoke 3D rotating typography reveal on scroll */}
        <motion.h2 
          className="brand-story__heading"
          variants={headingContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20%' }}
          style={{ perspective: '1000px' }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={headingWord}
              style={{
                display: 'inline-block',
                marginRight: '0.28em',
                transformOrigin: 'top center',
                willChange: 'transform, opacity, filter',
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h2>

        {/* Asymmetric Grid: Text & Asymmetric Diptych Images */}
        <div className="brand-story__grid">
          {/* Main Narrative Column */}
          <div className="brand-story__narrative">
            <motion.p 
              className="narrative-lead"
              variants={narrativeText}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              custom={0}
            >
              Every week, creators spend hours manually reformatting the same ideas for different platforms. We built RipPost to eliminate that friction — one piece of content, adapted for every channel, in seconds.
            </motion.p>
            <motion.p 
              className="narrative-body"
              variants={narrativeText}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              custom={1}
            >
              Built for the Indian creator economy. Priced in INR, accepting UPI, and designed around the platforms that matter most to you.
            </motion.p>
          </div>

          {/* Premium Asymmetric Diptych with sliding curtains */}
          <div className="brand-story__diptych">
            <motion.div 
              className="brand-story__diptych-item brand-story__diptych-item--left"
              variants={diptychLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              <img
                className="brand-story__diptych-img"
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80&auto=format"
                alt="Creator workspace with laptop"
                loading="lazy"
              />
            </motion.div>
            
            <motion.div 
              className="brand-story__diptych-item brand-story__diptych-item--right"
              variants={diptychRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              <img
                className="brand-story__diptych-img"
                src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&q=80&auto=format"
                alt="Professional recording microphone in creative studio"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
