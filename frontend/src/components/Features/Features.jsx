import { motion } from 'framer-motion';
import { 
  HiClock, HiLanguage, HiBookmarkSquare, 
  HiCreditCard, HiPencilSquare, HiChartBar 
} from 'react-icons/hi2';
import { fadeUp, staggerContainer } from '../../animations/variants';
import './Features.css';

const features = [
  {
    icon: <HiPencilSquare size={22} />,
    title: 'Inline Editing',
    desc: 'Every generated output is fully editable. Tweak the wording, adjust the tone, perfect every sentence before you publish.',
    wide: true,
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80&auto=format',
  },
  {
    icon: <HiLanguage size={22} />,
    title: 'Tone Selection',
    desc: 'Professional, casual, witty, or educational — you choose the voice. The AI adapts its writing style to match your brand perfectly.',
  },
  {
    icon: <HiClock size={22} />,
    title: 'Under 10 Seconds',
    desc: 'Powered by GPT-4o Mini for lightning-fast generation. All 5 formats generated simultaneously, ready in a blink.',
  },
  {
    icon: <HiBookmarkSquare size={22} />,
    title: 'Full History',
    desc: 'Every generation saved forever. Go back, copy old outputs, save favorites. Never lose a great piece of content again.',
  },
  {
    icon: <HiCreditCard size={22} />,
    title: 'Pay in INR',
    desc: 'UPI, cards, net banking — all through Razorpay. Built for India, priced for India. No currency conversion headaches.',
  },
  {
    icon: <HiChartBar size={22} />,
    title: 'Character Counts',
    desc: 'Real-time character counts for Twitter and Instagram limits. Never worry about going over — it is optimized from the start.',
  },
];

// Bespoke reveal variants for Features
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
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const gridContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

// Unique variants for each feature card to create a highly dynamic and interactive entrance
const card0Variants = {
  hidden: {
    opacity: 0,
    rotateX: -25,
    y: -30,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const card1Variants = {
  hidden: {
    opacity: 0,
    x: -50,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const card2Variants = {
  hidden: {
    opacity: 0,
    x: 50,
    rotate: 2,
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const card3Variants = {
  hidden: {
    opacity: 0,
    scale: 0.85,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 140,
      damping: 12,
    },
  },
};

const card4Variants = {
  hidden: {
    opacity: 0,
    y: 70,
    scaleY: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scaleY: 1,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const card5Variants = {
  hidden: {
    opacity: 0,
    rotateY: 25,
    x: 30,
  },
  visible: {
    opacity: 1,
    rotateY: 0,
    x: 0,
    transition: {
      duration: 0.95,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const cardIconVariants = {
  hidden: { scale: 0.4, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 220,
      damping: 14,
      delay: 0.15,
    },
  },
};

const cardTextVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.25,
    },
  },
};

const cardImageVariants = {
  hidden: { scale: 1.15, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.2,
    },
  },
};

export default function Features() {
  const getCardVariants = (index) => {
    switch (index) {
      case 0: return card0Variants;
      case 1: return card1Variants;
      case 2: return card2Variants;
      case 3: return card3Variants;
      case 4: return card4Variants;
      case 5: return card5Variants;
      default: return card0Variants;
    }
  };

  return (
    <section className="features" id="features-detail">
      <div className="features__inner">
        <motion.div
          className="features__header"
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <div className="features__header-left">
            <motion.span className="features__label" variants={labelReveal}>
              Features
            </motion.span>
            <h2 className="features__heading" style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ display: 'block', overflow: 'hidden' }}>
                <motion.span variants={wordReveal} style={{ display: 'inline-block' }}>
                  Everything you need,
                </motion.span>
              </span>
              <span style={{ display: 'block', overflow: 'hidden' }}>
                <motion.span variants={wordReveal} style={{ display: 'inline-block' }}>
                  <em>nothing you don't</em>
                </motion.span>
              </span>
            </h2>
          </div>
        </motion.div>

        <div
          className="features__grid"
          style={{ perspective: '1200px' }}
        >
          {features.map((feature, i) => {
            const cardVar = getCardVariants(i);
            const originStyle = i === 0 ? { transformOrigin: 'top center' }
                              : i === 5 ? { transformOrigin: 'left center' }
                              : {};
            return (
              <motion.div
                className={`features__card ${feature.wide ? 'features__card--wide' : ''}`}
                key={i}
                variants={cardVar}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                style={originStyle}
              >
                {feature.wide ? (
                  <>
                    <div>
                      <motion.div className="features__card-icon" variants={cardIconVariants}>
                        {feature.icon}
                      </motion.div>
                      <motion.h3 className="features__card-title" variants={cardTextVariants}>
                        {feature.title}
                      </motion.h3>
                      <motion.p className="features__card-desc" variants={cardTextVariants}>
                        {feature.desc}
                      </motion.p>
                    </div>
                    <div className="features__card-visual" style={{ overflow: 'hidden' }}>
                      <motion.img 
                        src={feature.image} 
                        alt={feature.title} 
                        loading="lazy" 
                        variants={cardImageVariants}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <motion.div className="features__card-icon" variants={cardIconVariants}>
                      {feature.icon}
                    </motion.div>
                    <motion.h3 className="features__card-title" variants={cardTextVariants}>
                      {feature.title}
                    </motion.h3>
                    <motion.p className="features__card-desc" variants={cardTextVariants}>
                      {feature.desc}
                    </motion.p>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
