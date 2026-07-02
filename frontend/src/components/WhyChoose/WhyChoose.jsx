import { motion } from 'framer-motion';
import { fadeUp, slideInLeft, slideInRight } from '../../animations/variants';
import './WhyChoose.css';

const oldWay = [
  'Spend 2–3 hours reformatting each piece of content',
  'Manually adjust tone and format for every platform',
  'Pay $20–$100/month for bloated Western tools',
  'Lose track of past content with no saved history',
  'Switch between 5 different apps for each platform',
];

const newWay = [
  'Generate all 5 formats in under 10 seconds',
  'AI adapts tone automatically — professional to casual',
  'Start free, then ₹499/month for 100 generations',
  'Full history saved forever — every output, every time',
  'One interface, one click, all platforms',
];

export default function WhyChoose() {
  return (
    <section className="why-choose" id="why-choose">
      <div className="why-choose__inner">
        <motion.div
          className="why-choose__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.span className="why-choose__label" variants={fadeUp}>Why RipPost</motion.span>
          <motion.h2 className="why-choose__heading" variants={fadeUp} custom={1}>
            The old way is broken. This is the fix.
          </motion.h2>
        </motion.div>

        <div className="why-choose__comparison">
          <motion.div
            className="why-choose__column why-choose__column--old"
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <h3 className="why-choose__column-title">Without RipPost</h3>
            {oldWay.map((point, i) => (
              <div className="why-choose__point" key={i}>
                <span className="why-choose__point-icon">✕</span>
                <span className="why-choose__point-text">{point}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="why-choose__column why-choose__column--new"
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <h3 className="why-choose__column-title">With RipPost</h3>
            {newWay.map((point, i) => (
              <div className="why-choose__point" key={i}>
                <span className="why-choose__point-icon">✓</span>
                <span className="why-choose__point-text">{point}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
