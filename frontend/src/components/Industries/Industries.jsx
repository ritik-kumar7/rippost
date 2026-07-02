import { motion } from 'framer-motion';
import { 
  HiVideoCamera, 
  HiPresentationChartBar, 
  HiRocketLaunch, 
  HiAcademicCap, 
  HiPencilSquare, 
  HiBuildingStorefront 
} from 'react-icons/hi2';
import './Industries.css';

const industries = [
  {
    icon: <HiVideoCamera size={24} />,
    title: 'Content Creators',
    desc: 'YouTubers, bloggers, and podcasters who post across multiple platforms weekly.',
  },
  {
    icon: <HiPresentationChartBar size={24} />,
    title: 'Digital Marketers',
    desc: 'Agency teams and freelancers managing multiple brand accounts simultaneously.',
  },
  {
    icon: <HiRocketLaunch size={24} />,
    title: 'Startup Founders',
    desc: 'Solo founders doing their own content marketing with zero time to waste.',
  },
  {
    icon: <HiAcademicCap size={24} />,
    title: 'Coaches & Consultants',
    desc: 'Educators repurposing long-form educational content into bite-sized social posts.',
  },
  {
    icon: <HiPencilSquare size={24} />,
    title: 'Freelance Writers',
    desc: 'Writers delivering content across platforms for multiple clients, faster.',
  },
  {
    icon: <HiBuildingStorefront size={24} />,
    title: 'Small Businesses',
    desc: 'Teams that need a social presence but cannot afford a full-time social media manager.',
  },
];

// Bespoke reveal variants for Industries header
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

const descReveal = {
  hidden: {
    opacity: 0,
    x: 30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.15,
    },
  },
};

// Unique variants for each card to create a highly dynamic and interactive entrance
const card0Variants = {
  hidden: {
    opacity: 0,
    rotateX: -25,
    y: -35,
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
    scale: 0.82,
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

const card2Variants = {
  hidden: {
    opacity: 0,
    x: -55,
    filter: 'blur(5px)',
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

const card3Variants = {
  hidden: {
    opacity: 0,
    x: 55,
    rotateY: -20,
  },
  visible: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const card4Variants = {
  hidden: {
    opacity: 0,
    y: 65,
    scaleY: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scaleY: 1,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const card5Variants = {
  hidden: {
    opacity: 0,
    rotateY: 25,
    x: 35,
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

export default function Industries() {
  const headingText = "Built for people who create";
  const words = headingText.split(' ');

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
    <section className="industries" id="industries">
      <div className="industries__inner">
        <motion.div
          className="industries__header"
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <div className="industries__header-left">
            <motion.span className="industries__label" variants={labelReveal}>
              Who It's For
            </motion.span>
            <h2 className="industries__heading" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.22em' }}>
              {words.map((word, i) => {
                const isHighlighted = word === "who" || word === "create";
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
          </div>
          <motion.p className="industries__desc" variants={descReveal}>
            Whether you're a solo creator or managing a team of brands, RipPost adapts to your workflow.
          </motion.p>
        </motion.div>

        <div className="industries__grid" style={{ perspective: '1200px' }}>
          {industries.map((item, i) => {
            const cardVar = getCardVariants(i);
            const originStyle = i === 0 ? { transformOrigin: 'top center' }
                              : i === 3 ? { transformOrigin: 'right center' }
                              : i === 5 ? { transformOrigin: 'left center' }
                              : {};
            return (
              <motion.div 
                className="industries__item" 
                key={i}
                variants={cardVar}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-45px' }}
                style={originStyle}
              >
                <div className="industries__item-icon-wrap">
                  {item.icon}
                </div>
                <div className="industries__item-content">
                  <h3 className="industries__item-title">{item.title}</h3>
                  <p className="industries__item-desc">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
